/**
 * 旧站家谱 V0.2 — 渲染与本地建卡 + JSON 导入
 * 安全约定：所有用户输入用 textContent / createTextNode；来源仅接受 http(s)。
 */
(function () {
  "use strict";

  var STORAGE_KEY = "jiu-zhan-jiapu-v0.1-custom-sites";
  var seed = window.JIAPU_SEED;
  var ALLOWED_STATUSES = [
    "已验证文件",
    "仅有目录/跳转",
    "查询受阻",
    "尚未证实",
    "当年公告",
    "使用迹象"
  ];
  var ALLOWED_SCHEMA = { "0.1.0": true, "0.2.0": true };
  var state = {
    customSites: loadCustomSites(),
    selectedId: null,
    importPlan: null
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

  function loadCustomSites() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed;
    } catch (e) {
      return [];
    }
  }

  function notifySitesChanged() {
    document.dispatchEvent(new CustomEvent("jiapu-sites-changed"));
  }

  function saveCustomSites() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.customSites));
    notifySitesChanged();
  }

  // 导入确认不能把读失败或损坏档案当成空列表。
  function readArchive() {
    var raw;
    try {
      raw = localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      return { ok: false, reason: "read-failed" };
    }
    if (raw == null) return { ok: true, sites: [], raw: null };
    try {
      var parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return { ok: false, reason: "corrupt" };
      return { ok: true, sites: parsed, raw: raw };
    } catch (e2) {
      return { ok: false, reason: "corrupt" };
    }
  }

  function archiveToken(raw) {
    return raw == null ? "" : String(raw);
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

  function renderOpenableTimelineCard(node) {
    var details = el("details", { className: "tl-card tl-openable", id: node.id });
    var afford = el("span", { className: "tl-affordance", text: "点开核对" });
    var summary = el("summary", { className: "tl-summary" });
    summary.appendChild(
      el("div", { className: "tl-head" }, [
        el("span", { className: "tl-date", text: node.dateDisplay }),
        statusBadge(node.status),
        afford
      ])
    );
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
      afford.textContent = details.open ? "收起" : "点开核对";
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
      card.appendChild(el("h3", { text: node.title }));
      card.appendChild(el("p", { className: "tl-claim", text: node.claim }));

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
        card.appendChild(par);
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
      card.appendChild(grid);

      if (node.unproven && node.unproven.length) {
        var up = el("ul", { className: "unproven" });
        up.appendChild(
          el("li", {
            text: "未证实 / 边界：" + node.unproven.join("；")
          })
        );
        card.appendChild(up);
      }

      if (node.sources && node.sources.length && !node.parallel) {
        var src = el("div", { className: "sources" });
        node.sources.forEach(function (s) {
          src.appendChild(sourceLink(s.label, s.url));
        });
        card.appendChild(src);
      }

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
    card.appendChild(
      el("p", {
        className: "work-meta",
        text: "作者 " + work.author + " ／ 账号 " + work.account
      })
    );
    card.appendChild(el("p", { className: "work-role", text: work.role }));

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
      card.appendChild(fb);
    } else {
      card.appendChild(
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
    card.appendChild(dl);

    var evUl = el("ul", { className: "ev-list" });
    (work.evidence || []).forEach(function (ev) {
      var li = el("li", { className: "ev-item" });
      li.appendChild(el("div", { className: "ev-title", text: ev.title }));
      li.appendChild(statusBadge(ev.status));
      li.appendChild(el("p", { text: ev.claim }));
      if (ev.snapshotTime) {
        li.appendChild(
          el("p", {
            className: "work-meta",
            text: "快照时间：" + ev.snapshotTime
          })
        );
      }
      if (ev.queryTime) {
        li.appendChild(
          el("p", {
            className: "work-meta",
            text: "查询时间：" + ev.queryTime
          })
        );
      }
      if (ev.source) {
        li.appendChild(
          el("div", { className: "sources" }, [
            sourceLink("来源", ev.source)
          ])
        );
      } else {
        li.appendChild(
          el("p", {
            className: "work-meta",
            text: "无公开可点击来源（例如私有索引）。"
          })
        );
      }
      evUl.appendChild(li);
    });
    card.appendChild(evUl);

    if (work.notes && work.notes.length) {
      var notes = el("ul", { className: "notes" });
      work.notes.forEach(function (n) {
        notes.appendChild(el("li", { text: n }));
      });
      card.appendChild(notes);
    }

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
          text: "还没有自定义旧站。用左侧表单新建一张卡（例如测试样例）。"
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
            state.selectedId = site.id;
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
            state.customSites = state.customSites.filter(function (s) {
              return s.id !== site.id;
            });
            if (state.selectedId === site.id) {
              state.selectedId = null;
              resetSiteForm();
            }
            saveCustomSites();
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
      ["标题", "主张", "状态", "来源", "日期类型", "操作"].forEach(function (h) {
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
        if (ev.source) srcTd.appendChild(sourceLink("打开", ev.source));
        else srcTd.appendChild(document.createTextNode("—"));
        tr.appendChild(srcTd);
        tr.appendChild(
          el("td", {
            text:
              ev.dateType +
              (ev.eventDate ? " / " + ev.eventDate : "") +
              (ev.snapshotTime ? " / 快照 " + ev.snapshotTime : "") +
              (ev.queryTime ? " / 查询 " + ev.queryTime : "")
          })
        );
        var ops = el("td");
        ops.appendChild(
          el("button", {
            type: "button",
            className: "danger",
            text: "删",
            onClick: function () {
              site.evidence.splice(idx, 1);
              saveCustomSites();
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

    // evidence form
    var form = el("form", { id: "evidence-form" });
    form.appendChild(el("h3", { text: "添加证据" }));
    form.appendChild(field("ev-title", "标题", "text", true));
    form.appendChild(field("ev-claim", "主张", "textarea", true));
    form.appendChild(
      selectField("ev-status", "状态", [
        "已验证文件",
        "仅有目录/跳转",
        "查询受阻",
        "尚未证实",
        "当年公告",
        "使用迹象"
      ])
    );
    form.appendChild(field("ev-source", "来源 URL（仅 http/https）", "url", false));
    form.appendChild(
      selectField("ev-date-type", "日期类型", [
        "event",
        "snapshot",
        "query",
        "work",
        "unknown"
      ])
    );
    form.appendChild(
      field("ev-event-date", "事件日期（可选，YYYY-MM-DD）", "text", false)
    );
    form.appendChild(
      field("ev-snapshot", "快照时间（可选，与事件日期分开）", "text", false)
    );
    form.appendChild(
      field("ev-query", "查询时间（可选，与快照分开）", "text", false)
    );
    form.appendChild(
      el("p", {
        className: "hint",
        text: "空字段保持为空，不会被填成日期或结论。"
      })
    );
    var row = el("div", { className: "btn-row" });
    row.appendChild(
      el("button", { type: "submit", text: "添加证据" })
    );
    form.appendChild(row);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var title = $("ev-title").value.trim();
      var claim = $("ev-claim").value.trim();
      var status = $("ev-status").value;
      var source = $("ev-source").value.trim();
      var dateType = $("ev-date-type").value;
      var eventDate = $("ev-event-date").value.trim();
      var snapshotTime = $("ev-snapshot").value.trim();
      var queryTime = $("ev-query").value.trim();
      if (!title || !claim) {
        toast("标题和主张必填");
        return;
      }
      if (source && !isHttpUrl(source)) {
        toast("来源必须是 http 或 https URL，或留空");
        return;
      }
      site.evidence = site.evidence || [];
      site.evidence.push({
        id: uid("ev"),
        title: title,
        claim: claim,
        status: status,
        source: source || null,
        dateType: dateType,
        eventDate: eventDate || null,
        snapshotTime: snapshotTime || null,
        queryTime: queryTime || null
      });
      saveCustomSites();
      form.reset();
      renderSiteList();
      renderEvidenceTable();
      toast("证据已添加并写入本机");
    });
    host.appendChild(form);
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
    $("site-form").reset();
    $("site-form-mode").textContent = "新建旧站卡";
    state.selectedId = null;
  }

  function wireSiteForm() {
    var form = $("site-form");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = $("site-name").value.trim();
      var summary = $("site-summary").value.trim();
      var isTest = $("site-test").checked;
      var unverified = $("site-unverified").checked;
      if (!name) {
        toast("旧站名称必填");
        return;
      }
      var existing = getSelectedSite();
      if (existing && existing.id === state.selectedId) {
        existing.name = name;
        existing.summary = summary;
        existing.isTestSample = isTest;
        existing.unverified = unverified;
        existing.updatedAt = new Date().toISOString();
        saveCustomSites();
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
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      state.customSites.push(site);
      state.selectedId = site.id;
      saveCustomSites();
      fillSiteForm(site);
      renderSiteList();
      renderEvidenceTable();
      toast("已创建并保存到本机（刷新后仍在）");
    });

    $("site-reset").addEventListener("click", function () {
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
          source: ev.source,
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
        lines.push("- **主张**：" + ev.claim);
        lines.push("- **状态**：" + ev.status);
        lines.push("- **日期类型**：" + ev.dateType);
        if (ev.eventDate) lines.push("- **事件日期**：" + ev.eventDate);
        if (ev.snapshotTime) lines.push("- **快照时间**：" + ev.snapshotTime);
        if (ev.queryTime) lines.push("- **查询时间**：" + ev.queryTime);
        if (ev.source) lines.push("- **来源**：" + ev.source);
        else lines.push("- **来源**：（无）");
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

  function emptyToNull(v) {
    if (v === undefined || v === null) return null;
    if (typeof v === "string" && v.trim() === "") return null;
    return v;
  }

  function canonicalizeSite(site) {
    var evidence = (site.evidence || []).map(function (ev) {
      return {
        id: ev.id || null,
        title: String(ev.title || ""),
        claim: String(ev.claim || ""),
        status: String(ev.status || ""),
        source: ev.source || null,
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
    return (
      JSON.stringify(canonicalizeSite(a)) === JSON.stringify(canonicalizeSite(b))
    );
  }

  function findLocalById(id, sites) {
    var list = sites === undefined ? state.customSites : sites;
    for (var i = 0; i < list.length; i++) {
      if (list[i] && list[i].id === id) return list[i];
    }
    return null;
  }

  function sanitizeSource(url, problems) {
    if (url === undefined || url === null || url === "") return null;
    if (typeof url !== "string") {
      problems.push("来源不是字符串，已丢弃");
      return null;
    }
    var trimmed = url.trim();
    if (!trimmed) return null;
    if (!isHttpUrl(trimmed)) {
      problems.push("来源非 http(s)，已丢弃：" + trimmed.slice(0, 80));
      return null;
    }
    return trimmed;
  }

  function normalizeIncomingEvidence(raw, problems) {
    if (!raw || typeof raw !== "object") {
      throw new Error("证据项必须是对象");
    }
    var title = String(raw.title || "").trim();
    var claim = String(raw.claim || "").trim();
    if (!title || !claim) {
      throw new Error("证据缺少必填字段 title/claim");
    }
    var status = String(raw.status || "").trim();
    if (ALLOWED_STATUSES.indexOf(status) === -1) {
      throw new Error(
        "未知状态值：「" + status + "」。允许：" + ALLOWED_STATUSES.join("、")
      );
    }
    var dateType = String(raw.dateType || "unknown").trim() || "unknown";
    return {
      id: raw.id ? String(raw.id) : uid("ev"),
      title: title,
      claim: claim,
      status: status,
      source: sanitizeSource(raw.source, problems),
      dateType: dateType,
      eventDate: emptyToNull(raw.eventDate),
      snapshotTime: emptyToNull(raw.snapshotTime),
      queryTime: emptyToNull(raw.queryTime)
    };
  }

  function normalizeIncomingPayload(payload) {
    var problems = [];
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
    var kind = String(payload.kind || "");
    if (kind === "built-in-seed") {
      throw new Error(
        "这是内置种子导出（built-in-seed），不会导入为自定义卡，以免与只读 FlontDoor 案例重复。"
      );
    }
    if (kind && kind !== "custom-site") {
      throw new Error(
        "不支持的 kind：「" + kind + "」。请导入 V0.1/V0.2 的 custom-site JSON。"
      );
    }
    var siteObj = payload.site;
    if (!siteObj || typeof siteObj !== "object") {
      throw new Error("缺少 site 对象");
    }
    var name = String(siteObj.name || "").trim();
    if (!name) throw new Error("site.name 必填");
    var id = siteObj.id ? String(siteObj.id) : uid("site");
    if (id === "flontdoor" || id === seed.site.id) {
      throw new Error("禁止导入内置站点 ID（flontdoor）；内置案例只读。");
    }
    var evidenceRaw = payload.evidence;
    if (evidenceRaw == null) evidenceRaw = siteObj.evidence;
    if (evidenceRaw == null) evidenceRaw = [];
    if (!Array.isArray(evidenceRaw)) {
      throw new Error("evidence 必须是数组");
    }
    var evidence = evidenceRaw.map(function (ev) {
      return normalizeIncomingEvidence(ev, problems);
    });
    var unverified = Object.prototype.hasOwnProperty.call(siteObj, "unverified")
      ? !!siteObj.unverified
      : true;
    return {
      site: {
        id: id,
        name: name,
        summary: String(siteObj.summary || ""),
        isTestSample: !!siteObj.isTestSample,
        unverified: unverified,
        evidence: evidence,
        createdAt: siteObj.createdAt || null,
        updatedAt: siteObj.updatedAt || null
      },
      problems: problems,
      schemaVersion: schema
    };
  }

  function buildImportPlan(payload, sites) {
    var normalized = normalizeIncomingPayload(payload);
    var incoming = normalized.site;
    var local = findLocalById(incoming.id, sites);
    var action;
    if (!local) action = "add";
    else if (sameContent(local, incoming)) action = "skip";
    else action = "conflict";
    return {
      action: action,
      incoming: incoming,
      local: local,
      problems: normalized.problems,
      schemaVersion: normalized.schemaVersion,
      saveAsCopy: false,
      payload: payload,
      baselineRaw: null,
      notice: ""
    };
  }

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

  function renderImportPreview() {
    var plan = state.importPlan;
    var preview = $("import-preview");
    var actions = $("import-actions");
    var status = $("import-status");
    if (!plan || !preview || !actions || !status) return;

    preview.hidden = false;
    actions.hidden = false;
    preview.textContent = "";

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
      label.appendChild(
        document.createTextNode(" 另存为副本（分配新 ID；不覆盖本机原卡）")
      );
      conflictBox.appendChild(label);
      preview.appendChild(conflictBox);
    }

    if (plan.problems && plan.problems.length) {
      preview.appendChild(
        el("p", { className: "hint", text: "导入时的警告（未阻止）：" })
      );
      var ul = el("ul", { className: "import-problems" });
      plan.problems.forEach(function (msg) {
        ul.appendChild(el("li", { text: msg }));
      });
      preview.appendChild(ul);
    }

    status.textContent =
      plan.notice ||
      "已解析。请核对预览后点「确认导入所选」；点「取消」则不写入。";
  }

  function copyEvidence(list, newIds) {
    return (list || []).map(function (ev) {
      return {
        id: newIds ? uid("ev") : ev.id,
        title: ev.title,
        claim: ev.claim,
        status: ev.status,
        source: ev.source,
        dateType: ev.dateType,
        eventDate: ev.eventDate,
        snapshotTime: ev.snapshotTime,
        queryTime: ev.queryTime
      };
    });
  }

  function conflictSignature(plan) {
    if (!plan || plan.action !== "conflict" || !plan.incoming) return "";
    var localKey = plan.local ? JSON.stringify(canonicalizeSite(plan.local)) : "";
    return plan.incoming.id + "\n" + localKey;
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

  function cardFromIncoming(plan, asCopy) {
    if (!asCopy) {
      return {
        id: plan.incoming.id,
        name: plan.incoming.name,
        summary: plan.incoming.summary,
        isTestSample: plan.incoming.isTestSample,
        unverified: plan.incoming.unverified,
        evidence: copyEvidence(plan.incoming.evidence, false),
        createdAt: plan.incoming.createdAt || new Date().toISOString(),
        updatedAt: plan.incoming.updatedAt || new Date().toISOString()
      };
    }
    return {
      id: uid("site"),
      name: plan.incoming.name + "（导入副本）",
      summary: plan.incoming.summary,
      isTestSample: plan.incoming.isTestSample,
      unverified: plan.incoming.unverified,
      evidence: copyEvidence(plan.incoming.evidence, true),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
  }

  function applyImportPlan() {
    var plan = state.importPlan;
    if (!plan) {
      toast("没有待确认的导入");
      return;
    }

    var archive = readArchive();
    if (!archive.ok) {
      reportKeepPreview("无法读取本机记录，原有记录未更改");
      return;
    }

    var freshRaw = archiveToken(archive.raw);
    var baseline = plan.baselineRaw == null ? "" : String(plan.baselineRaw);
    if (freshRaw !== baseline) {
      var previousSig = conflictSignature(plan);
      var previousCopy = !!plan.saveAsCopy;
      var rebuilt;
      try {
        rebuilt = buildImportPlan(plan.payload, archive.sites);
      } catch (err) {
        reportKeepPreview("无法根据最新本机记录重算预览，原有记录未更改");
        return;
      }
      var nextSig = conflictSignature(rebuilt);
      var sameConflict = !!(previousSig && previousSig === nextSig);
      rebuilt.saveAsCopy = sameConflict ? previousCopy : false;
      rebuilt.baselineRaw = freshRaw;
      rebuilt.notice =
        "本机记录已变化，请重新核对预览后再确认。新出现的冲突不会沿用之前勾选的「另存为副本」。";
      state.importPlan = rebuilt;
      renderImportPreview();
      toast("本机记录已变化，请再次确认");
      return;
    }

    if (plan.action === "skip") {
      toast("已跳过（内容相同），本机未改动");
      clearImportUi("已跳过重复导入。可再选其他文件。");
      return;
    }
    if (plan.action === "conflict" && !plan.saveAsCopy) {
      toast("已保留本机版，未覆盖、未写入导入内容");
      clearImportUi("冲突已按默认处理：保留本机。可再选其他文件。");
      return;
    }

    var toSave = cardFromIncoming(plan, plan.action !== "add");
    var candidate;
    try {
      candidate = JSON.parse(JSON.stringify(archive.sites));
    } catch (e) {
      reportKeepPreview("无法读取本机记录，原有记录未更改");
      return;
    }
    candidate.push(toSave);

    var serialized;
    try {
      serialized = JSON.stringify(candidate);
    } catch (e2) {
      reportKeepPreview("保存失败，原有记录未更改");
      return;
    }
    try {
      localStorage.setItem(STORAGE_KEY, serialized);
    } catch (e3) {
      reportKeepPreview("保存失败，原有记录未更改");
      return;
    }

    state.customSites = candidate;
    state.selectedId = toSave.id;
    fillSiteForm(toSave);
    renderSiteList();
    renderEvidenceTable();
    toast("导入完成：「" + toSave.name + "」");
    notifySitesChanged();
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
          var archive = readArchive();
          if (!archive.ok) {
            state.importPlan = null;
            var readMsg = "无法读取本机记录，原有记录未更改";
            if (status) status.textContent = readMsg;
            toast(readMsg);
            var badPreview = $("import-preview");
            var badActions = $("import-actions");
            if (badPreview) {
              badPreview.hidden = false;
              badPreview.textContent = "";
              badPreview.appendChild(
                el("p", { className: "import-error", text: readMsg })
              );
            }
            if (badActions) badActions.hidden = true;
            return;
          }
          state.importPlan = buildImportPlan(data, archive.sites);
          state.importPlan.baselineRaw = archiveToken(archive.raw);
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
    renderSiteList();
    renderEvidenceTable();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
