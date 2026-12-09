/**
 * 跨站证据索引。只读本页数据和 localStorage，不发网络请求。
 * 不按固定站名名单过滤；本机新建或导入的卡会进同一份列表。
 * schemaVersion 不在这里修改。可读性是状态枚举的显示说明。
 */
(function () {
  "use strict";

  var STORAGE_KEY = "jiu-zhan-jiapu-v0.1-custom-sites";
  var seed = window.JIAPU_SEED;
  var selectedId = "";
  var records = [];
  var CASE_LINKS = {
    "case-yoa-lineage": "site-yoa-lineage-20261208:ev-lineage-3868-catalog",
    "case-musewiki-migration": "site-musewiki-20261208:ev-musewiki-url-2021-12-05"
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

  function isHttp(url) {
    if (!url || typeof url !== "string") return false;
    try {
      var u = new URL(url.trim());
      return u.protocol === "http:" || u.protocol === "https:";
    } catch (e) {
      return false;
    }
  }

  function accessNote(status) {
    if (status === "已验证文件") return "已验证文件。本体已核对规格或哈希；本页不托管文件。";
    if (status === "仅有目录/跳转") return "只存目录或跳转。没有文件本体，不能升格。";
    if (status === "查询受阻") return "访问受阻。公开查询被拒绝或受限，不能写成确定没有。";
    if (status === "尚未证实") return "未核实。现有材料还不能支撑这条主张。";
    if (status === "当年公告") return "正文可读。读到的是公告或公开页原文，不等于文件仍可下载，也不等于做过音频比对。";
    if (status === "使用迹象") return "正文可读。讨论正文可核对，不是复验成功。";
    if (status === "留言互教") {
      return "留言正文已读。这是使用者互相说明用法，不是文件核验，也不是曲库迁移。教程和样例文件头另计，不升格成已验证文件。";
    }
    return "未核实。这条状态不在页面枚举里，按原文显示，不升格。";
  }

  function loadCustomSites() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function graphEdges() {
    return (window.JIAPU_GRAPH && window.JIAPU_GRAPH.edges) || [];
  }

  function graphEdge(id) {
    var edges = graphEdges();
    var i;
    for (i = 0; i < edges.length; i++) if (edges[i].id === id) return edges[i];
    return null;
  }

  function extractNumbers(text) {
    var out = [];
    var re = /(?:No\.|№|编号)\s*0*([0-9]{1,6})/gi;
    var m;
    var s = String(text || "");
    while ((m = re.exec(s))) {
      var n = String(parseInt(m[1], 10));
      if (out.indexOf(n) === -1) out.push(n);
    }
    return out;
  }

  function pushUnique(list, value) {
    if (!value) return;
    var text = String(value).trim();
    if (!text || list.indexOf(text) !== -1) return;
    list.push(text);
  }

  function sourceList(items) {
    var out = [];
    (items || []).forEach(function (src) {
      if (!src) return;
      var url = src.url || src;
      var label = src.label || src.title || url || "来源";
      var note = src.note || "";
      if (typeof url !== "string" || !isHttp(url)) {
        if (label) out.push({ label: label, url: "", note: note });
        return;
      }
      out.push({ label: label, url: url.trim(), note: note });
    });
    return out;
  }

  function makeRecord(fields) {
    var numbers = [];
    if (fields.number && /^\d+$/.test(String(fields.number).trim())) {
      pushUnique(numbers, String(parseInt(fields.number, 10)));
    }
    extractNumbers(
      [fields.numberLabel, fields.title, fields.claim, fields.workTitle].join("\n")
    ).forEach(function (n) {
      pushUnique(numbers, n);
    });
    var number = numbers[0] || "";
    var rec = {
      id: fields.id,
      kind: fields.kind || "evidence",
      siteName: fields.siteName || "",
      siteId: fields.siteId || "",
      author: fields.author || "",
      account: fields.account || "",
      workTitle: fields.workTitle || "",
      number: number,
      numbers: numbers,
      numberLabel: fields.numberLabel || (number ? "No." + number : ""),
      title: fields.title || "",
      claim: fields.claim || "",
      status: fields.status || "尚未证实",
      sources: fields.sources || [],
      relationType: fields.relationType || "",
      relationLabel: fields.relationLabel || "",
      relationEdgeId: fields.relationEdgeId || "",
      from: fields.from || "",
      to: fields.to || "",
      date: fields.date || "",
      eventDate: fields.eventDate || "",
      captureTime: fields.captureTime || "",
      verifiedAt: fields.verifiedAt || "",
      captureNote: fields.captureNote || "",
      lookupNote: fields.lookupNote || "",
      basis: fields.basis || "",
      boundary: fields.boundary || "",
      summary: fields.summary || "",
      originNote: fields.originNote || "",
      verifiable: fields.verifiable || "",
      anchor: fields.anchor || ""
    };
    rec.hay = fold(
      [
        rec.siteName,
        rec.summary,
        rec.author,
        rec.account,
        rec.workTitle,
        rec.numberLabel,
        rec.number,
        rec.title,
        rec.claim,
        rec.status,
        rec.relationType,
        rec.relationLabel,
        rec.from,
        rec.to,
        rec.basis,
        rec.boundary,
        rec.date,
        rec.eventDate,
        rec.captureTime,
        rec.verifiedAt,
        rec.captureNote,
        rec.lookupNote,
        fields.searchText || ""
      ]
        .concat(
          rec.sources.map(function (s) {
            return s.label + " " + s.url;
          })
        )
        .join("\n")
    );
    return rec;
  }

  // 只用于比较。展示用的标题仍是原文，包括全角数字和书名号。
  function stripWrappedMarks(value) {
    var pairs = ["《》", "「」", "『』"];
    var guard = 0;
    while (guard < 4) {
      var hit = false;
      var i;
      for (i = 0; i < pairs.length; i++) {
        var open = pairs[i].charAt(0);
        var close = pairs[i].charAt(1);
        if (
          value.length >= 2 &&
          value.charAt(0) === open &&
          value.charAt(value.length - 1) === close
        ) {
          value = value.slice(1, -1).trim();
          hit = true;
          break;
        }
      }
      if (!hit) break;
      guard += 1;
    }
    return value;
  }

  function fold(text) {
    var value = String(text || "").trim();
    try {
      if (typeof value.normalize === "function") value = value.normalize("NFKC");
    } catch (e) {}
    value = stripWrappedMarks(value);
    return value.toLowerCase();
  }

  function filenamesIn(text) {
    var found = [];
    var re = /[A-Za-z0-9_][A-Za-z0-9_.-]*\.mid/gi;
    var match;
    var source = String(text || "");
    while ((match = re.exec(source))) {
      if (found.indexOf(match[0]) === -1) found.push(match[0]);
    }
    return found;
  }

  function addWorks(out) {
    if (!seed || !seed.works) return;
    seed.works.forEach(function (work) {
      var primary = null;
      (work.evidence || []).forEach(function (ev) {
        if (!primary && ev && isHttp(ev.source)) primary = ev;
      });
      var notes = []
        .concat(work.notes || [])
        .concat(work.dates && work.dates.queryNote ? [work.dates.queryNote] : []);
      var searchText = [];
      var aliases = [];
      (work.evidence || []).forEach(function (ev) {
        if (!ev) return;
        searchText.push(ev.title || "", ev.claim || "", ev.source || "", ev.originalUrl || "", ev.archiveUrl || "");
        filenamesIn([ev.title, ev.claim, ev.source].join(" ")).forEach(function (name) {
          if (aliases.indexOf(name) === -1) aliases.push(name);
        });
      });
      var aliasText = aliases.join(" ");
      out.push(
        makeRecord({
          id: "work:" + work.id,
          kind: "work",
          siteName: seed.site.name,
          siteId: seed.site.id,
          author: work.author,
          account: work.account,
          workTitle: work.title,
          number: String(work.number || "").replace(/^No\./i, ""),
          numberLabel: work.number,
          title: work.number + " " + work.title,
          claim: work.number + "《" + work.title + "》：" + (work.role || ""),
          status: work.status,
          sources: primary ? [{ label: primary.title, url: primary.source }] : [],
          date: workDate(work),
          boundary: notes.join(" "),
          summary: seed.site.summary,
          searchText: searchText.join("\n")
        })
      );
      (work.evidence || []).forEach(function (ev, idx) {
        if (!ev || ev === primary) return;
        var httpSource = isHttp(ev.source);
        var blockedLookup = ev.status === "查询受阻" && !httpSource;
        out.push(
          makeRecord({
            id: "workev:" + work.id + ":" + idx,
            kind: "evidence",
            siteName: seed.site.name,
            siteId: seed.site.id,
            author: work.author,
            account: work.account,
            workTitle: work.title,
            number: String(work.number || "").replace(/^No\./i, ""),
            numberLabel: work.number,
            title: ev.title,
            claim: ev.claim,
            status: ev.status,
            sources: httpSource ? [{ label: ev.title, url: ev.source }] : [],
            date: "",
            eventDate: ev.eventDate || "",
            captureTime: blockedLookup ? "" : ev.snapshotTime || "",
            verifiedAt: ev.queryTime || "",
            captureNote: !blockedLookup && ev.displayNote ? ev.displayNote : "",
            lookupNote: blockedLookup
              ? ev.displayNote || "索引查阅受阻，不是存档捕获。没有可点击链接。"
              : "",
            boundary: "这条不改变 " + work.number + " 的证据等级（仍是" + work.status + "）。MIDI 本体仍未取得。",
            summary: seed.site.summary,
            searchText: aliasText
          })
        );
      });
    });
  }

  function workDate(work) {
    var d = work.dates || {};
    if (d.snapshotShanghai) return d.snapshotShanghai;
    return [d.workPageSnapshot, d.getfileSnapshot].filter(Boolean).join("；");
  }

  function addSite(out, site, entries, opts) {
    opts = opts || {};
    var map = {};
    (entries || []).forEach(function (entry) {
      if (entry && entry.evidenceId) map[entry.evidenceId] = entry;
    });
    var evidence = site.evidence || [];
    if (!evidence.length) {
      out.push(
        makeRecord({
          id: "site:" + (site.id || site.name),
          kind: "site",
          siteName: site.name,
          siteId: site.id,
          title: site.name,
          claim: site.summary || "这张卡还没有证据条目。",
          status: "尚未证实",
          summary: site.summary,
          boundary: "没有证据条目，不能写成已核验。"
        })
      );
      return;
    }
    var seenRecordIds = {};
    evidence.forEach(function (ev, idx) {
      if (!ev) return;
      var entry = map[ev.id] || {};
      var edge = graphEdge(entry.relationEdgeId);
      var linkItems = [];
      if (isHttp(ev.originalUrl)) linkItems.push({ label: "原始 URL " + ev.originalUrl, url: ev.originalUrl });
      if (isHttp(ev.archiveUrl)) linkItems.push({ label: "存档 URL " + ev.archiveUrl, url: ev.archiveUrl });
      if (isHttp(ev.source)) linkItems.push({ label: "来源 " + ev.source, url: ev.source });
      var sources = sourceList(linkItems.concat(entry.extraSources || []));
      if (edge && edge.sources) {
        sourceList(edge.sources).forEach(function (src) {
          var known = false;
          sources.forEach(function (have) {
            if (have.url && src.url && have.url === src.url) known = true;
          });
          if (!known) sources.push(src);
        });
      }
      var baseId = (opts.idPrefix || "") + (site.id || "site") + ":" + (ev.id || idx);
      var recordId = seenRecordIds[baseId] ? baseId + "#" + idx : baseId;
      seenRecordIds[baseId] = true;
      out.push(
        makeRecord({
          id: recordId,
          kind: "evidence",
          originNote: opts.originNote || "",
          siteName: site.name,
          siteId: site.id,
          author: entry.author || "",
          account: entry.account || "",
          workTitle: entry.workTitle || "",
          number: entry.number || "",
          title: ev.title,
          claim: ev.claim,
          status: ev.status,
          sources: sources,
          relationType: edge ? edge.relationType : "",
          relationLabel: edge ? edge.label : "",
          relationEdgeId: edge ? edge.id : "",
          from: edge ? edge.from : "",
          to: edge ? edge.to : "",
          date: (edge && edge.date) || "",
          eventDate: edge && edge.date ? "" : ev.eventDate || "",
          captureTime: ev.snapshotTime || "",
          verifiedAt: ev.queryTime || "",
          basis: edge ? edge.line : "",
          boundary: (edge && edge.cannot) || entry.boundary || "",
          summary: site.summary
        })
      );
    });
  }

  function addUnlinkedEdges(out, linked) {
    graphEdges().forEach(function (edge) {
      if (linked[edge.id]) return;
      out.push(
        makeRecord({
          id: "edge:" + edge.id,
          kind: "relation",
          siteName: edge.siteName || "",
          author: edge.author || "",
          account: edge.account || "",
          workTitle: edge.workTitle || "",
          number: edge.number || "",
          title: edge.label,
          claim: edge.line,
          status: edge.status || "当年公告",
          sources: sourceList(edge.sources),
          relationType: edge.relationType || edge.label,
          relationLabel: edge.label,
          relationEdgeId: edge.id,
          from: edge.from,
          to: edge.to,
          date: edge.date,
          basis: edge.line,
          boundary: edge.cannot,
          summary: ""
        })
      );
    });
  }

  function evidenceSignature(list) {
    return (list || [])
      .map(function (ev) {
        if (!ev) return "";
        return [
          ev.id || "",
          ev.title || "",
          ev.claim || "",
          ev.status || "",
          ev.source || "",
          ev.originalUrl || "",
          ev.archiveUrl || ""
        ].join("\u0001");
      })
      .join("\u0002");
  }

  function addCommentHelp(out) {
    var node = null;
    ((seed && seed.timeline) || []).forEach(function (item) {
      if (item && item.id === "tl-2006-07-19") node = item;
    });
    if (!node) return;
    var sources = (node.sources || []).map(function (s) {
      var label = s.label || s.url || "来源";
      if (s.role) label = s.role + "：" + label;
      return { label: label, url: s.url || "", note: s.note || "" };
    });
    out.push(
      makeRecord({
        id: "timeline:" + node.id,
        kind: "evidence",
        siteName: seed.site.name,
        siteId: seed.site.id,
        author: "muracchi；葉月まっつん",
        title: node.title,
        claim: node.claim,
        status: node.status,
        sources: sources,
        date: node.dateLine || node.dateDisplay || "",
        boundary: (node.cannotProve || []).join("\n"),
        verifiable: node.whatVerifiableNow || "",
        summary: node.claim,
        anchor: "#" + node.id,
        searchText: [
          node.whatHappenedThen,
          node.whatVerifiableNow,
          node.canProve,
          node.dateLine,
          "社群互助",
          "MIDIFlick",
          "虎の巻",
          "muracchi"
        ].join("\n")
      })
    );
  }

  function collect() {
    var out = [];
    var linked = {};
    addWorks(out);
    addCommentHelp(out);
    var custom = loadCustomSites();
    var used = {};
    (window.JIAPU_EXAMPLES || []).forEach(function (example) {
      var payload = example.payload || {};
      var site = payload.site || {};
      var stored = null;
      custom.forEach(function (item) {
        if (item && site.id && item.id === site.id) stored = item;
      });
      var builtin = {
        id: site.id,
        name: site.name,
        summary: site.summary,
        evidence: payload.evidence || []
      };
      if (stored && stored.id) {
        used[stored.id] = true;
        var rewritten = evidenceSignature(stored.evidence) !== evidenceSignature(builtin.evidence);
        if (rewritten) {
          addSite(out, builtin, example.entries || [], {
            originNote: "内置示例。主张和证据边属于这份内置记录，不是本机改写。"
          });
          addSite(out, stored, [], {
            idPrefix: "local:",
            originNote: "本机同 ID 卡。主张按本机内容显示，不挂内置证据边。"
          });
        } else {
          addSite(out, stored, example.entries || []);
        }
      } else {
        addSite(out, builtin, example.entries || []);
      }
      (example.entries || []).forEach(function (entry) {
        if (entry && entry.relationEdgeId) linked[entry.relationEdgeId] = true;
      });
    });
    custom.forEach(function (site) {
      if (!site || used[site.id]) return;
      addSite(out, site, []);
    });
    addUnlinkedEdges(out, linked);
    return out;
  }

  function queryHit(rec, query) {
    if (!query) return true;
    var q = fold(String(query).trim());
    if (!q) return true;
    if (/^\d+$/.test(q)) {
      var n = String(parseInt(q, 10));
      return (rec.numbers || []).indexOf(n) !== -1;
    }
    return rec.hay.indexOf(q) !== -1;
  }

  function matchRank(rec, query) {
    var q = fold(String(query || "").trim());
    if (!q) return 1;
    var title = fold(rec.title || "");
    var work = fold(rec.workTitle || "");
    if (/^\d+$/.test(q)) {
      var head = fold("No." + String(parseInt(q, 10)));
      if (title.indexOf(head) === 0 && title.indexOf("后续") === -1) return 0;
      return 1;
    }
    if (work && (work === q || work.indexOf(q) === 0)) return 0;
    if (title === q || title.indexOf(q) === 0) return 0;
    if (work && work.indexOf(q) !== -1) return 0;
    if (title.indexOf(q) !== -1 && q.indexOf(".") === -1) return 1;
    return 2;
  }

  function filtered() {
    var query = ($("case-query") && $("case-query").value) || "";
    var status = ($("case-status") && $("case-status").value) || "";
    var relation = ($("case-relation") && $("case-relation").value) || "";
    var hits = [];
    records.forEach(function (rec, index) {
      if (status && rec.status !== status) return;
      if (relation && rec.relationType !== relation) return;
      if (!queryHit(rec, query)) return;
      hits.push({ rec: rec, index: index, rank: matchRank(rec, query) });
    });
    hits.sort(function (a, b) {
      if (a.rank !== b.rank) return a.rank - b.rank;
      return a.index - b.index;
    });
    return hits.map(function (item) {
      return item.rec;
    });
  }

  var GLANCE = {
    "work:work-153": "已知对照。不是这次新找回。",
    "work:work-178": "作品条目：有目录和跳转，未取得 MIDI 本体。",
    "workev:work-178:1": "getfile 302，跳转指向 gztmp/kichi.mid，未取得 MIDI 本体。",
    "workev:work-178:2": "ARC 索引返回 401，未取得 MIDI 本体。",
    "timeline:tl-2006-07-19":
      "2006 年 7 月，muracchi 问了教程，葉月まっつん给了网址。教程存档找到了，样例没播放过。",
    "site-musewiki-20261208:ev-musewiki-url-2021-12-05": "2021 年 12 月 5 日，它换了网址。",
    "site-musewiki-20261208:ev-musewiki-server-2026-05-04":
      "2026 年 5 月 4 日，它换了服务器系统。这是另一件事。",
    "site-musewiki-20261208:ev-musewiki-kato-side":
      "网站还在，不代表里面每页、每首曲子都原样搬过来了。",
    "site-yoa-lineage-20261208:ev-lineage-3868-catalog":
      "旧站上 No.3868《Cloudy Window》是 yoa 投稿的（账号 ewyn），记录日期是 2005 年。原曲文件还没找到。",
    "site-yoa-lineage-20261208:ev-lineage-3902-catalog":
      "旧站上 No.3902《週休５日》是 yoa 投稿的（账号 ewyn），记录日期是 2005 年。原曲文件还没找到。",
    "site-yoa-lineage-20261208:ev-lineage-ewyn-userlist":
      "旧站账号 ewyn 的显示名是 yoa。这只对照名字，原曲文件还没找到。",
    "site-yoa-lineage-20261208:ev-lineage-3868-2023":
      "2023 年专辑《曇雲》里，这首作为只有 CD 版才有的附加曲收录了。还没听音频做对比。",
    "site-yoa-lineage-20261208:ev-lineage-3902-2023":
      "2023 年专辑《曇雲》里，这首作为只有 CD 版才有的附加曲收录了。还没听音频做对比。",
    "site-yoa-lineage-20261208:ev-lineage-3868-2025":
      "2025 年的专辑里，这首进了正式曲目，名字后面多了副标题 ～曇った窓ガラス～。还没听音频做对比。",
    "site-yoa-lineage-20261208:ev-lineage-3902-2025":
      "2025 年的专辑里，这首进了正式曲目，名字后面多了副标题 (20年後）。还没听音频做对比。",
    "edge:why": "原站关掉以后，避难所里大家还在接着聊天讨论。",
    "edge:entrance": "公告里写了避难所的入口地址。",
    "edge:upload": "2006 年 7 月 29 日，管理员说上传作品用的工具差不多装好、测好了。",
    "edge:use-cap":
      "2006 年 12 月的讨论里能看出有人在用这个上传工具，但没人能确认当时真的上传成功了。",
    "edge:use-page": "建站的人说分页本来该变多，结果没有。这只说明有人在用，没确认上传成功。"
  };

  function glanceLine(rec) {
    return GLANCE[rec.id] || "";
  }

  function heading(rec) {
    var parts = [rec.siteName || "（未写站名）"];
    if (rec.numberLabel) parts.push(rec.numberLabel);
    return parts.join(" · ");
  }

  function personLine(rec) {
    var bits = [];
    if (rec.author) bits.push("作者 " + rec.author);
    if (rec.account) bits.push("账号 " + rec.account);
    if (rec.workTitle) bits.push("作品 " + rec.workTitle);
    return bits.join(" · ");
  }

  function renderDetail(rec) {
    var detail = $("case-detail");
    if (!detail) return;
    detail.textContent = "";
    if (!rec) {
      detail.appendChild(el("p", { text: "点一条，看详细记录。" }));
      return;
    }
    detail.appendChild(el("h3", { text: heading(rec), id: "case-detail-title", tabindex: "-1" }));
    if (rec.title && rec.title !== heading(rec)) {
      detail.appendChild(el("p", { className: "case-title", text: rec.title }));
    }
    if (rec.originNote) {
      detail.appendChild(el("p", { className: "case-origin", text: rec.originNote }));
    }
    var who = personLine(rec);
    if (who) detail.appendChild(el("p", { className: "hint", text: who }));
    detail.appendChild(el("p", { text: "主张：" + rec.claim }));
    var statusRow = el("p");
    statusRow.appendChild(document.createTextNode("核验状态："));
    statusRow.appendChild(el("span", { className: "status status-" + String(rec.status).replace(/\//g, ""), text: rec.status }));
    detail.appendChild(statusRow);
    detail.appendChild(el("p", { text: "可读性：" + accessNote(rec.status) }));
    if (rec.eventDate) detail.appendChild(el("p", { text: "事件日期：" + rec.eventDate }));
    if (rec.captureTime) detail.appendChild(el("p", { text: "存档捕获时间：" + rec.captureTime }));
    if (rec.verifiedAt) detail.appendChild(el("p", { text: "最后核验时间：" + rec.verifiedAt }));
    if (rec.captureNote) detail.appendChild(el("p", { className: "capture-note", text: rec.captureNote }));
    if (rec.lookupNote) detail.appendChild(el("p", { className: "capture-note", text: rec.lookupNote }));
    if (rec.date && rec.date !== rec.eventDate && rec.date !== rec.captureTime && rec.date !== rec.verifiedAt) {
      detail.appendChild(el("p", { text: "日期：" + rec.date }));
    }
    if (rec.verifiable) {
      detail.appendChild(el("p", { text: "今天打开到哪一步：" + rec.verifiable }));
    }
    if (rec.from && rec.relationLabel && rec.to) {
      detail.appendChild(
        el("p", {
          className: "graph-route",
          text: rec.from + " → " + rec.relationLabel + " → " + rec.to
        })
      );
    }
    if (rec.basis) detail.appendChild(el("p", { text: "依据：" + rec.basis }));
    if (rec.boundary) {
      detail.appendChild(el("p", { className: "boundary-text", text: "边界：" + rec.boundary }));
    }
    detail.appendChild(el("h4", { text: "来源" }));
    var ul = el("ul", { className: "case-sources" });
    if (!rec.sources.length) {
      ul.appendChild(el("li", { text: "（无公开 URL）" }));
    }
    rec.sources.forEach(function (src) {
      var li = el("li");
      if (isHttp(src.url)) {
        li.appendChild(
          el("a", {
            href: src.url,
            target: "_blank",
            rel: "noopener noreferrer",
            text: src.label || src.url
          })
        );
      } else {
        li.appendChild(
          document.createTextNode((src.label || "来源") + "（无公开 http(s) 链接）")
        );
      }
      if (src.note) li.appendChild(el("p", { className: "source-note", text: src.note }));
      ul.appendChild(li);
    });
    detail.appendChild(ul);
    if (rec.anchor) {
      detail.appendChild(
        el("p", null, [
          el("a", { href: rec.anchor, text: "打开时间线上的这张卡" })
        ])
      );
    }
    if (rec.relationEdgeId && typeof window.JIAPU_SHOW_RELATION === "function") {
      detail.appendChild(
        el("button", {
          type: "button",
          className: "secondary",
          text: "在关系视图中打开",
          onClick: function () {
            window.JIAPU_SHOW_RELATION(rec.relationEdgeId);
          }
        })
      );
    }
  }

  function renderList() {
    var list = $("case-list");
    var count = $("case-count");
    var empty = $("case-empty");
    if (!list || !count || !empty) return;
    var focusId = "";
    if (
      document.activeElement &&
      document.activeElement.classList &&
      document.activeElement.classList.contains("case-open")
    ) {
      focusId = document.activeElement.getAttribute("data-case-id") || "";
    }
    var hits = filtered();
    var query = ($("case-query") && $("case-query").value) || "";
    var prefix = query.trim() ? "「" + query.trim() + "」" : "当前筛选";
    count.textContent = prefix + "显示 " + hits.length + " 条";
    empty.hidden = hits.length !== 0;
    list.textContent = "";
    var still = false;
    hits.forEach(function (rec) {
      if (rec.id === selectedId) still = true;
    });
    if (!still) selectedId = hits.length ? hits[0].id : "";
    hits.forEach(function (rec) {
      var liAttrs = {
        className: "case-hit" + (rec.id === selectedId ? " is-selected" : "")
      };
      Object.keys(CASE_LINKS).forEach(function (hashId) {
        if (CASE_LINKS[hashId] === rec.id) liAttrs.id = hashId;
      });
      var li = el("li", liAttrs);
      li.setAttribute("data-status", rec.status);
      li.setAttribute("data-site", rec.siteName);
      li.setAttribute("data-number", rec.number || "");
      li.setAttribute("data-relation", rec.relationType || "");
      li.appendChild(el("h3", { text: heading(rec) }));
      var glance = glanceLine(rec);
      li.appendChild(
        el("p", {
          className: glance ? "case-claim case-glance" : "case-claim",
          text: glance || rec.claim
        })
      );
      var meta = el("p", { className: "case-meta" });
      meta.appendChild(
        el("span", {
          className: "status status-" + String(rec.status).replace(/\//g, ""),
          text: rec.status
        })
      );
      li.appendChild(meta);
      li.appendChild(
        el("button", {
          type: "button",
          className: "secondary case-open",
          text: rec.id === selectedId ? "正在看" : "看详细证据",
          "aria-pressed": rec.id === selectedId ? "true" : "false",
          "data-case-id": rec.id,
          onClick: function () {
            selectedId = rec.id;
            renderList();
          }
        })
      );
      list.appendChild(li);
    });
    var open = null;
    hits.forEach(function (rec) {
      if (rec.id === selectedId) open = rec;
    });
    renderDetail(open);
    bindCaseArrows();
    if (focusId) {
      var again = list.querySelectorAll(".case-open");
      Array.prototype.forEach.call(again, function (btn) {
        if (btn.getAttribute("data-case-id") === focusId) btn.focus();
      });
    }
  }

  function bindCaseArrows() {
    var buttons = Array.prototype.slice.call(document.querySelectorAll("#case-list .case-open"));
    buttons.forEach(function (btn, index) {
      btn.addEventListener("keydown", function (event) {
        var next = null;
        if (event.key === "ArrowDown" || event.key === "ArrowRight") next = buttons[index + 1];
        if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = buttons[index - 1];
        if (event.key === "Home") next = buttons[0];
        if (event.key === "End") next = buttons[buttons.length - 1];
        if (!next) return;
        event.preventDefault();
        next.focus();
      });
    });
  }

  function optionValues(kind) {
    var preferredStatus = (seed && seed.statusLegend ? seed.statusLegend : []).map(function (item) {
      return item.id;
    });
    var preferredRelation = [];
    var seen = {};
    records.forEach(function (rec) {
      var value = kind === "status" ? rec.status : rec.relationType;
      if (!value || seen[value]) return;
      seen[value] = true;
    });
    if (kind === "status") {
      preferredStatus.forEach(function (item) {
        seen[item] = true;
      });
    }
    var preferred = kind === "status" ? preferredStatus : preferredRelation;
    var values = preferred.filter(function (item) {
      return seen[item];
    });
    Object.keys(seen).forEach(function (item) {
      if (values.indexOf(item) === -1) values.push(item);
    });
    if (kind === "relation") {
      var order = ["另建避难所", "同站换域", "后续发行", "后续运维（非曲库迁移）", "上传器装机", "使用迹象"];
      values.sort(function (a, b) {
        var ia = order.indexOf(a);
        var ib = order.indexOf(b);
        if (ia === -1 && ib === -1) return a.localeCompare(b, "zh");
        if (ia === -1) return 1;
        if (ib === -1) return -1;
        return ia - ib;
      });
    }
    return values;
  }

  function fillSelect(id, kind, placeholder) {
    var select = $(id);
    if (!select) return;
    var current = select.value;
    var values = optionValues(kind);
    select.textContent = "";
    select.appendChild(el("option", { value: "", text: placeholder }));
    values.forEach(function (value) {
      select.appendChild(el("option", { value: value, text: value }));
    });
    select.value = current && values.indexOf(current) !== -1 ? current : "";
  }

  function refresh(keepSelection) {
    records = collect();
    if (!keepSelection) selectedId = "";
    fillSelect("case-status", "status", "全部状态");
    fillSelect("case-relation", "relation", "全部关系");
    renderList();
  }

  function wire() {
    var form = $("case-filter");
    var query = $("case-query");
    var status = $("case-status");
    var relation = $("case-relation");
    var clear = $("case-clear");
    if (form) {
      form.addEventListener("submit", function (event) {
        event.preventDefault();
      });
    }
    if (query) query.addEventListener("input", renderList);
    if (status) status.addEventListener("change", renderList);
    if (relation) relation.addEventListener("change", renderList);
    if (clear) {
      clear.addEventListener("click", function () {
        if (query) query.value = "";
        if (status) status.value = "";
        if (relation) relation.value = "";
        selectedId = "";
        renderList();
        if (query) query.focus();
      });
    }
    document.addEventListener("jiapu-sites-changed", function () {
      refresh(true);
    });
  }

  function hashId() {
    return (location.hash || "").replace(/^#/, "");
  }

  function openLinkedCase() {
    var hash = hashId();
    var id = CASE_LINKS[hash];
    if (!id) return false;
    var found = false;
    records.forEach(function (rec) {
      if (rec.id === id) found = true;
    });
    if (!found) return false;
    var query = $("case-query");
    var status = $("case-status");
    var relation = $("case-relation");
    if (query) query.value = "";
    if (status) status.value = "";
    if (relation) relation.value = "";
    selectedId = id;
    renderList();
    var list = $("case-list");
    var li = document.getElementById(hash);
    if (list && li) {
      var listRect = list.getBoundingClientRect();
      var liRect = li.getBoundingClientRect();
      list.scrollTop += liRect.top - listRect.top;
    }
    var detail = $("case-detail");
    if (detail && typeof detail.scrollIntoView === "function") {
      detail.scrollIntoView({ block: "center" });
    }
    return true;
  }

  function init() {
    if (!$("case-list")) return;
    wire();
    refresh(false);
    openLinkedCase();
    window.addEventListener("hashchange", openLinkedCase);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
