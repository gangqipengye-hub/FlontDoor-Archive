/**
 * 证据关系图。不请求网络，不改 schemaVersion，不改导入逻辑。
 * 已证实连线与 jiu-zhan-jiapu/RELATION-SOURCES.md 同一批。
 * 建站动机只用来源博文；GeoCities 入口只用来源 mixi 公告。
 * 「不是旧曲库迁移」和未证实事项只出现在 can/cannot 与边界，不做箭头终点。
 */
(function () {
  "use strict";

  var seed = window.JIAPU_SEED;
  if (!seed) return;

  var BLOG = {
    label: "建站者博文 2006-06-30",
    url: "https://blog.livedoor.jp/dtm_0714/archives/50517192.html"
  };
  var MIXI = {
    label: "mixi 公告 2006-07-29",
    url: "https://mixi.jp/view_bbs.pl?comm_id=542228&id=9031839"
  };
  var THREAD = "https://jbbs.shitaraba.net/bbs/read.cgi/music/17197/1153145933/";
  var FLK = {
    label: "一応公開。（FLKEDIT，不是上传器）",
    url: "https://jbbs.shitaraba.net/bbs/read.cgi/music/17197/1173615029/"
  };
  var GEO_URL = "http://music.geocities.jp/xhqjs083/flont_door/";

  var nodes = [
    {
      id: "fd",
      kind: "node",
      name: "FlontDoor 原站",
      marks: [
        "No.153 已验证本体（非新发现）",
        "No.178 目录与跳转已核实，本体未取得"
      ],
      date: "No.153 快照 2002-10-31 01:04:22 UTC；No.178 作品页 2002-11-21，getfile 跳转 2002-07-24/25",
      sources: [
        {
          label: "Wayback：No.153 kanashii.mid",
          url: "https://web.archive.org/web/20021031010422id_/http://www.rukaf.net/flontdoor/user/rop/kanashii.mid"
        },
        {
          label: "Wayback：No.178 作品页",
          url: "https://web.archive.org/web/20021121162245id_/http://olive.zero.ad.jp/cosmic_blue/kichi.html"
        },
        {
          label: "Wayback：No.178 getfile 跳转",
          url: "https://web.archive.org/web/20020724160530id_/http://www.rukaf.net/flontdoor/lib.cgi?action=getfile&number=178&type=midi"
        }
      ],
      can: "No.153《悲しみの棲む森》的 MIDI 本体已在存档里核对过规格和哈希。这是对照样本，不是这次新发现。No.178《夜のヒミツ基地》能核对作者站作品页，以及 getfile 跳转到 gztmp/kichi.mid 的存档记录。",
      cannot: "No.178 的本体没有取到，跳转被存档不等于文件被存档。两首都不能推出整库还在，也不能推出曲库已经迁进避难所。"
    },
    {
      id: "bbs",
      kind: "node",
      name: "したらば避难所掲示板",
      marks: ["掲示板本体：jbbs.shitaraba.net/music/17197"],
      date: "装机 2006-07-29；使用迹象 2006-12-09、2006-12-29；FLKEDIT 公告 2007-03-11",
      sources: [
        {
          label: "避難所作品集作成について",
          url: THREAD
        },
        FLK
      ],
      can: "这些帖子在名为 FlontDoor 避难所的したらば掲示板上。7 月 29 日的帖子讨论上传器安装和测试，12 月 9 日和 12 月 29 日的发言是使用迹象，2007 年 3 月 11 日公开的是 FLKEDIT 测试版。",
      cannot: "掲示板被用过，不等于原站曲库已经迁入，也不等于作品集已经打包发布。2007 年那条公告不是上传器。"
    },
    {
      id: "mixi",
      kind: "node",
      name: "mixi 公告",
      marks: ["只支撑 GeoCities 入口", "不与 2006-06-30 博文混用"],
      date: "2006-07-29 22:13",
      sources: [MIXI],
      can: "公告写避难所已经建好，并在正文给出入口 " + GEO_URL + " 。详情另指向避难所掲示板。同篇还在征求作品上传器的意见。",
      cannot: "这篇不是 2006-06-30 的建站博文。征求意见那一句不能覆盖掲示板上的装机公告，也不能当成已经复验上传成功。"
    },
    {
      id: "geo",
      kind: "node",
      name: "GeoCities 避难所",
      marks: ["入口：" + GEO_URL],
      date: "入口公告 2006-07-29",
      sources: [MIXI],
      can: "mixi 公告在「FlontDoor避難所を作成しました」之后写出这个地址。入口只由这条公告支撑。",
      cannot: "2006-06-30 博文不是本节点的来源。这个地址不能证明旧曲库已迁入，也不能证明作品集已打包发布。留言里别人自己的 geocities.jp 页面不是这个避难所。"
    },
    {
      id: "up",
      kind: "node",
      name: "作品上传器",
      marks: ["装机 2006-07-29", "使用迹象 2006-12-09、2006-12-29"],
      date: "2006-07-29；2006-12-09；2006-12-29",
      sources: [
        {
          label: "装机：7 月 29 日第 4 条",
          url: THREAD + "4"
        },
        {
          label: "使用迹象：12 月 9 日第 18 条",
          url: THREAD + "18"
        },
        {
          label: "使用迹象：12 月 29 日第 19 条",
          url: THREAD + "19"
        }
      ],
      can: "7 月 29 日管理者写安装和测试大致完成。12 月 9 日有人说超过 30 件会删掉旧作。12 月 29 日建站者说分页本应增加却没有。",
      cannot: "不是旧曲库迁移。当时的保存服务器写成 infoseek。没有复验上传成功，也没有作品集打包发布的证据。"
    }
  ];

  var edges = [
    {
      id: "why",
      kind: "edge",
      group: "motive",
      label: "建站动机",
      from: "FlontDoor 原站",
      to: "したらば避难所掲示板",
      date: "2006-06-30",
      line: "原站打不开之后，建站者开设避难所，请人到掲示板留言。",
      sources: [BLOG],
      can: "博文说明原站当时已经打不开。建站者开设避难所，是因为不想让用户散掉，而且认为联络不上原站管理者。他请看到文章的人去避难所掲示板写点什么。这只说明避难所为何成立。",
      cannot: "这条边不充当 GeoCities 入口，也不证明旧曲库已迁移或上传器已上线。可见句子没有写出「GeoCities」或「したらば」。今日公开页里「避難所」一词链到入口地址，本边不使用那个链接。本页把后续掲示板证据里的 jbbs.shitaraba.net/music/17197 当作他请人去写的那块板。"
    },
    {
      id: "entrance",
      kind: "edge",
      group: "entrance",
      label: "GeoCities 入口",
      from: "mixi 公告",
      to: "GeoCities 避难所",
      date: "2006-07-29",
      line: "公告给出入口 " + GEO_URL + " 。",
      sources: [MIXI],
      can: "2006-07-29 的 mixi 公告写避难所已经建好，正文链接就是 " + GEO_URL + " 。这条边只用这篇公告。",
      cannot: "不能把 2006-06-30 博文算进这条边。同篇公告当时仍在征求上传器意见，不能当成装机完成，也不能当成旧曲库已迁入。"
    },
    {
      id: "upload",
      kind: "edge",
      group: "uploader",
      label: "上传器装机",
      from: "したらば避难所掲示板",
      to: "作品上传器",
      date: "2006-07-29",
      line: "管理者写「アップローダーの設置とテストがだいたい完了しました」。",
      sources: [
        {
          label: "したらば 2006-07-29 第 4 条",
          url: THREAD + "4"
        }
      ],
      can: "葉月まっつん在 2006-07-29 21:00 写安装和测试大致完成，并说当时的保存服务器是 infoseek。",
      cannot: "不是旧曲库迁移。不能当成已经复验上传成功。同日 mixi 仍在征求上传器意见，那是另一条记录，不覆盖本条。作品集是否打包发布，这里没有证据。"
    },
    {
      id: "use-cap",
      kind: "edge",
      group: "uploader",
      label: "使用迹象",
      from: "したらば避难所掲示板",
      to: "作品上传器",
      date: "2006-12-09",
      line: "发言称超过 30 件作品会删掉旧作。",
      sources: [
        {
          label: "したらば 2006-12-09 第 18 条",
          url: THREAD + "18"
        }
      ],
      can: "muracchi 在 2006-12-09 写，超过 30 件作品时过去的作品会被删掉。这是上传器曾被使用的迹象。",
      cannot: "不是旧曲库迁移。没有复验上传成功，也没有作品集打包发布的证据。"
    },
    {
      id: "use-page",
      kind: "edge",
      group: "uploader",
      label: "使用迹象",
      from: "したらば避难所掲示板",
      to: "作品上传器",
      date: "2006-12-29",
      line: "建站者说分页本应增加却没有。",
      sources: [
        {
          label: "したらば 2006-12-29 第 19 条",
          url: THREAD + "19"
        }
      ],
      can: "葉月まっつん在 2006-12-29 写，分页本应增加却没有，并说要再改。这是另一条使用迹象。",
      cannot: "不是旧曲库迁移。这不是复验上传成功，也不是作品集打包发布。"
    }
  ];

  var boundaries = [
    "不是旧曲库迁移。上传器装机和两次使用迹象的终点是作品上传器，不画迁移边。2006-07-29 帖里保存服务器写成 infoseek。",
    "避难所作品集是否打包发布：未证实，没有箭头。",
    "原站曲库是否迁入避难所：未证实，没有箭头。",
    "2006 年 12 月的讨论没有复验上传成功。",
    "2007-03-11「一応公開。」公开测试的是 FLKEDIT 编辑器，不是上传器。来源：" + FLK.url,
    "建站动机与 GeoCities 入口分开。博文不充当入口来源；mixi 公告不充当建站动机来源。"
  ];

  function $(id) {
    return document.getElementById(id);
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

  function el(tag, attrs) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        if (key === "className") node.className = attrs[key];
        else if (key === "text") node.textContent = attrs[key];
        else if (attrs[key] != null) node.setAttribute(key, attrs[key]);
      });
    }
    return node;
  }

  function itemById(id) {
    var i;
    for (i = 0; i < nodes.length; i++) if (nodes[i].id === id) return nodes[i];
    for (i = 0; i < edges.length; i++) if (edges[i].id === id) return edges[i];
    return null;
  }

  function showCard(item) {
    var card = $("graph-card");
    if (!card || !item) return;
    card.textContent = "";
    card.appendChild(el("h3", { text: item.kind === "edge" ? item.label : item.name }));
    if (item.kind === "edge") {
      card.appendChild(
        el("p", { className: "graph-route", text: item.from + " → " + item.to })
      );
    }
    if (item.marks) {
      var marks = el("ul", { className: "graph-marks" });
      item.marks.forEach(function (mark) {
        marks.appendChild(el("li", { text: mark }));
      });
      card.appendChild(marks);
    }
    card.appendChild(el("p", { text: "日期：" + item.date }));
    card.appendChild(el("h4", { text: "来源" }));
    var list = el("ul", { className: "graph-sources" });
    (item.sources || []).forEach(function (src) {
      var li = el("li");
      if (isHttp(src.url)) {
        var a = el("a", {
          href: src.url.trim(),
          target: "_blank",
          rel: "noopener noreferrer",
          text: src.label
        });
        li.appendChild(a);
      } else {
        li.textContent = src.label + "（无公开 http(s) 链接）";
      }
      list.appendChild(li);
    });
    card.appendChild(list);
    card.appendChild(el("h4", { text: "它能证明什么" }));
    card.appendChild(el("p", { text: item.can }));
    card.appendChild(el("h4", { text: "它不能证明什么" }));
    card.appendChild(el("p", { text: item.cannot }));

    var buttons = document.querySelectorAll("#graph-board button");
    Array.prototype.forEach.call(buttons, function (btn) {
      var on = btn.getAttribute("data-graph-id") === item.id;
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      btn.classList.toggle("is-selected", on);
    });
  }

  function addButton(parent, item, className) {
    var btn = el("button", {
      type: "button",
      className: className,
      "data-graph-id": item.id
    });
    btn.setAttribute("aria-pressed", "false");
    if (item.kind === "edge") {
      var line = el("span", { className: "graph-line", "aria-hidden": "true" });
      var label = el("span", { className: "graph-edge-label", text: item.label });
      var route = el("span", {
        className: "graph-edge-route",
        text: item.from + " → " + item.to + " · " + item.date
      });
      btn.appendChild(line);
      var words = el("span", { className: "graph-edge-words" });
      words.appendChild(label);
      words.appendChild(route);
      btn.appendChild(words);
    } else {
      btn.appendChild(el("span", { className: "graph-node-name", text: item.name }));
      (item.marks || []).forEach(function (mark) {
        btn.appendChild(el("span", { className: "graph-node-mark", text: mark }));
      });
    }
    btn.addEventListener("click", function () {
      showCard(item);
    });
    parent.appendChild(btn);
    return btn;
  }

  function addRow(board, label) {
    var row = el("div", { className: "graph-row" });
    if (label) row.appendChild(el("p", { className: "graph-row-label", text: label }));
    board.appendChild(row);
    return row;
  }

  function renderLines() {
    var ol = $("graph-relation-list");
    if (!ol) return;
    ol.textContent = "";
    edges.forEach(function (edge) {
      var src = (edge.sources || [])
        .map(function (s) {
          return s.label + " " + s.url;
        })
        .join(" ");
      var li = el("li", {
        text:
          edge.label +
          "：" +
          edge.from +
          " → " +
          edge.to +
          "（" +
          edge.date +
          "）。" +
          edge.line +
          " 来源：" +
          src
      });
      ol.appendChild(li);
    });
  }

  function renderBoundary() {
    var box = $("graph-boundary");
    if (!box) return;
    box.textContent = "";
    box.appendChild(el("h3", { text: "证据边界（没有箭头）" }));
    var ul = el("ul");
    boundaries.forEach(function (text) {
      ul.appendChild(el("li", { text: text }));
    });
    box.appendChild(ul);
  }

  function render() {
    var board = $("graph-board");
    if (!board) return;
    board.textContent = "";

    var motive = addRow(board, "建站动机 · 只用来源 2006-06-30 博文");
    addButton(motive, itemById("fd"), "graph-node");
    addButton(motive, itemById("why"), "graph-edge");
    addButton(motive, itemById("bbs"), "graph-node");

    var door = addRow(board, "GeoCities 入口 · 只用来源 mixi 公告");
    addButton(door, itemById("mixi"), "graph-node");
    addButton(door, itemById("entrance"), "graph-edge");
    addButton(door, itemById("geo"), "graph-node");

    var up = addRow(board, "上传器 · 装机与使用迹象按日期单列");
    up.appendChild(el("p", { className: "graph-row-anchor", text: "起点是上方的掲示板" }));
    var edgesHost = el("div", { className: "graph-edges" });
    ["upload", "use-cap", "use-page"].forEach(function (id) {
      addButton(edgesHost, itemById(id), "graph-edge");
    });
    up.appendChild(edgesHost);
    addButton(up, itemById("up"), "graph-node");

    var buttons = Array.prototype.slice.call(board.querySelectorAll("button"));
    buttons.forEach(function (btn, index) {
      btn.addEventListener("keydown", function (event) {
        var next = null;
        if (event.key === "ArrowDown" || event.key === "ArrowRight") next = buttons[index + 1];
        if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = buttons[index - 1];
        if (!next) return;
        event.preventDefault();
        next.focus();
      });
    });

    renderLines();
    renderBoundary();
    showCard(itemById("why"));
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", render);
  } else {
    render();
  }
})();
