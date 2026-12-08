/**
 * 证据关系图。不请求网络，不改 schemaVersion，不改导入逻辑。
 * 已证实连线与 jiu-zhan-jiapu/RELATION-SOURCES.md 同一批。
 * 建站动机只用来源博文；GeoCities 入口只用来源 mixi 公告。
 * 「不是旧曲库迁移」和未证实事项只出现在 can/cannot 与边界，不做箭头终点。
 * 列表在图之前就能读；窄屏默认不展开图。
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
  var MUSE = "https://www.musewiki.net/MuseWiki/";
  var BOOTH_2023 = "https://booth.pm/ja/items/4721179";
  var BOOTH_2025 = "https://booth.pm/ja/items/7441917";
  var AUTHOR_2025 = "https://raymaykikou.com/works/bwcd2502.html";
  var CATALOGUE =
    "https://web.archive.org/web/20051109031203id_/http://www.rukaf.net/flontdoor/lib.cgi?action=filelist_order";
  var USERLIST =
    "https://web.archive.org/web/20051227105439id_/http://www.rukaf.net:80/flontdoor/lib.cgi?action=userlist";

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
      status: "仅有目录/跳转",
      accessNote:
        "No.153 是已验证文件。No.178 只存目录或跳转；私有 ARC 那一条是访问受阻。点这个节点不会把 No.178 升格。",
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
      status: "当年公告",
      accessNote: "正文可读。掲示板正文可核对；2007-03-11 那条是 FLKEDIT，不是上传器。",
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
      status: "当年公告",
      accessNote: "正文可读。这篇公告只支撑入口边。",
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
      status: "当年公告",
      accessNote: "正文可读。入口地址来自 mixi 公告正文。",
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
      status: "使用迹象",
      accessNote: "正文可读。讨论可核对；不是复验上传成功，也不是曲库节点。",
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
    },
    {
      id: "mw-from",
      kind: "node",
      name: "MuseWiki 原 URL（お名前.COM DDNS）",
      marks: ["站方自述将离开这份 DDNS", "本卡未另取旧域名快照"],
      date: "公告日 2021-12-05",
      status: "当年公告",
      accessNote: "正文可读的是迁入后的 FrontPage，不是旧域名快照。起点不写成某个未核验的旧主机名。",
      sources: [
        {
          label: "MuseWiki FrontPage「URL変更(2021/12/05)」",
          url: MUSE
        }
      ],
      can: "站方写お名前.COM 的 DDNS 将结束，因此改用 CNAME，并把 DNS 迁到 Azure DNS。",
      cannot: "本卡没有旧域名的 Wayback 捕获时间。举例里的旧主机名不能当成已经核验的地址。这个节点不是 FlontDoor，也不是曲库。"
    },
    {
      id: "mw-to",
      kind: "node",
      name: "MuseWiki（musewiki.net）",
      marks: [MUSE],
      date: "迁入公告 2021-12-05",
      status: "当年公告",
      accessNote: "正文可读。2026-12-08 打开的是 FrontPage お知らせ。",
      sources: [
        {
          label: "MuseWiki FrontPage",
          url: MUSE
        }
      ],
      can: "公告写出迁入地址 https://www.musewiki.net/MuseWiki/ 。",
      cannot: "站点还在，不等于全部页面和曲目原样迁入。与 2026-05-04 的服务器 OS 迁移不是同一件事。与 FlontDoor 无继承关系。"
    },
    {
      id: "mw-os-from",
      kind: "node",
      name: "MuseWiki 服务器（Windows Server 2016）",
      marks: ["只表示 OS 迁移的起点"],
      date: "公告日 2026-05-04",
      status: "当年公告",
      accessNote: "正文可读。这是服务器 OS，不是域名，也不是曲库。",
      sources: [
        {
          label: "MuseWiki FrontPage「サーバー移行(2026/5/4)」",
          url: MUSE
        }
      ],
      can: "站方写服务器 OS 从 Windows Server 2016 迁出。",
      cannot: "不是 2021-12-05 的换域。不是内容迁移，与 FlontDoor 或避难所无关。"
    },
    {
      id: "mw-os-to",
      kind: "node",
      name: "Windows Server 2025",
      marks: ["OS 迁移终点", "不是曲库节点"],
      date: "2026-05-04",
      status: "当年公告",
      accessNote: "正文可读。证明的是 OS 公告，不是文件迁移。",
      sources: [
        {
          label: "MuseWiki FrontPage「サーバー移行(2026/5/4)」",
          url: MUSE
        }
      ],
      can: "公告写已经迁到 Windows Server 2025。",
      cannot: "不能并进「同站换域」。不能当成 MIDI 或 Wiki 页面打包迁移。"
    },
    {
      id: "yoa-3868",
      kind: "node",
      name: "No.3868《Cloudy Window》",
      marks: ["曲目条目", "署名 yoa", "账号 ewyn", "原 MIDI 未取得"],
      date: "曲库快照 2005-11-09 03:12:03 UTC",
      status: "仅有目录/跳转",
      accessNote: "只存目录或跳转。不是曲库整体，不是上传器，也不是调音软件。",
      sources: [
        { label: "2005-11-09 曲库快照", url: CATALOGUE },
        { label: "作者目录：ewyn / yoa", url: USERLIST }
      ],
      can: "曲库快照有这一条，署名 yoa。作者目录把显示名 yoa 记在账号 ewyn 下。",
      cannot: "原站 MIDI 未取得。既有回放里 getfile 跳到 cloudy.mid 后为 404。未做音频比对，不能从同名推断同一音源，也不能从这个节点画出「曲库已迁移」。"
    },
    {
      id: "yoa-3902",
      kind: "node",
      name: "No.3902《週休５日》",
      marks: ["曲目条目", "署名 yoa", "账号 ewyn", "原 MIDI 未取得"],
      date: "曲库快照 2005-11-09 03:12:03 UTC",
      status: "仅有目录/跳转",
      accessNote: "只存目录或跳转。与 No.3868 分开，不并成一个节点。",
      sources: [
        { label: "2005-11-09 曲库快照", url: CATALOGUE },
        { label: "作者目录：ewyn / yoa", url: USERLIST }
      ],
      can: "曲库快照有这一条，署名 yoa。作者目录把显示名 yoa 记在账号 ewyn 下。",
      cannot: "原站 MIDI 未取得，既有记录里仍未定位。未做音频比对，不能从同名推断同一音源。不能并进 No.3868，也不能画成曲库整体。"
    },
    {
      id: "yoa-2023",
      kind: "node",
      name: "《曇雲》CD 限定附加曲",
      marks: ["2023-04-29", "BWCD-2301", "不是上传器或调音软件"],
      date: "商品公開日時 2023年4月29日 10時19分",
      status: "当年公告",
      accessNote: "正文可读。公开页可核对曲目行；未验证播放。",
      sources: [{ label: "BOOTH《曇雲》", url: BOOTH_2023 }],
      can: "这一页把两首分别列为 CD 限定附加曲第 9 首和第 11 首。两首仍是两条边，不是一个曲目节点。",
      cannot: "不能推出与原 MIDI 是同一音源。致谢点了 FlontDoor / MIDIFlick 和 FlontDoor避難所，没有点编号。这个节点不是作品上传器，也不是 FLKEDIT。"
    },
    {
      id: "yoa-2025",
      kind: "node",
      name: "《夜明けを探す旅の追想曲》",
      marks: ["2025-10-26", "BWCD-2502", "不是曲库节点"],
      date: "商品公開日時 2025年10月26日 19時14分",
      status: "当年公告",
      accessNote: "正文可读。作者曲目页与 BOOTH 商品页都打开过；未验证播放。",
      sources: [
        { label: "作者曲目页 bwcd2502", url: AUTHOR_2025 },
        { label: "BOOTH 7441917", url: BOOTH_2025 }
      ],
      can: "两首进入第 1 幕正式曲序，曲名和逐曲署名与 2023 年不同，所以各用各的边。",
      cannot: "未做音频比对。这一页未见 FlontDoor 致谢。不能把调音软件、上传器或整份曲库画成终点。"
    }
  ];

  var edges = [
    {
      id: "why",
      kind: "edge",
      group: "motive",
      relationType: "另建避难所",
      siteName: "FlontDoor",
      label: "建站动机",
      from: "FlontDoor 原站",
      to: "したらば避难所掲示板",
      date: "2006-06-30",
      status: "当年公告",
      accessNote: "正文可读。证明的是博文里的建站动机，不是入口地址，也不是曲库迁移。",
      line: "原站打不开之后，建站者开设避难所，请人到掲示板留言。",
      sources: [BLOG],
      can: "博文说明原站当时已经打不开。建站者开设避难所，是因为不想让用户散掉，而且认为联络不上原站管理者。他请看到文章的人去避难所掲示板写点什么。这只说明避难所为何成立。",
      cannot: "这条边不充当 GeoCities 入口，也不证明旧曲库已迁移或上传器已上线。可见句子没有写出「GeoCities」或「したらば」。今日公开页里「避難所」一词链到入口地址，本边不使用那个链接。本页把后续掲示板证据里的 jbbs.shitaraba.net/music/17197 当作他请人去写的那块板。"
    },
    {
      id: "entrance",
      kind: "edge",
      group: "entrance",
      relationType: "另建避难所",
      siteName: "FlontDoor",
      label: "GeoCities 入口",
      from: "mixi 公告",
      to: "GeoCities 避难所",
      date: "2006-07-29",
      status: "当年公告",
      accessNote: "正文可读。入口只用这篇 mixi 公告，不把博文算进来。",
      line: "公告给出入口 " + GEO_URL + " 。",
      sources: [MIXI],
      can: "2006-07-29 的 mixi 公告写避难所已经建好，正文链接就是 " + GEO_URL + " 。这条边只用这篇公告。",
      cannot: "不能把 2006-06-30 博文算进这条边。同篇公告当时仍在征求上传器意见，不能当成装机完成，也不能当成旧曲库已迁入。"
    },
    {
      id: "upload",
      kind: "edge",
      group: "uploader",
      relationType: "上传器装机",
      siteName: "FlontDoor",
      label: "上传器装机",
      from: "したらば避难所掲示板",
      to: "作品上传器",
      date: "2006-07-29",
      status: "当年公告",
      accessNote: "正文可读。终点是作品上传器，不是曲库，也不是 FLKEDIT。",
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
      relationType: "使用迹象",
      siteName: "FlontDoor",
      label: "使用迹象",
      from: "したらば避难所掲示板",
      to: "作品上传器",
      date: "2006-12-09",
      status: "使用迹象",
      accessNote: "正文可读。这是使用迹象，不是复验上传成功。",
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
      relationType: "使用迹象",
      siteName: "FlontDoor",
      label: "使用迹象",
      from: "したらば避难所掲示板",
      to: "作品上传器",
      date: "2006-12-29",
      status: "使用迹象",
      accessNote: "正文可读。这是另一条使用迹象，不并进 12 月 9 日那条。",
      line: "建站者说分页本应增加却没有。",
      sources: [
        {
          label: "したらば 2006-12-29 第 19 条",
          url: THREAD + "19"
        }
      ],
      can: "葉月まっつん在 2006-12-29 写，分页本应增加却没有，并说要再改。这是另一条使用迹象。",
      cannot: "不是旧曲库迁移。这不是复验上传成功，也不是作品集打包发布。"
    },
    {
      id: "musewiki-domain",
      kind: "edge",
      group: "rename",
      relationType: "同站换域",
      siteName: "MuseWiki",
      label: "同站换域",
      from: "MuseWiki 原 URL（お名前.COM DDNS）",
      to: "MuseWiki（musewiki.net）",
      date: "2021-12-05",
      status: "当年公告",
      accessNote: "正文可读。FrontPage「URL変更(2021/12/05)」可以对照。没有旧域名快照。",
      line: "站方写 DDNS 将结束，改用 CNAME，迁到 musewiki.net，并把 DNS 改到 Azure DNS。",
      sources: [
        {
          label: "MuseWiki FrontPage「URL変更(2021/12/05)」",
          url: MUSE
        }
      ],
      can: "2021-12-05 的公告把迁入地址写成 https://www.musewiki.net/MuseWiki/ 。这只说明站方自述换了域名和 URL。",
      cannot: "不是 2026-05-04 的服务器 OS 迁移。不是曲库或 MIDI 打包迁移。与 FlontDoor 无继承关系。站点延续不等于全部页面和曲目原样迁入。本卡未另取旧域名快照，不把未核验的旧主机名写成起点。"
    },
    {
      id: "musewiki-os",
      kind: "edge",
      group: "ops",
      relationType: "后续运维（非曲库迁移）",
      siteName: "MuseWiki",
      label: "后续运维",
      from: "MuseWiki 服务器（Windows Server 2016）",
      to: "Windows Server 2025",
      date: "2026-05-04",
      status: "当年公告",
      accessNote: "正文可读。这是 OS 公告，不并进同站换域。",
      line: "站方写服务器 OS 从 Windows Server 2016 迁到 Windows Server 2025。",
      sources: [
        {
          label: "MuseWiki FrontPage「サーバー移行(2026/5/4)」",
          url: MUSE
        }
      ],
      can: "2026-05-04 的公告只写了操作系统更换。",
      cannot: "不是 2021-12-05 的换域，也不是内容迁移。与 FlontDoor、避难所、上传器无关。没有箭头指向曲库。"
    },
    {
      id: "yoa-3868-2023",
      kind: "edge",
      group: "release",
      relationType: "后续发行",
      siteName: "yoa（账号 ewyn）",
      author: "yoa",
      account: "ewyn",
      workTitle: "Cloudy Window",
      number: "3868",
      label: "后续发行",
      from: "No.3868《Cloudy Window》",
      to: "《曇雲》CD 限定附加曲",
      date: "2023-04-29",
      status: "当年公告",
      accessNote: "正文可读。起点只存目录或跳转。原站 MIDI 未取得。未验证播放。",
      line: "《曇雲》把 Cloudy Window (instrumental / long WIP) 放在 CD 限定附加曲第 9 首。",
      sources: [{ label: "BOOTH《曇雲》4721179", url: BOOTH_2023 }],
      can: "公开页列出第 9 首、时长 5:17、署名 yoa a.k.a. うしろぎよあ (dawn-system)。商品公開日時是 2023年4月29日 10時19分。",
      cannot: "未做音频比对，未验证播放。原站 MIDI 未取得（既有回放中 cloudy.mid 为 404）。不能从同名、时长或新署名推断同一音源。致谢写了 FlontDoor / MIDIFlick 与 FlontDoor避難所，没有写 No.3868。终点不是调音软件、上传器或曲库整体。"
    },
    {
      id: "yoa-3868-2025",
      kind: "edge",
      group: "release",
      relationType: "后续发行",
      siteName: "yoa（账号 ewyn）",
      author: "yoa",
      account: "ewyn",
      workTitle: "Cloudy Window",
      number: "3868",
      label: "后续发行",
      from: "No.3868《Cloudy Window》",
      to: "《夜明けを探す旅の追想曲》",
      date: "2025-10-26",
      status: "当年公告",
      accessNote: "正文可读。第 5 首署名是作者页已确认原文。原站 MIDI 未取得。未验证播放。",
      line: "作者页已确认原文：第 5 首 Cloudy Window ～曇った窓ガラス～，全角空格后接 (2025 airbrushed)，署名为 yoa feat. Protects-AI/2GENOM.。",
      sources: [
        { label: "作者曲目页 bwcd2502（第5首原文）", url: AUTHOR_2025 },
        { label: "BOOTH 7441917", url: BOOTH_2025 }
      ],
      can: "作者页原文已确认：全角空格后接 (2025 airbrushed)，署名为 yoa feat. Protects-AI/2GENOM.。商品公開日時是 2025年10月26日 19時14分。页面可访问，未验证播放。",
      cannot: "未做音频比对，未验证播放。原站 MIDI 未取得。不能从同名、时长或新署名推断同一音源。页面时长 5:17 与 2023 年印出的数字相同，只说明印出来的数字相同。(2025 airbrushed) 与 Protects-AI/2GENOM. 只是作者页已确认的文字。2025 公开页未见 FlontDoor 致谢。终点不是调音软件、上传器或曲库整体。"
    },
    {
      id: "yoa-3902-2023",
      kind: "edge",
      group: "release",
      relationType: "后续发行",
      siteName: "yoa（账号 ewyn）",
      author: "yoa",
      account: "ewyn",
      workTitle: "週休５日",
      number: "3902",
      label: "后续发行",
      from: "No.3902《週休５日》",
      to: "《曇雲》CD 限定附加曲",
      date: "2023-04-29",
      status: "当年公告",
      accessNote: "正文可读。与 No.3868 的 2023 年边分开。原站 MIDI 未取得。",
      line: "《曇雲》把 週休５日 (piano solo version) 放在 CD 限定附加曲第 11 首。",
      sources: [{ label: "BOOTH《曇雲》4721179", url: BOOTH_2023 }],
      can: "公开页列出第 11 首、时长 1:37。商品公開日時是 2023年4月29日 10時19分。",
      cannot: "未做音频比对，未验证播放。原站 MIDI 未取得。不能从同名、时长或新署名推断同一音源。致谢没有写 No.3902。不能把 piano solo version 与原投稿或 2025 年的 (20年後）并成同一条音源。终点不是调音软件、上传器或曲库整体。"
    },
    {
      id: "yoa-3902-2025",
      kind: "edge",
      group: "release",
      relationType: "后续发行",
      siteName: "yoa（账号 ewyn）",
      author: "yoa",
      account: "ewyn",
      workTitle: "週休５日",
      number: "3902",
      label: "后续发行",
      from: "No.3902《週休５日》",
      to: "《夜明けを探す旅の追想曲》",
      date: "2025-10-26",
      status: "当年公告",
      accessNote: "正文可读。第 3 首署名是作者页已确认原文。原站 MIDI 未取得。未验证播放。",
      line: "作者页已确认原文：第 3 首 週休５日 (20年後），署名为 yoa feat. 花隈千冬。",
      sources: [
        { label: "作者曲目页 bwcd2502（第3首原文）", url: AUTHOR_2025 },
        { label: "BOOTH 7441917", url: BOOTH_2025 }
      ],
      can: "作者页原文已确认：署名为 yoa feat. 花隈千冬，署名行没有另写版本语。商品公開日時是 2025年10月26日 19時14分。时长印的是 1:36。页面可访问，未验证播放。",
      cannot: "未做音频比对，未验证播放。原站 MIDI 未取得。不能从同名、时长或新署名推断同一音源。时长 1:36 与 2023 年的 1:37 不能并成同一音源。花隈千冬只是作者页已确认的署名。2025 公开页未见 FlontDoor 致谢。终点不是调音软件、上传器或曲库整体。"
    }
  ];

  var tags = [
    {
      id: "tag-refuge",
      kind: "tag",
      label: "另建避难所",
      relationType: "另建避难所",
      edgeIds: ["why", "entrance"],
      note: "这个标签把两条已经分开的边放在一起看：建站动机，以及 GeoCities 入口。没有新的箭头，两篇来源也不合成一条。"
    },
    {
      id: "tag-domain",
      kind: "tag",
      label: "同站换域",
      relationType: "同站换域",
      edgeIds: ["musewiki-domain"],
      note: "只含 2021-12-05 的域名和 URL 变更。2026-05-04 的服务器 OS 迁移是下一条「后续运维」，不在这个标签里。"
    },
    {
      id: "tag-release",
      kind: "tag",
      label: "后续发行",
      relationType: "后续发行",
      edgeIds: ["yoa-3868-2023", "yoa-3868-2025", "yoa-3902-2023", "yoa-3902-2025"],
      note: "四条边按曲目和年份分开。没有把两首曲子、两次发行、调音软件、上传器或曲库画成一个节点。"
    }
  ];

  var boundaries = [
    "不是旧曲库迁移。上传器装机和两次使用迹象的终点是作品上传器，不画迁移边。2006-07-29 帖里保存服务器写成 infoseek。",
    "避难所作品集是否打包发布：未证实，没有箭头。",
    "原站曲库是否迁入避难所：未证实，没有箭头。",
    "2006 年 12 月的讨论没有复验上传成功。",
    "2007-03-11「一応公開。」公开测试的是 FLKEDIT 编辑器，不是上传器。来源：" + FLK.url,
    "建站动机与 GeoCities 入口分开。博文不充当入口来源；mixi 公告不充当建站动机来源。",
    "MuseWiki 的同站换域只到 2021-12-05 的 URL 公告。2026-05-04 的服务器 OS 迁移另列，不并成一次搬家，也与 FlontDoor 无继承关系。",
    "yoa 的后续发行没有做音频比对，原 MIDI 未取得。调音软件、上传器、曲库整体都不是这些边的终点。"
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

  function defaultAccess(status) {
    if (status === "已验证文件") return "已验证文件。本体已核对规格或哈希；本页不托管文件。";
    if (status === "仅有目录/跳转") return "只存目录或跳转。没有文件本体，不能升格。";
    if (status === "查询受阻") return "访问受阻。公开查询被拒绝或受限，不能写成确定没有。";
    if (status === "尚未证实") return "未核实。现有材料还不能支撑这条主张。";
    if (status === "当年公告") return "正文可读。读到的是公告或公开页原文，不等于文件仍可下载，也不等于做过音频比对。";
    if (status === "使用迹象") return "正文可读。讨论正文可核对，不是复验成功。";
    return "未核实。这条状态不在页面枚举里，按原文显示，不升格。";
  }

  function itemById(id) {
    var i;
    for (i = 0; i < nodes.length; i++) if (nodes[i].id === id) return nodes[i];
    for (i = 0; i < edges.length; i++) if (edges[i].id === id) return edges[i];
    for (i = 0; i < tags.length; i++) if (tags[i].id === id) return tags[i];
    return null;
  }

  function appendSources(parent, sources) {
    parent.appendChild(el("h4", { text: "来源" }));
    var list = el("ul", { className: "graph-sources" });
    (sources || []).forEach(function (src) {
      var li = el("li");
      if (isHttp(src.url)) {
        li.appendChild(
          el("a", {
            href: src.url.trim(),
            target: "_blank",
            rel: "noopener noreferrer",
            text: src.label
          })
        );
      } else {
        li.textContent = src.label + "（无公开 http(s) 链接）";
      }
      list.appendChild(li);
    });
    if (!sources || !sources.length) {
      list.appendChild(el("li", { text: "（无公开 URL）" }));
    }
    parent.appendChild(list);
  }

  function appendEdgeFacts(parent, edge) {
    var block = el("div", { className: "relation-fact" });
    block.appendChild(
      el("p", {
        className: "graph-route",
        text: edge.from + " → " + edge.label + " → " + edge.to
      })
    );
    block.appendChild(el("p", { text: "依据：" + edge.line }));
    block.appendChild(el("p", { text: "日期：" + edge.date }));
    block.appendChild(el("p", { text: "边界：" + edge.cannot }));
    block.appendChild(el("p", { text: "核验状态：" + (edge.status || "") }));
    block.appendChild(
      el("p", { text: "可读性：" + (edge.accessNote || defaultAccess(edge.status)) })
    );
    appendSources(block, edge.sources);
    parent.appendChild(block);
  }

  function showCard(item, opts) {
    var card = $("graph-card");
    if (!card || !item) return;
    card.textContent = "";
    var heading = item.kind === "node" ? item.name : item.label;
    card.appendChild(el("h3", { text: heading, id: "graph-card-title", tabindex: "-1" }));

    if (item.kind === "tag") {
      card.appendChild(el("p", { text: item.note }));
      (item.edgeIds || []).forEach(function (id) {
        var edge = itemById(id);
        if (edge) appendEdgeFacts(card, edge);
      });
    } else if (item.kind === "edge") {
      appendEdgeFacts(card, item);
      if (item.can) {
        card.appendChild(el("h4", { text: "它能证明什么" }));
        card.appendChild(el("p", { text: item.can }));
      }
    } else {
      if (item.marks) {
        var marks = el("ul", { className: "graph-marks" });
        item.marks.forEach(function (mark) {
          marks.appendChild(el("li", { text: mark }));
        });
        card.appendChild(marks);
      }
      card.appendChild(el("p", { text: "日期：" + item.date }));
      card.appendChild(el("p", { text: "核验状态：" + (item.status || "") }));
      card.appendChild(
        el("p", { text: "可读性：" + (item.accessNote || defaultAccess(item.status)) })
      );
      appendSources(card, item.sources);
      card.appendChild(el("h4", { text: "它能证明什么" }));
      card.appendChild(el("p", { text: item.can }));
      card.appendChild(el("h4", { text: "它不能证明什么" }));
      card.appendChild(el("p", { text: item.cannot }));
    }

    var live = $("graph-live");
    if (live) {
      if (item.kind === "edge") {
        live.textContent =
          item.relationType +
          "，" +
          item.label +
          "。起点 " +
          item.from +
          "，终点 " +
          item.to +
          "。日期 " +
          item.date +
          "。";
      } else if (item.kind === "tag") {
        live.textContent = "标签 " + item.label + "。下面是分开的边，没有合并成一条箭头。";
      } else {
        live.textContent = item.name;
      }
    }

    ["#graph-board button", "#graph-relation-list button", "#relation-tags button"].forEach(
      function (selector) {
        var buttons = document.querySelectorAll(selector);
        Array.prototype.forEach.call(buttons, function (btn) {
          var id = btn.getAttribute("data-graph-id");
          var on =
            id === item.id ||
            (item.kind === "tag" && item.edgeIds && item.edgeIds.indexOf(id) !== -1);
          btn.setAttribute("aria-pressed", on ? "true" : "false");
          btn.classList.toggle("is-selected", on);
        });
      }
    );

    if (opts && opts.scroll && card.scrollIntoView) {
      card.scrollIntoView({ block: "nearest" });
    }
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
      showCard(item, { scroll: true });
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

  function addTriple(board, label, fromId, edgeId, toId) {
    var row = addRow(board, label);
    addButton(row, itemById(fromId), "graph-node");
    addButton(row, itemById(edgeId), "graph-edge");
    addButton(row, itemById(toId), "graph-node");
  }

  function bindArrows(buttons) {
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

  function renderTags() {
    var host = $("relation-tags");
    if (!host) return;
    host.textContent = "";
    tags.forEach(function (tag) {
      var btn = el("button", {
        type: "button",
        className: "relation-tag",
        "data-graph-id": tag.id,
        text: tag.label
      });
      btn.setAttribute("aria-pressed", "false");
      btn.addEventListener("click", function () {
        showCard(tag, { scroll: true });
      });
      host.appendChild(btn);
    });
    bindArrows(Array.prototype.slice.call(host.querySelectorAll("button")));
  }

  function renderLines() {
    var ol = $("graph-relation-list");
    if (!ol) return;
    ol.textContent = "";
    edges.forEach(function (edge) {
      var li = el("li");
      var btn = el("button", {
        type: "button",
        className: "relation-line",
        "data-graph-id": edge.id
      });
      btn.setAttribute("aria-pressed", "false");
      var tagText =
        edge.relationType && edge.relationType !== edge.label
          ? edge.relationType + " · " + edge.label
          : edge.label;
      btn.appendChild(el("span", { className: "relation-line-label", text: tagText }));
      btn.appendChild(
        el("span", {
          className: "relation-line-route",
          text: edge.from + " → " + edge.label + " → " + edge.to
        })
      );
      btn.appendChild(
        el("span", {
          className: "relation-line-meta",
          text: edge.date + "。依据：" + edge.line
        })
      );
      btn.addEventListener("click", function () {
        showCard(edge, { scroll: true });
      });
      li.appendChild(btn);
      ol.appendChild(li);
    });
    bindArrows(Array.prototype.slice.call(ol.querySelectorAll("button")));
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

    addTriple(board, "建站动机 · 只用来源 2006-06-30 博文", "fd", "why", "bbs");
    addTriple(board, "GeoCities 入口 · 只用来源 mixi 公告", "mixi", "entrance", "geo");

    var up = addRow(board, "上传器 · 装机与使用迹象按日期单列");
    up.appendChild(el("p", { className: "graph-row-anchor", text: "起点是上方的掲示板" }));
    var edgesHost = el("div", { className: "graph-edges" });
    ["upload", "use-cap", "use-page"].forEach(function (id) {
      addButton(edgesHost, itemById(id), "graph-edge");
    });
    up.appendChild(edgesHost);
    addButton(up, itemById("up"), "graph-node");

    addTriple(board, "同站换域 · MuseWiki 2021-12-05，不含服务器 OS", "mw-from", "musewiki-domain", "mw-to");
    addTriple(board, "后续运维 · 与换域不是同一条边", "mw-os-from", "musewiki-os", "mw-os-to");
    addTriple(board, "后续发行 · No.3868 → 2023", "yoa-3868", "yoa-3868-2023", "yoa-2023");
    addTriple(board, "后续发行 · No.3868 → 2025", "yoa-3868", "yoa-3868-2025", "yoa-2025");
    addTriple(board, "后续发行 · No.3902 → 2023", "yoa-3902", "yoa-3902-2023", "yoa-2023");
    addTriple(board, "后续发行 · No.3902 → 2025", "yoa-3902", "yoa-3902-2025", "yoa-2025");

    bindArrows(Array.prototype.slice.call(board.querySelectorAll("button")));

    var visual = $("graph-visual");
    if (visual && window.matchMedia("(min-width: 860px)").matches) {
      visual.open = true;
    }

    renderTags();
    renderLines();
    renderBoundary();
    showCard(itemById("why"));
  }

  function showRelation(id) {
    var item = itemById(id);
    if (!item) return;
    var visual = $("graph-visual");
    if (visual) visual.open = true;
    showCard(item, { scroll: true });
    var title = $("graph-card-title");
    if (title && title.focus) title.focus();
  }

  window.JIAPU_GRAPH = { nodes: nodes, edges: edges, tags: tags };
  window.JIAPU_SHOW_RELATION = showRelation;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", render);
  } else {
    render();
  }
})();
