/**
 * 旧站家谱 V0.1 — 内置种子数据（只读首发证据）
 * schemaVersion 与导出 JSON 共用。
 */
window.JIAPU_SEED = {
  schemaVersion: "0.1.0",
  generatedAt: "2026-12-07T09:43:00+08:00",
  timezoneNote: "Asia/Shanghai (UTC+8)；快照时间若来自 Wayback 会另注 UTC。",
  officialClose:
    "FlontDoor 原站中断后，避难所延续了社群交流。2006 年 7 月，管理者公告作品上传器已基本完成安装和测试；12 月的讨论留下了使用迹象，但没有复验上传成功。2007 年公告公开测试的是 FLKEDIT 编辑器，不是上传器。避难所作品集是否打包发布、原站曲库是否迁入，均未证实。",
  site: {
    id: "flontdoor",
    name: "FlontDoor",
    kind: "built-in",
    summary:
      "2000 年代日本 MIDI 投稿站。原站中断后出现「避难所」；本页记录的是证据链，不是整库找回声明。",
    unanswered: [
      "避难所作品集是否曾打包发布？",
      "原站旧曲库是否迁入避难所？",
      "No.178 的 MIDI 本体是否仍存在于某份私有 ARC？"
    ]
  },
  timeline: [
    {
      id: "tl-2006-06-30",
      dateDisplay: "2006-06-30",
      dateType: "event",
      title: "开设避难所，邀请用户去留言板",
      claim:
        "原站中断后，建站者开设避难所，并号召用户到避难所掲示板继续交流。",
      whatHappenedThen: "当年公告：避难所成立，重点是社群接续（留言板）。",
      whatVerifiableNow: "建站者博文正文仍可读（或经存档可读）。",
      status: "当年公告",
      unproven: ["未写曲库已迁入", "未写上传器已上线"],
      sources: [
        {
          label: "建站者博文 2006-06-30",
          url: "https://blog.livedoor.jp/dtm_0714/archives/50517192.html"
        }
      ]
    },
    {
      id: "tl-2006-07-19",
      dateDisplay: "July 19, 2006",
      dateType: "event",
      title: "2006-07-19｜靠听音色作曲的人，问起了旧教程",
      claim:
        "使用者在留言里互相教 MIDIFlick 怎么用。这不证明旧曲库迁移，也不是新找回的 MIDI。",
      status: "留言互教",
      openable: true,
      whatHappenedThen:
        "这些留言写在 June 30, 2006 的博文《FlontDoor》下面（Posted by dtm_0714 at 00:20）。日期和时间都按页面原文，不换算时区。\n\n" +
        "页面上看得到的来回：July 18, 2006 13:05，muracchi 问「音色ファイル日本語化パッチもどき」和「MIDIFlick虎の巻(違)」是什么。July 19, 2006 03:45，葉月まっつん 做出说明，并写下 http://web.archive.org/web/20050307043505/www.ismusic.ne.jp/dtm714/mf/es2.html 。July 19, 2006 22:57，muracchi 回复。July 22, 2006 13:34 与 July 22, 2006 15:58，两人把说明和一句「参考にさせていただきます」留在同一串留言里。\n\n" +
        "第一人称，不能当成别人的复核：葉月まっつん 在 July 19, 2006 03:45 写道，音色补丁是「元々英語で表記されている楽器名を日本語に書き換えただけのものです」，并且是「systemフォルダのsystem.iniをいじっただけ」。虎之卷则是「あまり使えそうにないMIDIFlick＋MIDI作成の小技集みたいな感じでして、ここがブログオンリーになる以前に掲載していたものです」，内容包括「ピッチベンドセンスや、それを用いた似非エスニックリズムセットの作り方」。muracchi 在 July 19, 2006 22:57 写道：「まずFlickで音色を聴いてみて、それから直感で作曲してる」；又写道「サンプルファイルを参照しながら読ませていただきました」「凄く参考になりました☆」，并说「ピッチベンドセンス」没有写在 Flick 的手册里。\n\n" +
        "July 22, 2006 13:34，葉月まっつん 写道「エクスクルーシブメッセージ」MIDIFlick 没有对应，并在留言里放了另一个网址。本卡不把那个网址当作已打开的来源。",
      whatVerifiableNow:
        "留言来自文章页全文：http://blog.livedoor.jp/dtm_0714/archives/50517192.html 返回的页面写着 Comments(7)，七条留言都在这篇文章正文里。\n\n" +
        "教程正文已打开：同一条 July 19, 2006 03:45 留言里的存档地址，页标题为「葉月隊分隊MIDI科→MIDIFlick」，正文是「やってきました4回目です」，讲用ピッチベンド做铜锣式节奏，并有指向 flk/es.flk 的相对链接。页脚写 FILE ARCHIVED ON 04:35:05 Mar 07, 2005。\n\n" +
        "样例文件头已打开，未播放：跟随 flk/es.flk 后，实际读到的是 Wayback 捕获 20050307053849，开头为 MFLK; 与 Version=MIDIFlick  Ver 2.06。本页不保存该文件。同页插图 es2.jpg 在捕获 20050307043505 返回 404，正文文字仍然可读。\n\n" +
        "July 19, 2006 22:57 的「凄く参考になりました」是当天的自述，不是这次的播放核对。",
      canProve:
        "能证明的只有：使用者在这篇博文的留言里互相教 MIDIFlick 怎么用。教的内容包括英文乐器名被改写成日文的补丁是什么、旧教程的存档地址，以及 muracchi 自称先听音色再靠直觉作曲，并称对照样例读过教程后觉得有帮助。",
      cannotProve: [
        "不证明旧曲库迁移，也不证明避难所作品集已经打包。不能把这张卡画成迁移关系，也不能把 7 月安装或 12 月使用迹象改画成迁移。",
        "不是新找回的 MIDI。样例文件头这次能读到，只说明存档里有这个 FLK 文本的开头；本页不托管它，也不给 No.153、No.178 改状态。",
        "不证明今天可以按 2006 年的说法播放或听音色。自述停留在留言当天。",
        "不证明音色补丁文件今天还能下载。留言只描述它改写了乐器名、动过 system.ini。",
        "不证明 July 22, 2006 13:34 留言里的另一个网址今天打得开。这次没有打开它。"
      ],
      sources: [
        {
          role: "留言",
          label: "livedoor 博文《FlontDoor》留言（文章页全文）",
          url: "http://blog.livedoor.jp/dtm_0714/archives/50517192.html",
          note:
            "文章页全文，页面写 Comments(7)，七条留言都在这篇文章正文里。日期按页面：博文 June 30, 2006；相关留言 July 18 / 19 / 22, 2006。"
        },
        {
          role: "教程存档",
          label: "葉月まっつん在留言中写出的旧教程存档",
          url: "http://web.archive.org/web/20050307043505/www.ismusic.ne.jp/dtm714/mf/es2.html",
          note:
            "留言里写出的另一份材料。教程正文已打开（页脚 FILE ARCHIVED ON 04:35:05 Mar 07, 2005）。样例 flk/es.flk 的文件头在捕获 20050307053849 已打开，未播放，未收入本档案。"
        }
      ]
    },
    {
      id: "tl-2006-07-29",
      dateDisplay: "2006-07-29",
      dateType: "event",
      title: "上传器：征求意见 ∥ 安装测试大致完成",
      claim:
        "同日有两条并列记录：mixi 仍在征求作品上传器意见；论坛报告上传器安装与测试大致完成。二者不得互相覆盖。",
      whatHappenedThen:
        "管理者推进上传器；对外征求意见与对内装机测试同日出现。",
      whatVerifiableNow: "mixi 公告与したらばスレ正文均可核对措辞。",
      status: "当年公告",
      parallel: true,
      records: [
        {
          label: "mixi 公告",
          claim: "仍在征求作品上传器的意见；详情指向避难所掲示板。",
          status: "当年公告",
          source: {
            label: "mixi 公告 2006-07-29",
            url: "https://mixi.jp/view_bbs.pl?comm_id=542228&id=9031839"
          }
        },
        {
          label: "したらば掲示板",
          claim: "「アップローダーの設置とテストがだいたい完了しました」。",
          status: "当年公告",
          source: {
            label: "避難所作品集作成について",
            url: "https://jbbs.shitaraba.net/bbs/read.cgi/music/17197/1153145933/"
          }
        }
      ],
      unproven: ["本轮未取得上传器直链", "未亲自验证上传成功"],
      sources: [
        {
          label: "mixi 公告",
          url: "https://mixi.jp/view_bbs.pl?comm_id=542228&id=9031839"
        },
        {
          label: "避難所作品集作成について",
          url: "https://jbbs.shitaraba.net/bbs/read.cgi/music/17197/1153145933/"
        }
      ]
    },
    {
      id: "tl-2006-12",
      dateDisplay: "2006-12",
      dateType: "event",
      title: "使用迹象：超过 30 件会删旧作、分页故障",
      claim:
        "讨论提到容量与分页问题，属于上传器曾被使用的迹象；不等于已复验上传成功，也不等于作品集已打包发布或旧曲库已迁移。",
      whatHappenedThen: "论坛出现运维向发言（删旧作阈值、分页故障）。",
      whatVerifiableNow: "スレ正文仍可读；上传动作本身未在本调查中复验。",
      status: "使用迹象",
      unproven: [
        "未自行验证上传成功",
        "未见作品集打包发布证据",
        "未见旧曲库迁移证据"
      ],
      sources: [
        {
          label: "避難所作品集作成について（7 月与 12 月）",
          url: "https://jbbs.shitaraba.net/bbs/read.cgi/music/17197/1153145933/"
        }
      ]
    },
    {
      id: "tl-2007-03-11",
      dateDisplay: "2007-03-11",
      dateType: "event",
      title: "「一応公開。」= FLKEDIT 测试版，不是上传器",
      claim:
        "公告公开的是 MIDIFlick 用的 FLKEDIT 编辑器测试版。帖子证明曾有发布公告，不等于文件至今仍可下载。",
      whatHappenedThen: "作者发布 FLKEDIT 测试版公告。",
      whatVerifiableNow: "スレ正文仍可读；帖内无稳定下载直链。",
      status: "当年公告",
      unproven: ["文件是否仍可下载未知"],
      sources: [
        {
          label: "一応公開。",
          url: "https://jbbs.shitaraba.net/bbs/read.cgi/music/17197/1173615029/"
        }
      ]
    }
  ],
  works: [
    {
      id: "work-153",
      number: "No.153",
      title: "悲しみの棲む森",
      author: "mana",
      account: "rop",
      role: "已验证的对照样本（不是本轮新找回）",
      status: "已验证文件",
      file: {
        bytes: 13051,
        format: "SMF Format 1",
        tracks: 20,
        sha256:
          "7162c5a35de8824213fecfeac22990a219d6ec9809fd85620959ea54cb699bbc"
      },
      dates: {
        snapshotUtc: "2002-10-31T01:04:22Z",
        snapshotShanghai: "2002-10-31 09:04:22 Asia/Shanghai (UTC+8)",
        workDate: null,
        queryNote: "对照样本；本页不托管 MIDI 本体。"
      },
      evidence: [
        {
          title: "Wayback 直链 MIDI 快照",
          claim: "存档中可取得解包后的 MIDI；哈希与规格已核对。",
          status: "已验证文件",
          source:
            "https://web.archive.org/web/20021031010422id_/http://www.rukaf.net/flontdoor/user/rop/kanashii.mid",
          dateType: "snapshot",
          snapshotTime: "2002-10-31 01:04:22 UTC"
        }
      ],
      notes: [
        "页面不嵌入播放器、不附带 MIDI 二进制。",
        "与 No.178 对比：一侧有文件，一侧只有目录与跳转。"
      ]
    },
    {
      id: "work-178",
      number: "No.178",
      title: "夜のヒミツ基地",
      author: "mana",
      account: "rop",
      role: "有目录与下载跳转记录，本轮未取得 MIDI 本体",
      status: "仅有目录/跳转",
      file: null,
      dates: {
        snapshotUtc: null,
        snapshotShanghai: null,
        workPageSnapshot: "2002-11-21（作品页存档）",
        getfileSnapshot: "2002-07-24/25（getfile 302 存档）",
        queryNote: "私有 ARC 索引查询返回 401 → 查询受阻（不是「确定未入档」）。"
      },
      evidence: [
        {
          title: "作者站作品页存档",
          claim: "可核对曲名与作品页存在。",
          status: "仅有目录/跳转",
          source:
            "https://web.archive.org/web/20021121162245id_/http://olive.zero.ad.jp/cosmic_blue/kichi.html",
          dateType: "snapshot",
          snapshotTime: "2002-11-21"
        },
        {
          title: "getfile 302 → gztmp/kichi.mid",
          claim:
            "存档记录了跳转，Location 指向 gztmp/kichi.mid；这只说明跳转被存档，不说明 MIDI 本体被存档。",
          status: "仅有目录/跳转",
          source:
            "https://web.archive.org/web/20020724160530id_/http://www.rukaf.net/flontdoor/lib.cgi?action=getfile&number=178&type=midi",
          dateType: "snapshot",
          snapshotTime: "2002-07-24/25"
        },
        {
          title: "私有 ARC 索引",
          claim: "对应 ARC 索引标注 private，跟随下载得到 401。",
          status: "查询受阻",
          source: null,
          dateType: "query",
          queryTime: "2026-12-07 通宵排查（公开路径）"
        }
      ],
      notes: [
        "不加空播放器，不伪造哈希。",
        "断点保留：公开渠道未取得本体；私有 ARC 为查询受阻。"
      ]
    }
  ],
  statusLegend: [
    { id: "已验证文件", meaning: "文件本体已取得并完成规格/哈希核对。" },
    { id: "仅有目录/跳转", meaning: "能看到目录、作品页或下载跳转，但没有文件本体。" },
    { id: "查询受阻", meaning: "合法公开查询被拒绝或受限（如 401）；不能写成「确定没有」。" },
    { id: "尚未证实", meaning: "主张提出过，但缺少可复查的正文或文件。" },
    { id: "当年公告", meaning: "当年公开说过；证明的是公告本身，不等于现在仍可下载或复验。" },
    { id: "使用迹象", meaning: "运维/使用讨论侧面说明系统曾被用过；不等于已复验成功。" }
  ]
};
