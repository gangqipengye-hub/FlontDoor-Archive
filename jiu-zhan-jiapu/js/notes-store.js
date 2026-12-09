/**
 * 本机笔记的纯逻辑：重读合并、同卡冲突、整库备份。
 * 不碰 DOM，不读取内置种子。调用方负责 localStorage。
 * 保护范围是「保存前重读 + 按 ID 合并 + 同卡冲突」。不是两页同时写入的原子锁。
 */
(function (root) {
  "use strict";

  var STORAGE_KEY = "jiu-zhan-jiapu-v0.1-custom-sites";
  var BACKUP_KIND = "jiapu-notes-backup";
  var ALLOWED_STATUSES = [
    "已验证文件",
    "仅有目录/跳转",
    "查询受阻",
    "尚未证实",
    "当年公告",
    "使用迹象",
    "留言互教"
  ];
  var ALLOWED_SCHEMA = { "0.1.0": true, "0.2.0": true };

  var EMPTY_NOTE =
    "这里还没有本机笔记。若这是新解压的目录，浏览器不会带上另一份目录里的记录。请从原目录导出备份，再到这里恢复。";

  var PROTECTION_NOTE =
    "保存前会重读本机存储，只改这次动到的卡，并保留其他页新增的卡。同一张卡若已被另一页修改或删除，会停下来让你选择，不会静默覆盖。两页若刚好在重读和写入的缝隙里一起保存，后写入的仍可能盖住先写入的。保护范围是重读合并和同卡冲突检测，而不是原子锁。";

  function blockedNote(archive) {
    if (archive && archive.raw != null && archive.raw !== "") {
      return "本机存储读到的内容已损坏，已禁止写入，以免盖掉还能抢救的原文。可以导出原文用于恢复。";
    }
    return "本机存储读取失败，已禁止写入。这次没有改动任何记录。";
  }

  function clone(value) {
    if (value === undefined) return undefined;
    return stripDanger(JSON.parse(JSON.stringify(value)));
  }

  function stripDanger(value) {
    if (!value || typeof value !== "object") return value;
    if (Array.isArray(value)) {
      value.forEach(stripDanger);
      return value;
    }
    if (Object.prototype.hasOwnProperty.call(value, "__proto__")) delete value.__proto__;
    if (Object.prototype.hasOwnProperty.call(value, "constructor")) delete value.constructor;
    if (Object.prototype.hasOwnProperty.call(value, "prototype")) delete value.prototype;
    Object.keys(value).forEach(function (key) {
      stripDanger(value[key]);
    });
    return value;
  }

  function stableStringify(value) {
    if (value === null || typeof value !== "object") return JSON.stringify(value);
    if (Array.isArray(value)) {
      return "[" + value.map(stableStringify).join(",") + "]";
    }
    var keys = Object.keys(value).sort();
    return (
      "{" +
      keys
        .map(function (key) {
          return JSON.stringify(key) + ":" + stableStringify(value[key]);
        })
        .join(",") +
      "}"
    );
  }

  function fingerprint(site) {
    return stableStringify(clone(site));
  }

  function uid(prefix) {
    return (
      prefix +
      "-" +
      Date.now().toString(36) +
      "-" +
      Math.random().toString(36).slice(2, 7)
    );
  }

  function emptyToNull(value) {
    if (value === undefined || value === null) return null;
    if (typeof value === "string" && value.trim() === "") return null;
    return value;
  }

  function isHttpUrl(url) {
    if (!url || typeof url !== "string") return false;
    try {
      var parsed = new URL(url.trim());
      return parsed.protocol === "http:" || parsed.protocol === "https:";
    } catch (e) {
      return false;
    }
  }

  function parseArchive(raw, readFailed) {
    if (readFailed) return { ok: false, reason: "read-failed", raw: null, sites: null };
    if (raw == null) return { ok: true, reason: "empty", raw: null, sites: [] };
    var text = String(raw);
    try {
      var parsed = JSON.parse(text);
      if (!Array.isArray(parsed)) {
        return { ok: false, reason: "corrupt", raw: text, sites: null };
      }
      return { ok: true, reason: "ok", raw: text, sites: parsed };
    } catch (e2) {
      return { ok: false, reason: "corrupt", raw: text, sites: null };
    }
  }

  function findById(list, id) {
    var i;
    for (i = 0; i < list.length; i++) {
      if (list[i] && list[i].id === id) return list[i];
    }
    return null;
  }

  function indexById(list, id) {
    var i;
    for (i = 0; i < list.length; i++) {
      if (list[i] && list[i].id === id) return i;
    }
    return -1;
  }

  function conflictResult(kind, mutation, latest) {
    return {
      ok: false,
      reason: "conflict",
      conflict: {
        kind: kind,
        op: mutation.type,
        siteId: mutation.siteId || (mutation.site && mutation.site.id) || null,
        latest: latest ? clone(latest) : null,
        pending: mutation.pending ? clone(mutation.pending) : null
      }
    };
  }

  function applyMutation(sites, mutation) {
    var list = clone(sites || []);
    if (!mutation || !mutation.type) return { ok: false, reason: "bad-mutation" };

    if (mutation.type === "create") {
      var created = clone(mutation.site);
      if (!created || !created.id) return { ok: false, reason: "bad-mutation" };
      var hit = findById(list, created.id);
      if (hit) return conflictResult("modified", mutation, hit);
      list.push(created);
      return { ok: true, sites: list, saved: created };
    }

    if (typeof mutation.baselineFp !== "string") {
      return conflictResult("modified", mutation, findById(list, mutation.siteId));
    }

    var idx = indexById(list, mutation.siteId);
    var latest = idx === -1 ? null : list[idx];
    var latestFp = latest ? fingerprint(latest) : null;
    if (latestFp !== mutation.baselineFp) {
      return conflictResult(latest ? "modified" : "deleted", mutation, latest);
    }

    if (mutation.type === "delete") {
      list.splice(idx, 1);
      return { ok: true, sites: list, saved: null };
    }

    if (mutation.type === "update") {
      var next = clone(latest);
      var patch = mutation.patch || {};
      next.name = patch.name;
      next.summary = patch.summary;
      next.isTestSample = !!patch.isTestSample;
      next.unverified = !!patch.unverified;
      next.updatedAt = patch.updatedAt;
      list[idx] = next;
      return { ok: true, sites: list, saved: next };
    }

    if (mutation.type === "add-evidence") {
      var withEv = clone(latest);
      withEv.evidence = (withEv.evidence || []).concat([clone(mutation.evidence)]);
      withEv.updatedAt = mutation.updatedAt;
      list[idx] = withEv;
      return { ok: true, sites: list, saved: withEv };
    }

    if (mutation.type === "delete-evidence") {
      var trimmed = clone(latest);
      var evList = trimmed.evidence || [];
      if (typeof mutation.evidenceIndex === "number") {
        if (
          mutation.evidenceIndex < 0 ||
          mutation.evidenceIndex >= evList.length ||
          (mutation.evidenceId &&
            evList[mutation.evidenceIndex] &&
            evList[mutation.evidenceIndex].id !== mutation.evidenceId)
        ) {
          return { ok: false, reason: "bad-mutation" };
        }
        evList.splice(mutation.evidenceIndex, 1);
      } else {
        var removedOne = false;
        evList = evList.filter(function (ev) {
          if (removedOne) return true;
          if (ev && ev.id === mutation.evidenceId) {
            removedOne = true;
            return false;
          }
          return true;
        });
      }
      trimmed.evidence = evList;
      trimmed.updatedAt = mutation.updatedAt;
      list[idx] = trimmed;
      return { ok: true, sites: list, saved: trimmed };
    }

    if (mutation.type === "update-evidence") {
      if (typeof mutation.evidenceIndex !== "number" || !mutation.evidence) {
        return { ok: false, reason: "bad-mutation" };
      }
      var edited = clone(latest);
      var rows = edited.evidence || [];
      var at = mutation.evidenceIndex;
      if (at < 0 || at >= rows.length || !rows[at]) {
        return { ok: false, reason: "bad-mutation" };
      }
      if (mutation.evidenceId && rows[at].id !== mutation.evidenceId) {
        return { ok: false, reason: "bad-mutation" };
      }
      rows[at] = clone(mutation.evidence);
      edited.evidence = rows;
      edited.updatedAt = mutation.updatedAt;
      list[idx] = edited;
      return { ok: true, sites: list, saved: edited };
    }

    return { ok: false, reason: "bad-mutation" };
  }

  function asCopy(site, suffix) {
    var card = clone(site) || {};
    var now = new Date().toISOString();
    card.id = uid("site");
    card.name = String(card.name || "未命名") + (suffix || "（副本）");
    card.createdAt = now;
    card.updatedAt = now;
    card.evidence = (card.evidence || []).map(function (ev) {
      var next = clone(ev) || {};
      next.id = uid("ev");
      return next;
    });
    return card;
  }

  function exportBackup(sites, meta) {
    meta = meta || {};
    return {
      schemaVersion: meta.schemaVersion || "0.1.0",
      kind: BACKUP_KIND,
      exportedAt: meta.exportedAt || null,
      timezoneNote: meta.timezoneNote || "",
      containsBuiltins: false,
      sites: clone(sites || [])
    };
  }

  function assertSchema(payload) {
    if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
      throw new Error("JSON 根节点必须是对象");
    }
    var schema = String(payload.schemaVersion || "");
    if (!ALLOWED_SCHEMA[schema]) {
      throw new Error(
        "未知 schemaVersion：「" +
          schema +
          "」。本页接受 0.1.0 / 0.2.0（与 V0.1 导出兼容）。"
      );
    }
    return schema;
  }

  function sanitizeSource(url, problems, label) {
    label = label || "来源";
    if (url === undefined || url === null || url === "") return null;
    if (typeof url !== "string") {
      problems.push(label + "不是字符串，已丢弃");
      return null;
    }
    var trimmed = url.trim();
    if (!trimmed) return null;
    if (!isHttpUrl(trimmed)) {
      problems.push(label + "非 http(s)，已丢弃：" + trimmed.slice(0, 80));
      return null;
    }
    return trimmed;
  }

  function putUrl(ev, key, raw, problems, label) {
    var url = sanitizeSource(raw, problems, label);
    if (url) ev[key] = url;
    else delete ev[key];
  }

  function normalizeEvidence(raw, problems) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
      throw new Error("证据项必须是对象");
    }
    var title = String(raw.title || "").trim();
    var claim = String(raw.claim || "").trim();
    if (!title || !claim) throw new Error("证据缺少必填字段 title/claim");
    var status = String(raw.status || "").trim();
    if (ALLOWED_STATUSES.indexOf(status) === -1) {
      throw new Error(
        "未知状态值：「" + status + "」。允许：" + ALLOWED_STATUSES.join("、")
      );
    }
    var ev = clone(raw);
    ev.id = raw.id ? String(raw.id) : uid("ev");
    ev.title = title;
    ev.claim = claim;
    ev.status = status;
    ev.source = sanitizeSource(raw.source, problems);
    putUrl(ev, "originalUrl", raw.originalUrl, problems, "原始 URL");
    putUrl(ev, "archiveUrl", raw.archiveUrl, problems, "存档 URL");
    ev.dateType = String(raw.dateType || "unknown").trim() || "unknown";
    ev.eventDate = emptyToNull(raw.eventDate);
    ev.snapshotTime = emptyToNull(raw.snapshotTime);
    ev.queryTime = emptyToNull(raw.queryTime);
    return ev;
  }

  function duplicateEvidenceNotes(list) {
    var counts = {};
    (list || []).forEach(function (ev) {
      if (!ev || !ev.id) return;
      var id = String(ev.id);
      counts[id] = (counts[id] || 0) + 1;
    });
    var notes = [];
    Object.keys(counts).forEach(function (id) {
      if (counts[id] > 1) {
        notes.push(
          "证据 ID「" +
            id +
            "」出现 " +
            counts[id] +
            " 次。全部保留，没有合并，也没有丢弃。"
        );
      }
    });
    return notes;
  }

  function normalizeSiteRecord(siteObj, evidenceRaw, problems) {
    if (!siteObj || typeof siteObj !== "object" || Array.isArray(siteObj)) {
      throw new Error("缺少 site 对象");
    }
    var name = String(siteObj.name || "").trim();
    if (!name) throw new Error("site.name 必填");
    var id = siteObj.id ? String(siteObj.id) : uid("site");
    if (id === "flontdoor") {
      throw new Error("禁止导入内置站点 ID（flontdoor）；内置案例只读。");
    }
    if (evidenceRaw == null) evidenceRaw = [];
    if (!Array.isArray(evidenceRaw)) throw new Error("evidence 必须是数组");
    var site = clone(siteObj);
    delete site.evidence;
    site.id = id;
    site.name = name;
    site.summary = siteObj.summary == null ? "" : String(siteObj.summary);
    site.isTestSample = !!siteObj.isTestSample;
    site.unverified = Object.prototype.hasOwnProperty.call(siteObj, "unverified")
      ? !!siteObj.unverified
      : true;
    site.createdAt = siteObj.createdAt || null;
    site.updatedAt = siteObj.updatedAt || null;
    site.evidence = evidenceRaw.map(function (ev) {
      return normalizeEvidence(ev, problems);
    });
    duplicateEvidenceNotes(site.evidence).forEach(function (note) {
      problems.push(note);
    });
    return site;
  }

  function canonicalizeSite(site) {
    var evidence = (site.evidence || []).map(function (ev) {
      return {
        id: ev.id || null,
        title: String(ev.title || ""),
        claim: String(ev.claim || ""),
        status: String(ev.status || ""),
        source: ev.source || null,
        originalUrl: ev.originalUrl || null,
        archiveUrl: ev.archiveUrl || null,
        dateType: String(ev.dateType || "unknown"),
        eventDate: emptyToNull(ev.eventDate),
        snapshotTime: emptyToNull(ev.snapshotTime),
        queryTime: emptyToNull(ev.queryTime)
      };
    });
    evidence.sort(function (a, b) {
      return String(a.id || a.title).localeCompare(String(b.id || b.title));
    });
    return {
      id: site.id,
      name: String(site.name || ""),
      summary: String(site.summary || ""),
      isTestSample: !!site.isTestSample,
      unverified: !!site.unverified,
      evidence: evidence
    };
  }

  function sameContent(a, b) {
    return JSON.stringify(canonicalizeSite(a)) === JSON.stringify(canonicalizeSite(b));
  }

  function showDiffVal(value) {
    if (value == null || value === "") return "（空）";
    return String(value);
  }

  function viewEvidence(ev) {
    ev = ev || {};
    return {
      id: ev.id || null,
      title: String(ev.title || ""),
      claim: String(ev.claim || ""),
      status: String(ev.status || ""),
      source: ev.source || null,
      originalUrl: ev.originalUrl || null,
      archiveUrl: ev.archiveUrl || null,
      dateType: String(ev.dateType || "unknown"),
      eventDate: emptyToNull(ev.eventDate),
      snapshotTime: emptyToNull(ev.snapshotTime),
      queryTime: emptyToNull(ev.queryTime)
    };
  }

  var EVIDENCE_DIFF_LABELS = {
    title: "标题",
    claim: "结论",
    status: "核验结果",
    source: "来源",
    originalUrl: "原始 URL",
    archiveUrl: "存档 URL",
    dateType: "日期类型",
    eventDate: "事件日期",
    snapshotTime: "存档捕获时间",
    queryTime: "最后核验时间"
  };

  function diffSites(local, incoming) {
    var lines = [];
    var left = local || {};
    var right = incoming || {};
    [
      ["name", "名称"],
      ["summary", "摘要"]
    ].forEach(function (pair) {
      var key = pair[0];
      var a = String(left[key] || "");
      var b = String(right[key] || "");
      if (a !== b) {
        lines.push({
          text: pair[1] + "：本机「" + showDiffVal(a) + "」／导入「" + showDiffVal(b) + "」"
        });
      }
    });
    var aList = left.evidence || [];
    var bList = right.evidence || [];
    var n = Math.max(aList.length, bList.length);
    var i;
    for (i = 0; i < n; i++) {
      if (!aList[i] || !bList[i]) {
        var only = aList[i] || bList[i];
        lines.push({
          text:
            "证据第 " +
            (i + 1) +
            " 条只在" +
            (aList[i] ? "本机" : "导入") +
            "出现，ID「" +
            showDiffVal(only && only.id) +
            "」。没有合并或丢弃另一条。"
        });
        continue;
      }
      var va = viewEvidence(aList[i]);
      var vb = viewEvidence(bList[i]);
      if (String(va.id || "") !== String(vb.id || "")) {
        lines.push({
          text:
            "证据第 " +
            (i + 1) +
            " 条 ID：本机「" +
            showDiffVal(va.id) +
            "」／导入「" +
            showDiffVal(vb.id) +
            "」"
        });
      }
      Object.keys(EVIDENCE_DIFF_LABELS).forEach(function (key) {
        if (va[key] === vb[key]) return;
        lines.push({
          field: key,
          evidenceIndex: i,
          evidenceId: va.id || vb.id,
          local: va[key],
          incoming: vb[key],
          text:
            "证据「" +
            showDiffVal(va.id || vb.id) +
            "」" +
            EVIDENCE_DIFF_LABELS[key] +
            "：本机「" +
            showDiffVal(va[key]) +
            "」／导入「" +
            showDiffVal(vb[key]) +
            "」"
        });
      });
    }
    duplicateEvidenceNotes(aList).forEach(function (note) {
      lines.push({ text: "本机" + note });
    });
    duplicateEvidenceNotes(bList).forEach(function (note) {
      lines.push({ text: "导入" + note });
    });
    return lines;
  }

  function singleConflictSignature(plan) {
    if (!plan || plan.action !== "conflict" || !plan.incoming) return "";
    var localKey = plan.local ? JSON.stringify(canonicalizeSite(plan.local)) : "";
    return plan.incoming.id + "\n" + localKey;
  }

  function normalizeIncomingPayload(payload) {
    var problems = [];
    var schema = assertSchema(payload);
    var kind = String(payload.kind || "");
    if (kind === "built-in-seed") {
      throw new Error(
        "这是内置种子导出（built-in-seed），不会导入为自定义卡，以免与只读 FlontDoor 案例重复。"
      );
    }
    if (kind === BACKUP_KIND) {
      throw new Error("这是整库备份，请走备份恢复。");
    }
    if (kind && kind !== "custom-site") {
      throw new Error(
        "不支持的 kind：「" +
          kind +
          "」。请导入单张 custom-site JSON，或整库备份 " +
          BACKUP_KIND +
          "。"
      );
    }
    var evidenceRaw = payload.evidence;
    if (evidenceRaw == null && payload.site) evidenceRaw = payload.site.evidence;
    var site = normalizeSiteRecord(payload.site, evidenceRaw, problems);
    if (!site.createdAt) site.createdAt = new Date().toISOString();
    if (!site.updatedAt) site.updatedAt = site.createdAt;
    return { site: site, problems: problems, schemaVersion: schema, payload: payload };
  }

  function buildSinglePlan(payload, sites) {
    var normalized = normalizeIncomingPayload(payload);
    var incoming = normalized.site;
    var local = findById(sites || [], incoming.id);
    var action = "add";
    if (local && sameContent(local, incoming)) action = "skip";
    else if (local) action = "conflict";
    return {
      mode: "single",
      action: action,
      incoming: incoming,
      local: local ? clone(local) : null,
      problems: normalized.problems,
      schemaVersion: normalized.schemaVersion,
      saveAsCopy: false,
      payload: payload,
      baselineRaw: null,
      notice: ""
    };
  }

  function buildBackupPlan(payload, sites) {
    var schema = assertSchema(payload);
    if (String(payload.kind || "") !== BACKUP_KIND) {
      throw new Error("不是整库备份。");
    }
    if (payload.containsBuiltins === true) {
      throw new Error("这份备份标明含有内置案例，已拒绝导入，以免和个人笔记混写。整份备份未导入。");
    }
    if (!Array.isArray(payload.sites)) {
      throw new Error("整库备份的 sites 必须是数组。整份备份未导入。");
    }
    var problems = [];
    var incomingSites = [];
    var seen = {};
    try {
      payload.sites.forEach(function (rawSite) {
        var evidenceRaw = rawSite && rawSite.evidence != null ? rawSite.evidence : [];
        var site = normalizeSiteRecord(rawSite, evidenceRaw, problems);
        if (seen[site.id]) {
          throw new Error("备份里有重复的卡片 ID：「" + site.id + "」。");
        }
        seen[site.id] = true;
        incomingSites.push(site);
      });
    } catch (err) {
      var msg = err && err.message ? err.message : String(err);
      if (msg.indexOf("整份") === -1) msg += " 整份备份未导入。";
      throw new Error(msg);
    }
    var items = incomingSites.map(function (incoming) {
      var local = findById(sites || [], incoming.id);
      var action = "add";
      if (local && fingerprint(local) === fingerprint(incoming)) action = "same";
      else if (local) action = "conflict";
      return {
        action: action,
        incoming: incoming,
        local: local ? clone(local) : null,
        saveAsCopy: false
      };
    });
    return {
      mode: "backup",
      items: items,
      problems: problems,
      schemaVersion: schema,
      payload: payload,
      baselineRaw: null,
      notice: ""
    };
  }

  function buildPlan(payload, sites) {
    var kind = payload && typeof payload === "object" ? String(payload.kind || "") : "";
    if (kind === BACKUP_KIND) return buildBackupPlan(payload, sites);
    return buildSinglePlan(payload, sites);
  }

  function itemSignature(item) {
    if (!item || item.action !== "conflict" || !item.incoming) return "";
    var localKey = item.local ? fingerprint(item.local) : "";
    return item.incoming.id + "\n" + localKey;
  }

  function rebasePlan(plan, sites) {
    if (!plan) throw new Error("没有可重算的预览");
    if (plan.mode === "backup") {
      var flags = {};
      (plan.items || []).forEach(function (item) {
        if (item.action === "conflict" && item.incoming) {
          flags[item.incoming.id] = {
            sig: itemSignature(item),
            saveAsCopy: !!item.saveAsCopy
          };
        }
      });
      var rebuilt = buildBackupPlan(plan.payload, sites);
      rebuilt.items.forEach(function (item) {
        var prev = item.incoming && flags[item.incoming.id];
        var sameConflict = !!(prev && prev.sig && prev.sig === itemSignature(item));
        item.saveAsCopy = sameConflict ? prev.saveAsCopy : false;
      });
      return rebuilt;
    }
    var single = buildSinglePlan(plan.payload, sites);
    var previous = singleConflictSignature(plan);
    var next = singleConflictSignature(single);
    single.saveAsCopy = !!(previous && previous === next && plan.saveAsCopy);
    return single;
  }

  function applyPlan(sites, plan) {
    var list = clone(sites || []);
    if (!plan) return { ok: false, reason: "bad-plan", message: "没有待确认的导入" };

    if (plan.mode === "backup") {
      var added = [];
      var i;
      for (i = 0; i < plan.items.length; i++) {
        var item = plan.items[i];
        if (item.action === "add") {
          if (findById(list, item.incoming.id)) {
            return {
              ok: false,
              reason: "stale",
              message: "本机记录已变化，请重新核对预览后再确认。原有记录未更改"
            };
          }
          var incoming = clone(item.incoming);
          list.push(incoming);
          added.push(incoming);
        } else if (item.action === "conflict" && item.saveAsCopy) {
          var copied = asCopy(item.incoming, "（副本）");
          list.push(copied);
          added.push(copied);
        }
      }
      if (!added.length) {
        return { ok: true, noop: true, reason: "keep", sites: sites, added: [] };
      }
      return { ok: true, noop: false, sites: list, saved: added[added.length - 1], added: added };
    }

    if (plan.action === "skip") {
      return { ok: true, noop: true, reason: "skip", sites: sites, added: [] };
    }
    if (plan.action === "conflict" && !plan.saveAsCopy) {
      return { ok: true, noop: true, reason: "keep", sites: sites, added: [] };
    }
    var card =
      plan.action === "add" && !plan.saveAsCopy
        ? clone(plan.incoming)
        : asCopy(plan.incoming, "（导入副本）");
    if (plan.action === "add" && !plan.saveAsCopy && findById(list, card.id)) {
      return {
        ok: false,
        reason: "stale",
        message: "本机记录已变化，请重新核对预览后再确认。原有记录未更改"
      };
    }
    list.push(card);
    return { ok: true, noop: false, sites: list, saved: card, added: [card] };
  }

  root.JIAPU_NOTES = {
    STORAGE_KEY: STORAGE_KEY,
    BACKUP_KIND: BACKUP_KIND,
    ALLOWED_STATUSES: ALLOWED_STATUSES,
    ALLOWED_SCHEMA: ALLOWED_SCHEMA,
    EMPTY_NOTE: EMPTY_NOTE,
    PROTECTION_NOTE: PROTECTION_NOTE,
    blockedNote: blockedNote,
    clone: clone,
    fingerprint: fingerprint,
    parseArchive: parseArchive,
    applyMutation: applyMutation,
    asCopy: asCopy,
    exportBackup: exportBackup,
    buildPlan: buildPlan,
    rebasePlan: rebasePlan,
    applyPlan: applyPlan,
    sameContent: sameContent,
    diffSites: diffSites,
    isHttpUrl: isHttpUrl
  };
})(typeof window !== "undefined" ? window : this);
