/**
 * 旧站家谱 V0.2 — 渲染与本地建卡 + JSON 导入 + 整库备份
 * 安全约定：所有用户输入用 textContent / createTextNode；来源仅接受 http(s)。
 * 保存一律先重读再按卡片 ID 合并。损坏或读失败时不写。这不是跨标签原子锁。
 */
(function () {
  "use strict";

  var NOTES = window.JIAPU_NOTES;
  var STORAGE_KEY = NOTES.STORAGE_KEY;
  var seed = window.JIAPU_SEED;
  var ALLOWED_STATUSES = NOTES.ALLOWED_STATUSES;
  var state = {
    customSites: [],
    selectedId: null,
    importPlan: null,
    editBase: null,
    storage: null,
    conflict: null,
    evidenceEdit: null,
    evidenceBaseline: null
  };

  function $(id) {
    return document.getElementById(id);
  }

  function el(tag, attrs, kids) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === "className") node.className = attrs[k];
        else if (k === "text") node.textContent = attrs[k];
        else if (k === "html") node.innerHTML = attrs[k]; // only trusted static fragments
        else if (k.startsWith("on") && typeof attrs[k] === "function") {
          node.addEventListener(k.slice(2).toLowerCase(), attrs[k]);
        } else if (attrs[k] !== null && attrs[k] !== undefined) {
          node.setAttribute(k, attrs[k]);
        }
      });
    }
    (kids || []).forEach(function (c) {
      if (c == null) return;
      node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return node;
  }

  function statusBadge(status) {
    var safe = String(status || "尚未证实");
    var cls = "status status-" + safe.replace(/\//g, "");
    return el("span", { className: cls, text: safe, role: "status" });
  }

  function isHttpUrl(url) {
    if (!url || typeof url !== "string") return false;
    try {
      var u = new URL(url.trim());
      return u.protocol === "http:" || u.protocol === "https:";
    } catch (e) {
      return false;
    }
  }

  function sourceLink(label, url) {
    if (!url) {
      return el("span", { text: label || "（无公开 URL）", className: "muted" });
    }
    if (!isHttpUrl(url)) {
      return el("span", { text: (label || url) + "（非 http(s)，已忽略链接）" });
    }
    var a = el("a", {
      href: url.trim(),
      target: "_blank",
      rel: "noopener noreferrer",
      text: label || url
    });
    return a;
  }

  function toast(msg) {
    var t = $("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(function () {
      t.classList.remove("show");
    }, 2600);
  }

  function notifySitesChanged() {
    document.dispatchEvent(new CustomEvent("jiapu-sites-changed"));
  }

  function clone(value) {
    return NOTES.clone(value);
  }

  function readStorage() {
    try {
      return NOTES.parseArchive(localStorage.getItem(STORAGE_KEY), false);
    } catch (e) {
      return NOTES.parseArchive(null, true);
    }
  }

  function renderStorageNotes() {
    var archive = state.storage;
    var blocked = !archive || !archive.ok;
    var banner = $("storage-banner");
    var empty = $("storage-empty-hint");
    var caseNote = $("case-storage-note");
    var backupBtn = $("backup-notes");
    if (banner) {
      banner.hidden = !blocked;
      banner.textContent = "";
      if (blocked) {
        banner.appendChild(el("p", { text: NOTES.blockedNote(archive) }));
        if (archive && archive.raw != null && archive.raw !== "") {
          banner.appendChild(
            el("button", {
              type: "button",
              id: "export-raw-notes",
              text: "导出原文用于恢复",
              onClick: function () {
                downloadText(String(archive.raw), "jiapu-notes-raw-recovery.txt", "text/plain");
              }
            })
          );
        }
      }
    }
    var showEmpty = !blocked && (!state.customSites || !state.customSites.length);
    if (empty) {
      empty.hidden = !showEmpty;
      empty.textContent = showEmpty ? NOTES.EMPTY_NOTE : "";
    }
    if (caseNote) {
      if (blocked) {
        caseNote.hidden = false;
        caseNote.textContent =
          "本机笔记暂时不能读入索引。存储已禁止写入。若还能读到原文，请用「导出原文用于恢复」。";
      } else if (showEmpty) {
        caseNote.hidden = false;
        caseNote.textContent = "本机笔记不在这份目录里。请从原目录导出备份，再到这里恢复。";
      } else {
        caseNote.hidden = true;
        caseNote.textContent = "";
      }
    }
    if (backupBtn) backupBtn.disabled = !!blocked;
  }

  function adoptSites(sites) {
    state.customSites = sites || [];
    state.storage = readStorage();
    if (!state.storage.ok) {
      state.storage = {
        ok: true,
        reason: "ok",
        raw: JSON.stringify(state.customSites),
        sites: state.customSites
      };
    }
    renderStorageNotes();
    notifySitesChanged();
  }

  function persistSites(sites) {
    var serialized;
    try {
      serialized = JSON.stringify(sites);
    } catch (e) {
      return { ok: false, reason: "write-failed", message: "保存失败，原有记录未更改" };
    }
    try {
      localStorage.setItem(STORAGE_KEY, serialized);
    } catch (e2) {
      return { ok: false, reason: "write-failed", message: "保存失败，原有记录未更改" };
    }
    var check;
    try {
      check = localStorage.getItem(STORAGE_KEY);
    } catch (e3) {
      return {
        ok: false,
        reason: "read-failed",
        message: "写入后无法回读，请不要把这次当成已保存"
      };
    }
    if (check !== serialized) {
      var parsed = NOTES.parseArchive(check, false);
      if (parsed.ok) state.customSites = parsed.sites;
      state.storage = parsed.ok ? parsed : state.storage;
      renderStorageNotes();
      renderSiteList();
      return {
        ok: false,
        reason: "race",
        message: "存储在写入时又被改过，这次没有当成已保存。表单还在，请重试。"
      };
    }
    return { ok: true, sites: sites };
  }

  function showConflict(conflict) {
    state.conflict = conflict;
    renderConflict();
    toast("同一张卡已被另一页修改或删除，没有覆盖");
  }

  function commitMutation(mutation) {
    var archive = readStorage();
    state.storage = archive;
    if (!archive.ok) {
      renderStorageNotes();
      toast(NOTES.blockedNote(archive));
      return { ok: false, reason: archive.reason };
    }
    var applied = NOTES.applyMutation(archive.sites, mutation);
    if (!applied.ok && applied.reason === "conflict") {
      showConflict(applied.conflict);
      return applied;
    }
    if (!applied.ok) {
      toast("保存失败，原有记录未更改");
      return applied;
    }
    var wrote = persistSites(applied.sites);
    if (!wrote.ok) {
      toast(wrote.message || "保存失败，原有记录未更改");
      return wrote;
    }
    state.conflict = null;
    renderConflict();
    adoptSites(wrote.sites);
    return { ok: true, saved: applied.saved, sites: wrote.sites };
  }

  function readEvidenceForm() {
    if (!$("evidence-form")) return null;
    function val(id) {
      var node = $(id);
      return node ? String(node.value || "") : "";
    }
    return {
      title: val("ev-title"),
      claim: val("ev-claim"),
      status: val("ev-status"),
      source: val("ev-source"),
      originalUrl: val("ev-original"),
      archiveUrl: val("ev-archive"),
      dateType: val("ev-date-type"),
      eventDate: val("ev-event-date"),
      snapshotTime: val("ev-snapshot"),
      queryTime: val("ev-query")
    };
  }

  function evidenceFormDirty() {
    var now = readEvidenceForm();
    if (!now || !state.evidenceBaseline) return false;
    return JSON.stringify(now) !== JSON.stringify(state.evidenceBaseline);
  }

  function assignIfChanged(obj, key, value) {
    var next = value ? value : null;
    var prev = obj[key] == null || obj[key] === "" ? null : obj[key];
    if (prev === next) return;
    obj[key] = next;
  }

  function assignUrlIfChanged(obj, key, value) {
    var next = value ? value : null;
    var prev = obj[key] || null;
    if (prev === next) return;
    if (next == null) delete obj[key];
    else obj[key] = next;
  }

  function setSelectValue(id, value) {
    var sel = $(id);
    if (!sel) return;
    var wanted = value == null ? "" : String(value);
    if (!wanted) return;
    var found = false;
    Array.prototype.forEach.call(sel.options, function (opt) {
      if (opt.value === wanted) found = true;
    });
    if (!found) sel.appendChild(el("option", { value: wanted, text: wanted }));
    sel.value = wanted;
  }

  function rememberEvidenceBaseline() {
    state.evidenceBaseline = readEvidenceForm();
  }

  function formDirty() {
    if (evidenceFormDirty()) return true;
    var base = state.editBase;
    var nameEl = $("site-name");
    var summaryEl = $("site-summary");
    if (!nameEl || !summaryEl) return false;
    var name = nameEl.value.trim();
    var summary = summaryEl.value.trim();
    var isTest = $("site-test").checked;
    var unverified = $("site-unverified").checked;
    if (!base) return !!(name || summary || isTest || !unverified);
    return (
      name !== String(base.name || "") ||
      summary !== String(base.summary || "") ||
      isTest !== !!base.isTestSample ||
      unverified !== !!base.unverified
    );
  }

  function externalRefresh() {
    if (state.conflict) return;
    var dirty = formDirty();
    var archive = readStorage();
    state.storage = archive;
    if (!archive.ok) {
      renderStorageNotes();
      notifySitesChanged();
      return;
    }
    state.customSites = archive.sites;
    renderSiteList();
    renderStorageNotes();
    notifySitesChanged();
    if (dirty) return;
    var still = null;
    if (state.selectedId) {
      archive.sites.forEach(function (site) {
        if (site && site.id === state.selectedId) still = site;
      });
    }
    if (still) {
      state.editBase = clone(still);
      fillSiteForm(still);
    } else if (state.selectedId) {
      state.selectedId = null;
      state.editBase = null;
      resetSiteForm();
    }
    renderEvidenceTable();
  }

  function keepCurrent() {
    discardDraft("keep");
  }

  function reloadForEdit() {
    discardDraft("reload");
  }

  function discardDraft(mode) {
    var id = state.conflict ? state.conflict.siteId : state.selectedId;
    var archive = readStorage();
    state.storage = archive;
    if (!archive.ok) {
      renderStorageNotes();
      toast(NOTES.blockedNote(archive));
      return;
    }
    state.conflict = null;
    state.evidenceEdit = null;
    state.evidenceBaseline = null;
    renderConflict();
    adoptSites(archive.sites);
    var site = null;
    archive.sites.forEach(function (item) {
      if (item && item.id === id) site = item;
    });
    if (site) {
      state.selectedId = site.id;
      state.editBase = clone(site);
      fillSiteForm(site);
    } else {
      state.selectedId = null;
      state.editBase = null;
      resetSiteForm();
    }
    renderSiteList();
    renderEvidenceTable();
    if (mode === "reload" && site) {
      var name = $("site-name");
      if (name && typeof name.focus === "function") name.focus({ preventScroll: true });
      toast("已重新载入最新记录，可以再编辑");
    } else if (mode === "reload") {
      toast("这张卡已不在当前记录里。没有写入。");
    } else {
      toast("已保留当前记录，本次没有写入");
    }
  }

  function saveConflictCopy() {
    var pending = state.conflict && state.conflict.pending;
    if (!pending) {
      toast("没有可另存的内容");
      return;
    }
    var copy = NOTES.asCopy(pending, "（副本）");
    var result = commitMutation({ type: "create", site: copy, pending: copy });
    if (!result.ok) return;
    state.selectedId = result.saved.id;
    state.editBase = clone(result.saved);
    state.evidenceEdit = null;
    fillSiteForm(result.saved);
    renderSiteList();
    renderEvidenceTable();
    toast("已把本次内容另存为副本，另一页的记录仍在");
  }

  function renderConflict() {
    var host = $("save-conflict");
    var conflict = state.conflict;
    if (!host) return;
    if (!conflict) {
      host.hidden = true;
      host.textContent = "";
      return;
    }
    host.hidden = false;
    host.textContent = "";
    host.appendChild(
      el("h3", {
        id: "save-conflict-title",
        text: conflict.kind === "deleted" ? "同一张卡已被另一页删除" : "同一张卡已被另一页修改"
      })
    );
    host.appendChild(
      el("p", {
        text: "没有覆盖当前记录。可以保留当前（放弃本次），把本次内容另存为副本，或返回重看（重新载入最新后再编辑）。"
      })
    );
    if (conflict.latest && conflict.latest.name) {
      host.appendChild(el("p", { text: "当前存储里的名称：「" + conflict.latest.name + "」。" }));
    } else if (conflict.kind === "deleted") {
      host.appendChild(el("p", { text: "当前存储里已经没有这张卡。" }));
    }
    var row = el("div", { className: "btn-row" });
    row.appendChild(
      el("button", {
        type: "button",
        id: "save-conflict-keep",
        text: "保留当前（放弃本次）",
        onClick: keepCurrent
      })
    );
    var copyBtn = el("button", {
      type: "button",
      id: "save-conflict-copy",
      className: "secondary",
      text: "另存副本",
      onClick: saveConflictCopy
    });
    if (!conflict.pending) copyBtn.disabled = true;
    row.appendChild(copyBtn);
    row.appendChild(
      el("button", {
        type: "button",
        id: "save-conflict-reload",
        className: "secondary",
        text: "返回重看",
        onClick: reloadForEdit
      })
    );
    host.appendChild(row);
    host.tabIndex = -1;
    if (typeof host.focus === "function") host.focus({ preventScroll: true });
  }

  function backupAll() {
    var archive = readStorage();
    state.storage = archive;
    if (!archive.ok) {
      renderStorageNotes();
      toast(NOTES.blockedNote(archive));
      return;
    }
    var payload = NOTES.exportBackup(archive.sites, {
      schemaVersion: seed.schemaVersion,
      exportedAt: new Date().toISOString(),
      timezoneNote: seed.timezoneNote
    });
    var day = String(payload.exportedAt || "").slice(0, 10).replace(/-/g, "") || "backup";
    downloadText(
      JSON.stringify(payload, null, 2),
      "jiapu-notes-backup-" + day + ".json",
      "application/json"
    );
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

  /* ---------- Seed rendering ---------- */

  function renderLegend() {
    var ul = $("status-legend");
    if (!ul) return;
    ul.textContent = "";
    seed.statusLegend.forEach(function (item) {
      ul.appendChild(
        el("li", null, [
          statusBadge(item.id),
          el("span", { text: item.meaning })
        ])
      );
    });
  }

  function textBlocks(text) {
    return String(text || "")
      .split(/\n\n+/)
      .filter(function (part) {
        return part.replace(/\s/g, "") !== "";
      });
  }

  function labeledBox(title, text) {
    var box = el("div", { className: "tl-box" });
    box.appendChild(el("strong", { text: title }));
    textBlocks(text).forEach(function (part) {
      box.appendChild(el("p", { className: "tl-prose", text: part }));
    });
    return box;
  }

  function sourceRoleClass(role) {
    if (role === "教程存档") return "source-tutorial";
    if (role === "样例文件头") return "source-sample";
    return "source-comment";
  }

  function renderDistinctSources(sources) {
    var stack = el("div", { className: "source-stack" });
    stack.appendChild(el("strong", { className: "source-stack-title", text: "来源" }));
    (sources || []).forEach(function (s) {
      var block = el("div", { className: "source-block " + sourceRoleClass(s.role) });
      block.appendChild(el("div", { className: "label", text: s.role || "来源" }));
      block.appendChild(sourceLink(s.label, s.url));
      if (s.note) block.appendChild(el("p", { className: "source-note", text: s.note }));
      stack.appendChild(block);
    });
    return stack;
  }

  function timelineGlance(node) {
    var map = {
      "tl-2006-06-30": "原站关掉以后，避难所里大家还在接着聊天讨论。",
      "tl-2006-07-19":
        "2006 年 7 月，muracchi 问了教程，葉月まっつん给了网址。教程存档找到了，样例没播放过。",
      "tl-2006-07-29": "2006 年 7 月 29 日，管理员说上传作品用的工具差不多装好、测好了。",
      "tl-2006-12":
        "2006 年 12 月的讨论里能看出有人在用这个上传工具，但没人能确认当时真的上传成功了。",
      "tl-2007-03-11": "2007 年公告说公开测试的是一个叫 FLKEDIT 的编辑软件，不是上传工具。"
    };
    return map[node.id] || node.title;
  }

  function moreFold(children) {
    var more = el("details", { className: "plain-more" });
    more.appendChild(
      el("summary", null, [
        el("span", { className: "when-closed", text: "看详细证据" }),
        el("span", { className: "when-open", text: "收起" })
      ])
    );
    (children || []).forEach(function (child) {
      if (child) more.appendChild(child);
    });
    return more;
  }

  function renderOpenableTimelineCard(node) {
    var details = el("details", { className: "tl-card tl-openable", id: node.id });
    var afford = el("span", { className: "tl-affordance", text: "看详细证据" });
    var summary = el("summary", { className: "tl-summary" });
    summary.appendChild(
      el("div", { className: "tl-head" }, [
        el("span", { className: "tl-date", text: node.dateDisplay }),
        statusBadge(node.status),
        afford
      ])
    );
    summary.appendChild(el("p", { className: "glance", text: timelineGlance(node) }));
    summary.appendChild(el("h3", { text: node.title }));
    details.appendChild(summary);

    var body = el("div", { className: "tl-body" });
    body.appendChild(el("p", { className: "tl-claim", text: node.claim }));
    if (node.dateLine) {
      body.appendChild(el("p", { className: "tl-prose", text: "日期：" + node.dateLine }));
    }
    body.appendChild(labeledBox("发生了什么", node.whatHappenedThen));
    body.appendChild(renderDistinctSources(node.sources));
    body.appendChild(labeledBox("能证明什么", node.canProve));

    var cannot = el("div", { className: "tl-box" });
    cannot.appendChild(el("strong", { text: "不能证明什么" }));
    var ul = el("ul", { className: "unproven" });
    (node.cannotProve || []).forEach(function (item) {
      ul.appendChild(el("li", { text: item }));
    });
    cannot.appendChild(ul);
    body.appendChild(cannot);
    body.appendChild(labeledBox("今天打开到哪一步", node.whatVerifiableNow));
    details.appendChild(body);

    details.addEventListener("toggle", function () {
      afford.textContent = details.open ? "收起" : "看详细证据";
    });
    if ((location.hash || "") === "#" + node.id) {
      details.open = true;
      afford.textContent = "收起";
    }
    return details;
  }

  function revealHash() {
    var id = (location.hash || "").replace(/^#/, "");
    var node = id ? document.getElementById(id) : null;
    if (!node) return;
    if (node.tagName === "DETAILS") node.open = true;
    if (typeof node.scrollIntoView === "function") node.scrollIntoView();
  }

  function renderTimeline() {
    var list = $("timeline");
    if (!list) return;
    list.textContent = "";

    seed.timeline.forEach(function (node) {
      if (node.openable) {
        list.appendChild(el("li", null, [renderOpenableTimelineCard(node)]));
        return;
      }
      var card = el("div", { className: "tl-card" });

      var head = el("div", { className: "tl-head" }, [
        el("span", { className: "tl-date", text: node.dateDisplay }),
        statusBadge(node.status)
      ]);
      card.appendChild(head);
      card.appendChild(el("p", { className: "glance", text: timelineGlance(node) }));
      card.appendChild(el("h3", { text: node.title }));
      var folded = [];
      folded.push(el("p", { className: "tl-claim", text: node.claim }));

      if (node.parallel && node.records) {
        var par = el("div", { className: "parallel" });
        node.records.forEach(function (r) {
          var box = el("div", { className: "parallel-item" });
          box.appendChild(el("div", { className: "label", text: r.label }));
          box.appendChild(el("div", { text: r.claim }));
          box.appendChild(statusBadge(r.status));
          box.appendChild(el("div", { className: "sources" }, [
            sourceLink(r.source.label, r.source.url)
          ]));
          par.appendChild(box);
        });
        folded.push(par);
      }

      var grid = el("div", { className: "tl-grid" }, [
        el("div", { className: "tl-box" }, [
          el("strong", { text: "当年发生了什么" }),
          document.createTextNode(node.whatHappenedThen)
        ]),
        el("div", { className: "tl-box" }, [
          el("strong", { text: "现在还能验证什么" }),
          document.createTextNode(node.whatVerifiableNow)
        ])
      ]);
      folded.push(grid);

      if (node.unproven && node.unproven.length) {
        var up = el("ul", { className: "unproven" });
        up.appendChild(
          el("li", {
            text: "未证实 / 边界：" + node.unproven.join("；")
          })
        );
        folded.push(up);
      }

      if (node.sources && node.sources.length && !node.parallel) {
        var src = el("div", { className: "sources" });
        node.sources.forEach(function (s) {
          src.appendChild(sourceLink(s.label, s.url));
        });
        folded.push(src);
      }

      card.appendChild(moreFold(folded));

      list.appendChild(el("li", null, [card]));
    });
  }

  function renderWorkCard(work) {
    var card = el("article", {
      className: "work-card",
      "aria-labelledby": work.id + "-title"
    });

    card.appendChild(statusBadge(work.status));
    card.appendChild(
      el("h3", {
        id: work.id + "-title",
        text: work.number + "《" + work.title + "》"
      })
    );
    var glance =
      work.id === "work-153"
        ? "已知对照。不是这次新找回。"
        : work.id === "work-178"
          ? "ARC 索引返回 401，未取得 MIDI 本体。"
          : work.role || "";
    card.appendChild(el("p", { className: "glance", text: glance }));
    var folded = [];
    folded.push(
      el("p", {
        className: "work-meta",
        text: "作者 " + work.author + " ／ 账号 " + work.account
      })
    );
    folded.push(el("p", { className: "work-role", text: work.role }));

    if (work.file) {
      var fb = el("div", { className: "file-box" });
      fb.appendChild(
        document.createTextNode(
          "解包后 " +
            work.file.bytes.toLocaleString("zh-CN") +
            " 字节 · " +
            work.file.format +
            " · " +
            work.file.tracks +
            " 轨\nSHA-256: " +
            work.file.sha256
        )
      );
      folded.push(fb);
    } else {
      folded.push(
        el("div", {
          className: "no-file-box",
          text: "本轮未取得 MIDI 本体。无哈希、无播放器。"
        })
      );
    }

    var dl = el("dl", { className: "dates-block" });
    if (work.dates.snapshotUtc) {
      dl.appendChild(el("dt", { text: "快照时间（UTC）" }));
      dl.appendChild(el("dd", { text: work.dates.snapshotUtc }));
    }
    if (work.dates.snapshotShanghai) {
      dl.appendChild(el("dt", { text: "快照时间（Asia/Shanghai）" }));
      dl.appendChild(el("dd", { text: work.dates.snapshotShanghai }));
    }
    if (work.dates.workPageSnapshot) {
      dl.appendChild(el("dt", { text: "作品页存档" }));
      dl.appendChild(el("dd", { text: work.dates.workPageSnapshot }));
    }
    if (work.dates.getfileSnapshot) {
      dl.appendChild(el("dt", { text: "getfile 存档" }));
      dl.appendChild(el("dd", { text: work.dates.getfileSnapshot }));
    }
    if (work.dates.workDate) {
      dl.appendChild(el("dt", { text: "作品日期" }));
      dl.appendChild(el("dd", { text: work.dates.workDate }));
    }
    if (work.dates.queryNote) {
      dl.appendChild(el("dt", { text: "查询说明" }));
      dl.appendChild(el("dd", { text: work.dates.queryNote }));
    }
    folded.push(dl);

    var evUl = el("ul", { className: "ev-list" });
    (work.evidence || []).forEach(function (ev) {
      var li = el("li", { className: "ev-item" });
      li.appendChild(el("div", { className: "ev-title", text: ev.title }));
      li.appendChild(statusBadge(ev.status));
      li.appendChild(el("p", { text: ev.claim }));
      if (ev.eventDate) {
        li.appendChild(
          el("p", { className: "work-meta", text: "事件日期：" + ev.eventDate })
        );
      }
      if (ev.snapshotTime) {
        li.appendChild(
          el("p", {
            className: "work-meta",
            text: "存档捕获时间：" + ev.snapshotTime
          })
        );
      }
      if (ev.queryTime) {
        li.appendChild(
          el("p", {
            className: "work-meta",
            text: "最后核验时间：" + ev.queryTime
          })
        );
      }
      if (ev.displayNote) {
        li.appendChild(el("p", { className: "capture-note", text: ev.displayNote }));
      }
      if (ev.source && isHttpUrl(ev.source)) {
        li.appendChild(
          el("div", { className: "sources" }, [sourceLink("来源", ev.source)])
        );
      } else {
        li.appendChild(
          el("p", {
            className: "work-meta",
            text: "无公开可点击来源。"
          })
        );
      }
      evUl.appendChild(li);
    });
    folded.push(evUl);

    if (work.notes && work.notes.length) {
      var notes = el("ul", { className: "notes" });
      work.notes.forEach(function (n) {
        notes.appendChild(el("li", { text: n }));
      });
      folded.push(notes);
    }

    card.appendChild(moreFold(folded));
    return card;
  }

  function renderWorks() {
    var root = $("works");
    if (!root) return;
    root.textContent = "";
    seed.works.forEach(function (w) {
      root.appendChild(renderWorkCard(w));
    });
  }

  function renderClose() {
    var box = $("official-close");
    if (!box) return;
    box.textContent = "";
    box.appendChild(el("strong", { text: "结案摘要（已批准，非新主张）" }));
    box.appendChild(document.createTextNode(seed.officialClose));
  }

  function renderUnanswered() {
    var ul = $("unanswered");
    if (!ul) return;
    ul.textContent = "";
    seed.site.unanswered.forEach(function (q) {
      ul.appendChild(el("li", { text: q }));
    });
  }

  /* ---------- Custom sites ---------- */

  function getSelectedSite() {
    if (state.editBase && state.editBase.id === state.selectedId) return state.editBase;
    if (!state.selectedId) return null;
    for (var i = 0; i < state.customSites.length; i++) {
      if (state.customSites[i].id === state.selectedId) {
        return state.customSites[i];
      }
    }
    return null;
  }

  function renderSiteList() {
    var ul = $("site-list");
    if (!ul) return;
    ul.textContent = "";
    if (!state.customSites.length) {
      ul.appendChild(
        el("li", {
          className: "empty",
          text:
            state.storage && !state.storage.ok
              ? "写入已禁止。存储里的原文还没有被当成空列表。"
              : "还没有自定义旧站。用左侧表单新建一张卡（例如测试样例）。"
        })
      );
      return;
    }
    state.customSites.forEach(function (site) {
      var li = el("li", {
        className:
          "site-item" + (site.id === state.selectedId ? " active" : "")
      });
      var title = el("h4");
      title.appendChild(document.createTextNode(site.name));
      if (site.isTestSample) {
        title.appendChild(
          el("span", { className: "badge-test", text: "测试样例" })
        );
      }
      if (site.unverified) {
        title.appendChild(
          el("span", { className: "badge-test", text: "未核验" })
        );
      }
      li.appendChild(title);
      li.appendChild(
        el("p", {
          className: "work-meta",
          text:
            (site.summary || "（无摘要）") +
            " · 证据 " +
            (site.evidence ? site.evidence.length : 0) +
            " 条"
        })
      );
      var row = el("div", { className: "btn-row" });
      row.appendChild(
        el("button", {
          type: "button",
          className: "secondary",
          text: "查看 / 编辑",
          onClick: function () {
            if (evidenceFormDirty()) {
              toast("先保存或取消当前证据，再切换卡片");
              return;
            }
            state.evidenceEdit = null;
            state.selectedId = site.id;
            state.editBase = clone(site);
            state.conflict = null;
            renderConflict();
            fillSiteForm(site);
            renderSiteList();
            renderEvidenceTable();
            toast("已选中：" + site.name);
          }
        })
      );
      row.appendChild(
        el("button", {
          type: "button",
          className: "secondary",
          text: "导出 MD",
          onClick: function () {
            downloadText(
              siteToMarkdown(site),
              slug(site.name) + ".md",
              "text/markdown"
            );
          }
        })
      );
      row.appendChild(
        el("button", {
          type: "button",
          className: "secondary",
          text: "导出 JSON",
          onClick: function () {
            downloadText(
              JSON.stringify(siteToExport(site), null, 2),
              slug(site.name) + ".json",
              "application/json"
            );
          }
        })
      );
      row.appendChild(
        el("button", {
          type: "button",
          className: "danger",
          text: "删除",
          onClick: function () {
            if (!confirm("确定删除「" + site.name + "」？此操作只影响本机浏览器。")) {
              return;
            }
            var result = commitMutation({
              type: "delete",
              siteId: site.id,
              baselineFp: NOTES.fingerprint(site),
              pending: clone(site)
            });
            if (!result.ok) return;
            if (state.selectedId === site.id) {
              state.selectedId = null;
              state.editBase = null;
              resetSiteForm();
            }
            renderSiteList();
            renderEvidenceTable();
            toast("已删除");
          }
        })
      );
      li.appendChild(row);
      ul.appendChild(li);
    });
  }

  function renderEvidenceTable() {
    var host = $("evidence-panel");
    if (!host) return;
    host.textContent = "";
    var site = getSelectedSite();
    if (!site) {
      host.appendChild(
        el("p", {
          className: "empty",
          text: "先新建或选中一张旧站卡，再添加证据。"
        })
      );
      return;
    }
    host.appendChild(
      el("p", {
        className: "hint",
        text: "内置案例只读。这里只编辑本机自建卡上的证据。"
      })
    );
    host.appendChild(
      el("h3", { text: "证据列表 · " + site.name })
    );
    if (!site.evidence || !site.evidence.length) {
      host.appendChild(
        el("p", { className: "empty", text: "尚无证据。用下方表单添加。" })
      );
    } else {
      var table = el("table", { className: "ev-table" });
      var thead = el("thead");
      var hr = el("tr");
      ["标题", "结论", "核验结果", "链接", "时间", "操作"].forEach(function (h) {
        hr.appendChild(el("th", { text: h }));
      });
      thead.appendChild(hr);
      table.appendChild(thead);
      var tbody = el("tbody");
      site.evidence.forEach(function (ev, idx) {
        var tr = el("tr");
        tr.appendChild(el("td", { text: ev.title }));
        tr.appendChild(el("td", { text: ev.claim }));
        var st = el("td");
        st.appendChild(statusBadge(ev.status));
        tr.appendChild(st);
        var srcTd = el("td");
        if (ev.originalUrl) srcTd.appendChild(el("div", { text: "原始 " + ev.originalUrl }));
        if (ev.archiveUrl) srcTd.appendChild(el("div", { text: "存档 " + ev.archiveUrl }));
        if (ev.source && isHttpUrl(ev.source)) srcTd.appendChild(sourceLink("来源", ev.source));
        else if (!ev.originalUrl && !ev.archiveUrl) srcTd.appendChild(document.createTextNode("—"));
        tr.appendChild(srcTd);
        tr.appendChild(
          el("td", {
            text:
              (ev.eventDate ? "事件 " + ev.eventDate : "事件 （空）") +
              (ev.snapshotTime ? " / 捕获 " + ev.snapshotTime : " / 捕获 （空）") +
              (ev.queryTime ? " / 核验 " + ev.queryTime : " / 核验 （空）")
          })
        );
        var ops = el("td");
        ops.appendChild(
          el("button", {
            type: "button",
            className: "secondary",
            text: "编辑",
            onClick: function () {
              if (
                state.evidenceEdit &&
                state.evidenceEdit.index === idx &&
                state.evidenceEdit.id === ev.id
              ) {
                return;
              }
              if (evidenceFormDirty()) {
                toast("先保存或取消当前证据，再编辑另一条");
                return;
              }
              state.evidenceEdit = { index: idx, id: ev.id };
              renderEvidenceTable();
            }
          })
        );
        ops.appendChild(
          el("button", {
            type: "button",
            className: "danger",
            text: "删",
            onClick: function () {
              if (evidenceFormDirty()) {
                toast("先保存或取消当前证据，再删除");
                return;
              }
              var base = state.editBase && state.editBase.id === site.id ? state.editBase : site;
              var pending = clone(base);
              pending.evidence = (pending.evidence || []).slice();
              pending.evidence.splice(idx, 1);
              pending.updatedAt = new Date().toISOString();
              var result = commitMutation({
                type: "delete-evidence",
                siteId: base.id,
                baselineFp: NOTES.fingerprint(base),
                evidenceIndex: idx,
                evidenceId: ev.id,
                updatedAt: pending.updatedAt,
                pending: pending
              });
              if (!result.ok) return;
              state.editBase = clone(result.saved);
              renderSiteList();
              renderEvidenceTable();
            }
          })
        );
        tr.appendChild(ops);
        tbody.appendChild(tr);
      });
      table.appendChild(tbody);
      host.appendChild(table);
    }

    var editing = null;
    if (state.evidenceEdit && site.evidence) {
      var editAt = state.evidenceEdit.index;
      var editRow = site.evidence[editAt];
      if (editRow && editRow.id === state.evidenceEdit.id) editing = editRow;
      else state.evidenceEdit = null;
    }

    var form = el("form", { id: "evidence-form" });
    form.appendChild(el("h3", { text: editing ? "编辑证据" : "添加证据" }));
    if (editing) {
      form.appendChild(
        el("p", {
          className: "hint",
          text:
            "正在编辑第 " +
            (state.evidenceEdit.index + 1) +
            " 条，证据 ID：" +
            editing.id +
            "。保存或取消之后才会离开这张表。"
        })
      );
    }
    form.appendChild(field("ev-title", "标题", "text", true));
    form.appendChild(field("ev-claim", "结论", "textarea", true));
    form.appendChild(selectField("ev-status", "核验结果", ALLOWED_STATUSES));
    form.appendChild(field("ev-original", "原始 URL（仅 http/https，未知留空）", "url", false));
    form.appendChild(field("ev-archive", "存档 URL（仅 http/https，未知留空）", "url", false));
    form.appendChild(
      field("ev-source", "来源 URL（旧字段，与原始 URL、存档 URL 分开）", "url", false)
    );
    form.appendChild(
      selectField("ev-date-type", "日期类型", [
        "event",
        "snapshot",
        "query",
        "work",
        "unknown"
      ])
    );
    form.appendChild(field("ev-event-date", "事件日期（未知留空；模糊原文照写）", "text", false));
    form.appendChild(
      field("ev-snapshot", "存档捕获时间（与事件日期分开；未知留空）", "text", false)
    );
    form.appendChild(
      field("ev-query", "最后核验时间（与捕获时间分开；未知留空）", "text", false)
    );
    form.appendChild(
      el("p", {
        className: "hint",
        text: "空着就保持空白，不会填今天，也不会猜时区。已经写下的模糊日期照原文保存。"
      })
    );
    var row = el("div", { className: "btn-row" });
    row.appendChild(
      el("button", { type: "submit", text: editing ? "保存证据" : "添加证据" })
    );
    row.appendChild(
      el("button", {
        type: "button",
        className: "secondary",
        id: "ev-cancel",
        text: "取消（不写入）",
        onClick: function () {
          state.evidenceEdit = null;
          renderEvidenceTable();
          toast("已取消，没有写入");
        }
      })
    );
    form.appendChild(row);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var title = $("ev-title").value.trim();
      var claim = $("ev-claim").value.trim();
      var status = $("ev-status").value;
      var source = $("ev-source").value.trim();
      var originalUrl = $("ev-original").value.trim();
      var archiveUrl = $("ev-archive").value.trim();
      var dateType = $("ev-date-type").value;
      var eventDate = $("ev-event-date").value.trim();
      var snapshotTime = $("ev-snapshot").value.trim();
      var queryTime = $("ev-query").value.trim();
      if (!title || !claim) {
        toast("标题和结论必填");
        return;
      }
      if (originalUrl && !isHttpUrl(originalUrl)) {
        toast("原始 URL 必须是 http 或 https，或留空");
        return;
      }
      if (archiveUrl && !isHttpUrl(archiveUrl)) {
        toast("存档 URL 必须是 http 或 https，或留空");
        return;
      }
      if (source && !isHttpUrl(source)) {
        toast("来源必须是 http 或 https URL，或留空");
        return;
      }
      var base = state.editBase && state.editBase.id === site.id ? state.editBase : site;
      var now = new Date().toISOString();
      if (editing) {
        var nextEv = clone(editing);
        assignIfChanged(nextEv, "title", title);
        assignIfChanged(nextEv, "claim", claim);
        assignIfChanged(nextEv, "status", status);
        assignIfChanged(nextEv, "source", source);
        assignUrlIfChanged(nextEv, "originalUrl", originalUrl);
        assignUrlIfChanged(nextEv, "archiveUrl", archiveUrl);
        assignIfChanged(nextEv, "dateType", dateType);
        assignIfChanged(nextEv, "eventDate", eventDate);
        assignIfChanged(nextEv, "snapshotTime", snapshotTime);
        assignIfChanged(nextEv, "queryTime", queryTime);
        var pendingEdit = clone(base);
        pendingEdit.evidence = (pendingEdit.evidence || []).slice();
        pendingEdit.evidence[state.evidenceEdit.index] = nextEv;
        pendingEdit.updatedAt = now;
        var edited = commitMutation({
          type: "update-evidence",
          siteId: base.id,
          baselineFp: NOTES.fingerprint(base),
          evidenceIndex: state.evidenceEdit.index,
          evidenceId: editing.id,
          evidence: nextEv,
          updatedAt: now,
          pending: pendingEdit
        });
        if (!edited.ok) return;
        state.evidenceEdit = null;
        state.editBase = clone(edited.saved);
        renderSiteList();
        renderEvidenceTable();
        toast("证据已保存到本机");
        return;
      }
      var evidence = {
        id: uid("ev"),
        title: title,
        claim: claim,
        status: status,
        source: source || null,
        dateType: dateType,
        eventDate: eventDate || null,
        snapshotTime: snapshotTime || null,
        queryTime: queryTime || null
      };
      if (originalUrl) evidence.originalUrl = originalUrl;
      if (archiveUrl) evidence.archiveUrl = archiveUrl;
      var pending = clone(base);
      pending.evidence = (pending.evidence || []).concat([evidence]);
      pending.updatedAt = now;
      var result = commitMutation({
        type: "add-evidence",
        siteId: base.id,
        baselineFp: NOTES.fingerprint(base),
        evidence: evidence,
        updatedAt: now,
        pending: pending
      });
      if (!result.ok) return;
      state.evidenceEdit = null;
      state.editBase = clone(result.saved);
      renderSiteList();
      renderEvidenceTable();
      toast("证据已添加并写入本机");
    });
    host.appendChild(form);
    if (editing) {
      $("ev-title").value = editing.title || "";
      $("ev-claim").value = editing.claim || "";
      setSelectValue("ev-status", editing.status);
      $("ev-source").value = editing.source || "";
      $("ev-original").value = editing.originalUrl || "";
      $("ev-archive").value = editing.archiveUrl || "";
      setSelectValue("ev-date-type", editing.dateType || "unknown");
      $("ev-event-date").value = editing.eventDate || "";
      $("ev-snapshot").value = editing.snapshotTime || "";
      $("ev-query").value = editing.queryTime || "";
    }
    rememberEvidenceBaseline();
  }

  function field(id, labelText, type, required) {
    var wrap = el("div", { className: "field" });
    wrap.appendChild(el("label", { for: id, text: labelText }));
    if (type === "textarea") {
      wrap.appendChild(
        el("textarea", {
          id: id,
          name: id,
          required: required ? "required" : null
        })
      );
    } else {
      wrap.appendChild(
        el("input", {
          id: id,
          name: id,
          type: type,
          required: required ? "required" : null
        })
      );
    }
    return wrap;
  }

  function selectField(id, labelText, options) {
    var wrap = el("div", { className: "field" });
    wrap.appendChild(el("label", { for: id, text: labelText }));
    var sel = el("select", { id: id, name: id });
    options.forEach(function (o) {
      sel.appendChild(el("option", { value: o, text: o }));
    });
    wrap.appendChild(sel);
    return wrap;
  }

  function fillSiteForm(site) {
    $("site-name").value = site.name || "";
    $("site-summary").value = site.summary || "";
    $("site-test").checked = !!site.isTestSample;
    $("site-unverified").checked = !!site.unverified;
    $("site-form-mode").textContent = "正在编辑：" + site.name;
  }

  function resetSiteForm() {
    var form = $("site-form");
    if (form) form.reset();
    var mode = $("site-form-mode");
    if (mode) mode.textContent = "新建旧站卡";
    state.selectedId = null;
    state.editBase = null;
    state.evidenceEdit = null;
  }

  function wireSiteForm() {
    var form = $("site-form");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (evidenceFormDirty()) {
        toast("先保存或取消当前证据，再保存卡片");
        return;
      }
      var name = $("site-name").value.trim();
      var summary = $("site-summary").value.trim();
      var isTest = $("site-test").checked;
      var unverified = $("site-unverified").checked;
      if (!name) {
        toast("旧站名称必填");
        return;
      }
      var now = new Date().toISOString();
      if (state.editBase && state.editBase.id === state.selectedId) {
        var pending = clone(state.editBase);
        pending.name = name;
        pending.summary = summary;
        pending.isTestSample = isTest;
        pending.unverified = unverified;
        pending.updatedAt = now;
        var updated = commitMutation({
          type: "update",
          siteId: pending.id,
          baselineFp: NOTES.fingerprint(state.editBase),
          patch: {
            name: name,
            summary: summary,
            isTestSample: isTest,
            unverified: unverified,
            updatedAt: now
          },
          pending: pending
        });
        if (!updated.ok) return;
        state.editBase = clone(updated.saved);
        fillSiteForm(updated.saved);
        renderSiteList();
        renderEvidenceTable();
        toast("已更新并保存到本机");
        return;
      }
      var site = {
        id: uid("site"),
        name: name,
        summary: summary,
        isTestSample: isTest,
        unverified: unverified,
        evidence: [],
        createdAt: now,
        updatedAt: now
      };
      var created = commitMutation({ type: "create", site: site, pending: site });
      if (!created.ok) return;
      state.selectedId = created.saved.id;
      state.editBase = clone(created.saved);
      fillSiteForm(created.saved);
      renderSiteList();
      renderEvidenceTable();
      toast("已创建并保存到本机（刷新后仍在）");
    });

    $("site-reset").addEventListener("click", function () {
      if (evidenceFormDirty()) {
        toast("先保存或取消当前证据，再清空卡片表单");
        return;
      }
      state.conflict = null;
      renderConflict();
      resetSiteForm();
      renderSiteList();
      renderEvidenceTable();
    });
  }

  function slug(name) {
    return String(name)
      .replace(/\s+/g, "-")
      .replace(/[^\w\u4e00-\u9fff-]+/g, "")
      .slice(0, 40) || "export";
  }

  function siteToExport(site) {
    return {
      schemaVersion: seed.schemaVersion,
      exportedAt: new Date().toISOString(),
      timezoneNote: seed.timezoneNote,
      kind: "custom-site",
      site: {
        id: site.id,
        name: site.name,
        summary: site.summary || "",
        isTestSample: !!site.isTestSample,
        unverified: !!site.unverified,
        createdAt: site.createdAt || null,
        updatedAt: site.updatedAt || null
      },
      evidence: (site.evidence || []).map(function (ev) {
        return {
          id: ev.id,
          title: ev.title,
          claim: ev.claim,
          status: ev.status,
          source: ev.source || null,
          originalUrl: ev.originalUrl || null,
          archiveUrl: ev.archiveUrl || null,
          dateType: ev.dateType,
          eventDate: ev.eventDate || null,
          snapshotTime: ev.snapshotTime || null,
          queryTime: ev.queryTime || null
        };
      })
    };
  }

  function siteToMarkdown(site) {
    var lines = [];
    lines.push("# " + site.name);
    lines.push("");
    if (site.isTestSample) lines.push("> **测试样例** — 非真实核验数据。");
    if (site.unverified) lines.push("> **未核验** — 仅作结构演示。");
    lines.push("");
    lines.push(site.summary || "（无摘要）");
    lines.push("");
    lines.push("- schemaVersion: `" + seed.schemaVersion + "`");
    lines.push("- exportedAt: `" + new Date().toISOString() + "`");
    lines.push("");
    lines.push("## 证据");
    lines.push("");
    if (!site.evidence || !site.evidence.length) {
      lines.push("（尚无证据）");
    } else {
      site.evidence.forEach(function (ev, i) {
        lines.push("### " + (i + 1) + ". " + ev.title);
        lines.push("");
        lines.push("- **结论**：" + ev.claim);
        lines.push("- **核验结果**：" + ev.status);
        lines.push("- **原始 URL**：" + (ev.originalUrl || "（无）"));
        lines.push("- **存档 URL**：" + (ev.archiveUrl || "（无）"));
        lines.push("- **来源**：" + (ev.source || "（无）"));
        lines.push("- **日期类型**：" + ev.dateType);
        lines.push("- **事件日期**：" + (ev.eventDate || "（无）"));
        lines.push("- **存档捕获时间**：" + (ev.snapshotTime || "（无）"));
        lines.push("- **最后核验时间**：" + (ev.queryTime || "（无）"));
        lines.push("");
      });
    }
    return lines.join("\n");
  }

  function downloadText(text, filename, mime) {
    var blob = new Blob([text], { type: mime + ";charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1000);
    toast("已导出 " + filename);
  }

  /* preview helpers for built-in export sample of seed (optional button) */
  function wireSeedExport() {
    var mdBtn = $("export-seed-md");
    var jsonBtn = $("export-seed-json");
    if (mdBtn) {
      mdBtn.addEventListener("click", function () {
        downloadText(seedToMarkdown(), "flontdoor-seed.md", "text/markdown");
      });
    }
    if (jsonBtn) {
      jsonBtn.addEventListener("click", function () {
        downloadText(
          JSON.stringify(
            {
              schemaVersion: seed.schemaVersion,
              exportedAt: new Date().toISOString(),
              timezoneNote: seed.timezoneNote,
              kind: "built-in-seed",
              site: seed.site,
              timeline: seed.timeline,
              works: seed.works,
              officialClose: seed.officialClose
            },
            null,
            2
          ),
          "flontdoor-seed.json",
          "application/json"
        );
      });
    }
  }

  function seedToMarkdown() {
    var lines = [];
    lines.push("# FlontDoor — 旧站家谱种子");
    lines.push("");
    lines.push("> " + "我们记录的是一条证据链，不是宣布找回了整个曲库。");
    lines.push("");
    lines.push(seed.officialClose);
    lines.push("");
    lines.push("## 站史");
    lines.push("");
    seed.timeline.forEach(function (n) {
      lines.push("### " + n.dateDisplay + " · " + n.title);
      lines.push("");
      lines.push("- **主张**：" + n.claim);
      lines.push("- **状态**：" + n.status);
      if (n.dateLine) lines.push("- **日期**：" + n.dateLine);
      lines.push("- **当年**：" + n.whatHappenedThen);
      lines.push("- **现在**：" + n.whatVerifiableNow);
      if (n.canProve) lines.push("- **能证明**：" + n.canProve);
      (n.cannotProve || []).forEach(function (item) {
        lines.push("- **不能证明**：" + item);
      });
      (n.sources || []).forEach(function (s) {
        var srcLine = "- **来源**：[" + (s.role ? s.role + "：" : "") + s.label + "](" + s.url + ")";
        if (s.note) srcLine += " — " + s.note;
        lines.push(srcLine);
      });
      lines.push("");
    });
    lines.push("## 曲目卡");
    lines.push("");
    seed.works.forEach(function (w) {
      lines.push("### " + w.number + "《" + w.title + "》");
      lines.push("");
      lines.push("- **状态**：" + w.status);
      lines.push("- **作者**：" + w.author + " / " + w.account);
      if (w.file) {
        lines.push(
          "- **文件**：" +
            w.file.bytes +
            " 字节, " +
            w.file.format +
            ", " +
            w.file.tracks +
            " 轨"
        );
        lines.push("- **SHA-256**：`" + w.file.sha256 + "`");
      } else {
        lines.push("- **文件**：未取得");
      }
      lines.push("");
    });
    return lines.join("\n");
  }


  /* ---------- JSON import (V0.2) ---------- */

  function clearImportUi(msg) {
    state.importPlan = null;
    var preview = $("import-preview");
    var actions = $("import-actions");
    var status = $("import-status");
    var file = $("import-file");
    if (preview) {
      preview.hidden = true;
      preview.textContent = "";
    }
    if (actions) actions.hidden = true;
    if (status) status.textContent = msg || "尚未选择文件。";
    if (file) file.value = "";
  }

  function appendImportDiff(preview, local, incoming) {
    var lines = NOTES.diffSites(local, incoming);
    preview.appendChild(el("p", { text: "差异（不判为相同）：" }));
    if (!lines.length) {
      preview.appendChild(
        el("p", {
          className: "hint",
          text: "同 ID 的内容并不相同。没有逐项列出的字段差，仍然不能当成相同。"
        })
      );
      return;
    }
    var ul = el("ul", { className: "import-diff" });
    lines.forEach(function (line) {
      ul.appendChild(el("li", { text: line.text }));
    });
    preview.appendChild(ul);
  }

  function appendProblems(preview, problems) {
    if (!problems || !problems.length) return;
    preview.appendChild(el("p", { className: "hint", text: "导入时的警告（未阻止）：" }));
    var ul = el("ul", { className: "import-problems" });
    problems.forEach(function (msg) {
      ul.appendChild(el("li", { text: msg }));
    });
    preview.appendChild(ul);
  }

  function backupItemLine(item) {
    var name = item.incoming ? item.incoming.name : "";
    var id = item.incoming ? item.incoming.id : "";
    if (item.action === "add") return "新增：「" + name + "」· " + id;
    if (item.action === "same") return "相同：「" + name + "」· " + id;
    return "冲突：「" + name + "」· " + id + " — 默认保留当前记录";
  }

  function renderBackupPreview(plan, preview, status) {
    var addN = 0;
    var sameN = 0;
    var conflictN = 0;
    (plan.items || []).forEach(function (item) {
      if (item.action === "same") sameN += 1;
      else if (item.action === "add") addN += 1;
      else if (item.action === "conflict") {
        conflictN += 1;
        if (item.saveAsCopy) addN += 1;
      }
    });
    preview.appendChild(
      el("p", {
        text:
          "预览：将新增 " +
          addN +
          " 张，相同 " +
          sameN +
          " 张，冲突 " +
          conflictN +
          " 张。默认保留当前记录。取消不写入。"
      })
    );
    preview.appendChild(
      el("p", {
        className: "hint",
        text:
          "整库备份 · kind " +
          NOTES.BACKUP_KIND +
          " · schema " +
          plan.schemaVersion +
          " · 不含内置案例。冲突不会覆盖本机卡；勾选「另存为副本」才会多写入一张新卡。"
      })
    );
    (plan.items || []).forEach(function (item, index) {
      preview.appendChild(el("p", { text: backupItemLine(item) }));
      if (item.action === "conflict") appendImportDiff(preview, item.local, item.incoming);
      if (item.action !== "conflict") return;
      var label = el("label", { className: "import-copy-label" });
      var cb = el("input", { type: "checkbox", id: "backup-copy-" + index });
      cb.checked = !!item.saveAsCopy;
      cb.addEventListener("change", function () {
        item.saveAsCopy = !!cb.checked;
        renderImportPreview();
      });
      label.appendChild(cb);
      label.appendChild(document.createTextNode(" 另存为副本（分配新 ID；不覆盖本机原卡）"));
      preview.appendChild(label);
    });
    appendProblems(preview, plan.problems);
    status.textContent =
      plan.notice || "已解析整库备份。请核对预览后点「确认导入所选」；点「取消」则不写入。";
  }

  function renderImportPreview() {
    var plan = state.importPlan;
    var preview = $("import-preview");
    var actions = $("import-actions");
    var status = $("import-status");
    if (!plan || !preview || !actions || !status) return;

    preview.hidden = false;
    actions.hidden = false;
    preview.textContent = "";

    if (plan.mode === "backup") {
      renderBackupPreview(plan, preview, status);
      return;
    }

    var addN = 0;
    var skipN = 0;
    if (plan.action === "add") addN = 1;
    else if (plan.action === "skip") skipN = 1;
    else if (plan.saveAsCopy) addN = 1;
    else skipN = 1;

    var summary = el("div", { className: "import-summary" });
    summary.appendChild(
      el("p", {
        text:
          "预览：将新增 " +
          addN +
          " 张，跳过 " +
          skipN +
          " 张。" +
          (plan.action === "conflict" ? " 发现 ID 冲突。" : "")
      })
    );
    summary.appendChild(
      el("p", {
        className: "hint",
        text:
          "站点：「" +
          plan.incoming.name +
          "」· ID：" +
          plan.incoming.id +
          " · 证据 " +
          plan.incoming.evidence.length +
          " 条 · schema " +
          plan.schemaVersion
      })
    );
    preview.appendChild(summary);

    var actionLabel =
      plan.action === "add"
        ? "动作：新增"
        : plan.action === "skip"
          ? "动作：跳过（同 ID 且内容相同）"
          : "动作：冲突（同 ID 内容不同）— 默认保留本机版";
    preview.appendChild(el("p", { text: actionLabel }));

    if (plan.action === "conflict") {
      appendImportDiff(preview, plan.local, plan.incoming);
      var conflictBox = el("div", { className: "import-conflict" });
      conflictBox.appendChild(
        el("p", {
          text:
            "冲突 ID：" +
            plan.incoming.id +
            "。本机「" +
            (plan.local.name || "") +
            "」vs 导入「" +
            plan.incoming.name +
            "」。同名不等于同 ID，不会自动合并。"
        })
      );
      var label = el("label", { className: "import-copy-label" });
      var cb = el("input", { type: "checkbox", id: "import-save-copy" });
      cb.checked = !!plan.saveAsCopy;
      cb.addEventListener("change", function () {
        plan.saveAsCopy = !!cb.checked;
        renderImportPreview();
      });
      label.appendChild(cb);
      label.appendChild(document.createTextNode(" 另存为副本（分配新 ID；不覆盖本机原卡）"));
      conflictBox.appendChild(label);
      preview.appendChild(conflictBox);
    }

    appendProblems(preview, plan.problems);

    status.textContent =
      plan.notice || "已解析。请核对预览后点「确认导入所选」；点「取消」则不写入。";
  }

  function reportKeepPreview(msg) {
    var status = $("import-status");
    var preview = $("import-preview");
    var actions = $("import-actions");
    if (status) status.textContent = msg;
    if (preview) preview.hidden = false;
    if (actions) actions.hidden = false;
    toast(msg);
  }

  function applyImportPlan() {
    var plan = state.importPlan;
    if (!plan) {
      toast("没有待确认的导入");
      return;
    }

    var archive = readStorage();
    state.storage = archive;
    if (!archive.ok) {
      renderStorageNotes();
      reportKeepPreview("无法读取本机记录，原有记录未更改");
      return;
    }

    var freshRaw = archive.raw == null ? "" : String(archive.raw);
    var baseline = plan.baselineRaw == null ? "" : String(plan.baselineRaw);
    if (freshRaw !== baseline) {
      var rebuilt;
      try {
        rebuilt = NOTES.rebasePlan(plan, archive.sites);
      } catch (err) {
        reportKeepPreview("无法根据最新本机记录重算预览，原有记录未更改");
        return;
      }
      rebuilt.baselineRaw = freshRaw;
      rebuilt.notice =
        "本机记录已变化，请重新核对预览后再确认。新出现的冲突不会沿用之前勾选的「另存为副本」。";
      state.importPlan = rebuilt;
      renderImportPreview();
      toast("本机记录已变化，请再次确认");
      return;
    }

    var applied = NOTES.applyPlan(archive.sites, plan);
    if (!applied.ok) {
      reportKeepPreview(applied.message || "保存失败，原有记录未更改");
      return;
    }
    if (applied.noop) {
      var noopMsg =
        applied.reason === "skip"
          ? "已跳过（内容相同），本机未改动"
          : plan.mode === "backup"
            ? "没有新增。相同的已跳过，冲突默认保留当前记录，未写入。"
            : "已保留本机版，未覆盖、未写入导入内容";
      toast(noopMsg);
      clearImportUi(
        applied.reason === "skip"
          ? "已跳过重复导入。可再选其他文件。"
          : plan.mode === "backup"
            ? "没有写入。相同的已跳过，冲突已按默认保留当前记录。"
            : "冲突已按默认处理：保留本机。可再选其他文件。"
      );
      return;
    }

    var wrote = persistSites(applied.sites);
    if (!wrote.ok) {
      reportKeepPreview(wrote.message || "保存失败，原有记录未更改");
      return;
    }
    adoptSites(wrote.sites);
    var saved = applied.saved;
    if (saved && saved.id) {
      state.selectedId = saved.id;
      state.editBase = clone(saved);
      fillSiteForm(saved);
    }
    renderSiteList();
    renderEvidenceTable();
    var done =
      applied.added && applied.added.length > 1
        ? "导入完成：写入 " + applied.added.length + " 张"
        : "导入完成：「" + (saved && saved.name ? saved.name : "所选笔记") + "」";
    toast(done);
    clearImportUi("导入完成。可继续编辑或再导入。");
  }

  function wireImport() {
    var fileInput = $("import-file");
    var confirmBtn = $("import-confirm");
    var cancelBtn = $("import-cancel");
    if (!fileInput) return;

    fileInput.addEventListener("change", function () {
      var file = fileInput.files && fileInput.files[0];
      var status = $("import-status");
      if (!file) {
        clearImportUi("尚未选择文件。");
        return;
      }
      if (status) status.textContent = "正在读取 " + file.name + " …";
      var reader = new FileReader();
      reader.onerror = function () {
        state.importPlan = null;
        if (status) status.textContent = "读取失败：无法读取该文件。";
        toast("读取失败");
        var preview = $("import-preview");
        var actions = $("import-actions");
        if (preview) {
          preview.hidden = true;
          preview.textContent = "";
        }
        if (actions) actions.hidden = true;
      };
      reader.onload = function () {
        try {
          var rawText = String(reader.result || "");
          var data;
          try {
            data = JSON.parse(rawText);
          } catch (pe) {
            throw new Error(
              "JSON 解析失败：" + (pe && pe.message ? pe.message : pe)
            );
          }
          var archive = readStorage();
          state.storage = archive;
          if (!archive.ok) {
            renderStorageNotes();
            state.importPlan = null;
            var readMsg = "无法读取本机记录，原有记录未更改";
            if (status) status.textContent = readMsg;
            toast(readMsg);
            var badPreview = $("import-preview");
            var badActions = $("import-actions");
            if (badPreview) {
              badPreview.hidden = false;
              badPreview.textContent = "";
              badPreview.appendChild(el("p", { className: "import-error", text: NOTES.blockedNote(archive) }));
              if (archive.raw != null && archive.raw !== "") {
                badPreview.appendChild(
                  el("button", {
                    type: "button",
                    id: "import-export-raw",
                    text: "导出原文用于恢复",
                    onClick: function () {
                      downloadText(String(archive.raw), "jiapu-notes-raw-recovery.txt", "text/plain");
                    }
                  })
                );
              }
            }
            if (badActions) badActions.hidden = true;
            return;
          }
          state.importPlan = NOTES.buildPlan(data, archive.sites);
          state.importPlan.baselineRaw = archive.raw == null ? "" : String(archive.raw);
          renderImportPreview();
        } catch (err) {
          state.importPlan = null;
          var msg = err && err.message ? err.message : String(err);
          if (status) status.textContent = "校验失败：" + msg;
          toast("导入校验失败");
          var preview = $("import-preview");
          var actions = $("import-actions");
          if (preview) {
            preview.hidden = false;
            preview.textContent = "";
            preview.appendChild(
              el("p", { className: "import-error", text: "校验失败：" + msg })
            );
          }
          if (actions) actions.hidden = true;
        }
      };
      reader.readAsText(file);
    });

    if (confirmBtn) {
      confirmBtn.addEventListener("click", function () {
        applyImportPlan();
      });
    }
    if (cancelBtn) {
      cancelBtn.addEventListener("click", function () {
        clearImportUi("已取消，未写入本机。可重新选择文件。");
        toast("已取消导入");
      });
    }
  }


  function init() {
    state.storage = readStorage();
    state.customSites = state.storage.ok ? state.storage.sites : [];
    $("schema-version").textContent = seed.schemaVersion;
    renderClose();
    renderLegend();
    renderTimeline();
    revealHash();
    window.addEventListener("hashchange", revealHash);
    renderWorks();
    renderUnanswered();
    wireSiteForm();
    wireSeedExport();
    wireImport();
    var backupBtn = $("backup-notes");
    if (backupBtn) backupBtn.addEventListener("click", backupAll);
    var protection = $("protection-note");
    if (protection) protection.textContent = NOTES.PROTECTION_NOTE;
    renderStorageNotes();
    renderConflict();
    renderSiteList();
    renderEvidenceTable();
    window.addEventListener("storage", function (event) {
      if (!event || event.key !== STORAGE_KEY) return;
      externalRefresh();
    });
    window.addEventListener("focus", function () {
      externalRefresh();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
