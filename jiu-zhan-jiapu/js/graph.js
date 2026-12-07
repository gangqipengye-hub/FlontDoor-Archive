/**
 * 证据关系图。只使用种子里已经写明的来源，不请求网络，不改 schemaVersion。
 */
(function () {
  "use strict";

  var seed = window.JIAPU_SEED;
  if (!seed) return;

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
      date: "本页引用的帖子：2006-07-29 与 2006-12；FLKEDIT 公告另在 2007-03-11",
      sources: [
        {
          label: "避難所作品集作成について",
          url: "https://jbbs.shitaraba.net/bbs/read.cgi/music/17197/1153145933/"
        },
        {
          label: "一応公開。（FLKEDIT，不是上传器）",
          url: "https://jbbs.shitaraba.net/bbs/read.cgi/music/17197/1173615029/"
        }
      ],
      can: "这些帖子在名为 FlontDoor 避难所的したらば掲示板上。7 月 29 日的帖子讨论上传器安装和测试，12 月的发言讨论容量和分页，2007 年 3 月 11 日公开的是 FLKEDIT 测试版。",
      cannot: "掲示板被用过，不等于原站曲库已经迁进来，也不等于作品集已经打包发布。"
    },
    {
      id: "geo",
      kind: "node",
      name: "GeoCities 避难所",
      marks: ["种子未写这个主机名，所以不画连线"],
      date: "无。对照日期见 2006-06-30 博文与 2006-07-29 スレ",
      sources: [
        {
          label: "建站者博文 2006-06-30（未出现 GeoCities）",
          url: "https://blog.livedoor.jp/dtm_0714/archives/50517192.html"
        },
        {
          label: "避難所作品集作成について（保存服务器写成 infoseek）",
          url: "https://jbbs.shitaraba.net/bbs/read.cgi/music/17197/1153145933/"
        }
      ],
      can: "只能说明：已经收录的来源没有把避难所主机写成 GeoCities。7 月 29 日的帖子把当时的保存服务器写成 infoseek。",
      cannot: "不能画成原站连到 GeoCities，也不能画成旧曲库已迁入 GeoCities。留言里别人自己的 geocities.jp 页面不是这个避难所。"
    }
  ];

  var edges = [
    {
      id: "why",
      kind: "edge",
      label: "为何开设",
      from: "FlontDoor 原站",
      to: "したらば避难所掲示板",
      date: "2006-06-30（事件日期）",
      sources: [
        {
          label: "建站者博文 2006-06-30",
          url: "https://blog.livedoor.jp/dtm_0714/archives/50517192.html"
        }
      ],
      can: "博文说明原站当时已经打不开。建站者开设避难所，是因为不想让用户散掉，而且认为联络不上原站管理者。他请看到文章的人去避难所掲示板写点什么。这能说明避难所为何成立。",
      cannot: "不能证明旧曲库已迁移，也没有写上传器已经上线。正文没有出现 GeoCities，也没有写出「したらば」。本页把后续证据引用的 jbbs.shitaraba.net/music/17197 当作这条掲示板。"
    },
    {
      id: "upload",
      kind: "edge",
      label: "上传器装机公告",
      from: "したらば避难所掲示板",
      to: "不是旧曲库迁移",
      date: "2006-07-29（事件日期）",
      sources: [
        {
          label: "したらば：設置とテストがだいたい完了",
          url: "https://jbbs.shitaraba.net/bbs/read.cgi/music/17197/1153145933/"
        },
        {
          label: "mixi 公告：仍在征求上传器意见",
          url: "https://mixi.jp/view_bbs.pl?comm_id=542228&id=9031839"
        }
      ],
      can: "同日两条记录并列，互不覆盖。掲示板写上传器的安装和测试大致完成，并说当时的保存服务器是 infoseek。mixi 仍在征求作品上传器的意见，详情指向避难所掲示板。",
      cannot: "不能画成旧曲库已迁移。不能当成已经复验上传成功，也没有本轮取得的上传器直链。作品集是否打包发布，这里没有证据。"
    },
    {
      id: "use",
      kind: "edge",
      label: "使用迹象",
      from: "したらば避难所掲示板",
      to: "不是旧曲库迁移",
      date: "2006-12（事件日期，帖内未写到日）",
      sources: [
        {
          label: "避難所作品集作成について（7 月与 12 月）",
          url: "https://jbbs.shitaraba.net/bbs/read.cgi/music/17197/1153145933/"
        }
      ],
      can: "12 月的发言提到超过 30 件作品会删掉旧作，建站者接着说分页本应增加却没有。这是上传器曾被使用的迹象。",
      cannot: "不能画成旧曲库已迁移，不能当成已经复验上传成功，也没有作品集打包发布的证据。"
    }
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
        text: item.from + " → " + item.to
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

  function render() {
    var board = $("graph-board");
    if (!board) return;
    board.textContent = "";

    var fd = itemById("fd");
    var bbs = itemById("bbs");
    var geo = itemById("geo");

    addButton(board, fd, "graph-node");

    var edgesHost = el("div", { className: "graph-edges" });
    edges.forEach(function (edge) {
      addButton(edgesHost, edge, "graph-edge");
    });
    board.appendChild(edgesHost);

    addButton(board, bbs, "graph-node");
    addButton(board, geo, "graph-node graph-node-aside");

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

    showCard(itemById("why"));
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", render);
  } else {
    render();
  }
})();
