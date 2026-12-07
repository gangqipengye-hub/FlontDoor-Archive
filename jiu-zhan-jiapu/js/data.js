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
