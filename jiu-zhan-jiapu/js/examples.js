/**
 * 只读示例。页面直接使用这里的数据，搜索不请求网络。
 * exports/ 里的同名 JSON 是可导入副本（schemaVersion 0.1.0），不含下面的 entries。
 * entries 只给索引和关系详情用，不写入 schema，也不改 schemaVersion。
 */
(function () {
  "use strict";

  var USERLIST =
    "https://web.archive.org/web/20051227105439id_/http://www.rukaf.net:80/flontdoor/lib.cgi?action=userlist";
  var CATALOGUE =
    "https://web.archive.org/web/20051109031203id_/http://www.rukaf.net/flontdoor/lib.cgi?action=filelist_order";
  var GETFILE_3868 =
    "https://web.archive.org/web/20050507150432id_/http://www.rukaf.net:80/flontdoor/lib.cgi?action=getfile&number=3868&type=midi";
  var BOOTH_2023 = "https://booth.pm/ja/items/4721179";
  var BOOTH_2025 = "https://booth.pm/ja/items/7441917";
  var AUTHOR_2025 = "https://raymaykikou.com/works/bwcd2502.html";

  window.JIAPU_EXAMPLES = [
    {
      entries: [
        {
          evidenceId: "ev-musewiki-url-2021-12-05",
          relationEdgeId: "musewiki-domain"
        },
        {
          evidenceId: "ev-musewiki-server-2026-05-04",
          relationEdgeId: "musewiki-os"
        },
        {
          evidenceId: "ev-musewiki-kato-side",
          boundary:
            "公开页可读，但不能证明 Wiki 页面或曲目原样迁入。不是迁址主证据，没有箭头。"
        }
      ],
      payload: {
        schemaVersion: "0.1.0",
        exportedAt: "2026-12-08T04:44:30.837Z",
        timezoneNote:
          "Asia/Shanghai (UTC+8)；事件日按站方自述；本卡未另记 Wayback 捕获时间。",
        kind: "custom-site",
        site: {
          id: "site-musewiki-20261208",
          name: "MuseWiki",
          summary:
            "日本 Muse 软体社群 Wiki。站方把 2021-12-05 域名／URL 变更与 2026-05-04 服务器 OS 迁移分开公告；与 FlontDoor 无继承关系。站点延续不等于全部页面和曲目原样迁入。",
          isTestSample: false,
          unverified: false,
          createdAt: "2026-12-08T04:44:00.000Z",
          updatedAt: "2026-12-08T04:44:00.000Z"
        },
        evidence: [
          {
            id: "ev-musewiki-url-2021-12-05",
            title: "URL変更(2021/12/05)",
            claim:
              "站方公告：因お名前.COM DDNS 将结束，改用 CNAME 并迁移到 https://www.musewiki.net/MuseWiki/；同时 DNS 迁至 Azure DNS。",
            status: "当年公告",
            source: "https://www.musewiki.net/MuseWiki/",
            dateType: "event",
            eventDate: "2021-12-05",
            snapshotTime: null,
            queryTime: "2026-12-08 Asia/Shanghai；FrontPage お知らせ正文可读"
          },
          {
            id: "ev-musewiki-server-2026-05-04",
            title: "サーバー移行(2026/5/4)",
            claim:
              "站方公告：服务器 OS 从 Windows Server 2016 迁移到 Windows Server 2025。与 2021 域名变更是不同事件。",
            status: "当年公告",
            source: "https://www.musewiki.net/MuseWiki/",
            dateType: "event",
            eventDate: "2026-05-04",
            snapshotTime: null,
            queryTime: "2026-12-08 Asia/Shanghai；FrontPage お知らせ正文可读"
          },
          {
            id: "ev-musewiki-kato-side",
            title: "Muse 项目公开活动页（旁证）",
            claim:
              "https://kato.chobi.net/muse/ 仍可打开，介绍 Muse 软体与试听；可核对项目后续公开活动，不能证明 Wiki 全部页面／曲目原样迁入。",
            status: "尚未证实",
            source: "https://kato.chobi.net/muse/",
            dateType: "query",
            eventDate: null,
            snapshotTime: null,
            queryTime: "2026-12-08 Asia/Shanghai；公开页可读"
          }
        ]
      }
    },
    {
      entries: [
        {
          evidenceId: "ev-yoa-3868-catalog",
          author: "yoa",
          account: "ewyn",
          workTitle: "Cloudy Window",
          number: "3868",
          boundary:
            "曲库快照不是 MIDI 本体。既有回放里 getfile 跳到 cloudy.mid 后为 404。账号 ewyn 来自作者目录，不是这条曲库快照本身。",
          extraSources: [
            { label: "作者目录：账号 ewyn 的显示名是 yoa", url: USERLIST },
            {
              label: "既有回放：No.3868 getfile 跳到 cloudy.mid（终点 404）",
              url: GETFILE_3868
            }
          ]
        },
        {
          evidenceId: "ev-yoa-3902-catalog",
          author: "yoa",
          account: "ewyn",
          workTitle: "週休５日",
          number: "3902",
          boundary:
            "曲库快照不是 MIDI 本体。No.3902 的原 MIDI 在既有记录里仍未定位，本卡没有新检索到文件。",
          extraSources: [
            { label: "作者目录：账号 ewyn 的显示名是 yoa", url: USERLIST }
          ]
        },
        {
          evidenceId: "ev-yoa-ewyn-userlist",
          author: "yoa",
          account: "ewyn",
          workTitle: "",
          number: "",
          boundary: "只对照显示名和账号，不证明任何一首的 MIDI 还在。"
        },
        {
          evidenceId: "ev-yoa-3868-2023",
          author: "yoa",
          account: "ewyn",
          workTitle: "Cloudy Window",
          number: "3868",
          relationEdgeId: "yoa-3868-2023",
          extraSources: [
            { label: "作者目录：账号 ewyn 的显示名是 yoa", url: USERLIST }
          ]
        },
        {
          evidenceId: "ev-yoa-3902-2023",
          author: "yoa",
          account: "ewyn",
          workTitle: "週休５日",
          number: "3902",
          relationEdgeId: "yoa-3902-2023",
          extraSources: [
            { label: "作者目录：账号 ewyn 的显示名是 yoa", url: USERLIST }
          ]
        },
        {
          evidenceId: "ev-yoa-3868-2025",
          author: "yoa",
          account: "ewyn",
          workTitle: "Cloudy Window",
          number: "3868",
          relationEdgeId: "yoa-3868-2025",
          extraSources: [
            {
              label: "BOOTH 商品公開日時 2025年10月26日 19時14分",
              url: BOOTH_2025
            },
            { label: "作者目录：账号 ewyn 的显示名是 yoa", url: USERLIST }
          ]
        },
        {
          evidenceId: "ev-yoa-3902-2025",
          author: "yoa",
          account: "ewyn",
          workTitle: "週休５日",
          number: "3902",
          relationEdgeId: "yoa-3902-2025",
          extraSources: [
            {
              label: "BOOTH 商品公開日時 2025年10月26日 19時14分",
              url: BOOTH_2025
            },
            { label: "作者目录：账号 ewyn 的显示名是 yoa", url: USERLIST }
          ]
        }
      ],
      payload: {
        schemaVersion: "0.1.0",
        exportedAt: "2026-12-08T05:20:00.000Z",
        timezoneNote:
          "Asia/Shanghai (UTC+8)。曲库快照时刻沿用 Wayback UTC。商品公開日時按公开页原文，不另换算。未做音频比对。",
        kind: "custom-site",
        site: {
          id: "site-yoa-ewyn-20261208",
          name: "yoa（账号 ewyn）",
          summary:
            "FlontDoor 曲库里署名 yoa、账号 ewyn 的 No.3868《Cloudy Window》与 No.3902《週休５日》，以及 2023、2025 公开页上的后续发行记录。未做音频比对，原 MIDI 未取得。不是调音软件、上传器或曲库整体。",
          isTestSample: false,
          unverified: false,
          createdAt: "2026-12-08T05:20:00.000Z",
          updatedAt: "2026-12-08T05:20:00.000Z"
        },
        evidence: [
          {
            id: "ev-yoa-3868-catalog",
            title: "No.3868 Cloudy Window（曲库条目）",
            claim:
              "2005-11-09 的曲库快照收录 No.3868《Cloudy Window》，署名 yoa；这份快照没有 MIDI 本体。",
            status: "仅有目录/跳转",
            source: CATALOGUE,
            dateType: "snapshot",
            eventDate: null,
            snapshotTime: "2005-11-09 03:12:03 UTC",
            queryTime: "原 MIDI 未取得；既有回放 getfile 终点 cloudy.mid 为 404"
          },
          {
            id: "ev-yoa-3902-catalog",
            title: "No.3902 週休５日（曲库条目）",
            claim:
              "2005-11-09 的曲库快照收录 No.3902《週休５日》，署名 yoa；这份快照没有 MIDI 本体。",
            status: "仅有目录/跳转",
            source: CATALOGUE,
            dateType: "snapshot",
            eventDate: null,
            snapshotTime: "2005-11-09 03:12:03 UTC",
            queryTime: "原 MIDI 在既有记录中未定位；本卡没有新取得文件"
          },
          {
            id: "ev-yoa-ewyn-userlist",
            title: "作者目录：账号 ewyn 的显示名是 yoa",
            claim:
              "2005-12-27 的作者目录把账号 ewyn 的显示名记为 yoa，只对照署名，不包含曲目文件。",
            status: "仅有目录/跳转",
            source: USERLIST,
            dateType: "snapshot",
            eventDate: null,
            snapshotTime: "2005-12-27 10:54:39 UTC",
            queryTime: null
          },
          {
            id: "ev-yoa-3868-2023",
            title: "No.3868 后续发行：《曇雲》2023",
            claim:
              "《曇雲》公开页把 No.3868 列为 CD 限定附加曲第 9 首 Cloudy Window (instrumental / long WIP)，署名 yoa a.k.a. うしろぎよあ (dawn-system)；未做音频比对，原 MIDI 未取得。",
            status: "当年公告",
            source: BOOTH_2023,
            dateType: "event",
            eventDate: "2023-04-29",
            snapshotTime: null,
            queryTime:
              "商品公開日時 2023年4月29日 10時19分。致谢写有 FlontDoor / MIDIFlick 与 FlontDoor避難所，没有写到这个编号。未验证播放。"
          },
          {
            id: "ev-yoa-3902-2023",
            title: "No.3902 后续发行：《曇雲》2023",
            claim:
              "《曇雲》公开页把 No.3902 列为 CD 限定附加曲第 11 首 週休５日 (piano solo version)，署名 yoa a.k.a. うしろぎよあ (dawn-system)；未做音频比对，原 MIDI 未取得。",
            status: "当年公告",
            source: BOOTH_2023,
            dateType: "event",
            eventDate: "2023-04-29",
            snapshotTime: null,
            queryTime:
              "商品公開日時 2023年4月29日 10時19分。致谢没有写到这个编号。未验证播放。"
          },
          {
            id: "ev-yoa-3868-2025",
            title: "No.3868 后续发行：追想曲 2025",
            claim:
              "作者曲目页把 No.3868 写作 Cloudy Window ～曇った窓ガラス～，全角空格后为 (2025 airbrushed)，署名为 yoa feat. Protects-AI/2GENOM.；未做音频比对，原 MIDI 未取得。",
            status: "当年公告",
            source: AUTHOR_2025,
            dateType: "event",
            eventDate: "2025-10-26",
            snapshotTime: null,
            queryTime:
              "商品公開日時在 BOOTH 7441917：2025年10月26日 19時14分。这一页未见 FlontDoor 致谢。未验证播放。"
          },
          {
            id: "ev-yoa-3902-2025",
            title: "No.3902 后续发行：追想曲 2025",
            claim:
              "作者曲目页把 No.3902 写作 週休５日 (20年後），署名为 yoa feat. 花隈千冬；未做音频比对，原 MIDI 未取得。",
            status: "当年公告",
            source: AUTHOR_2025,
            dateType: "event",
            eventDate: "2025-10-26",
            snapshotTime: null,
            queryTime:
              "商品公開日時在 BOOTH 7441917：2025年10月26日 19時14分。这一页未见 FlontDoor 致谢。未验证播放。"
          }
        ]
      }
    }
  ];
})();
