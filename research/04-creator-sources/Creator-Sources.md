# 第四轮 · 投稿者与后续发布

本轮从 FlontDoor 的旧作者目录出发，将 **11 条作品记录**与作者回忆、后续发行、文件入口或公开视频交叉核对。已有的《悲しみの棲む森》存档独立记录于[第一轮调查](../01-investigation/Investigation.md)。

## 作者目录

[L1-实体可验证] 2005 年 12 月 27 日的原站作者目录可读。从作者页链接的 `command` 和链接文字提取了 **412 个不同的账号 ID**。本轮用到的映射包括 `gar-bi` 对应 カルビ、`eca` 对应 eca、`ecalain` 对应 雨中工房、`WALTROT` 对应 遠いそらの雨，以及 `ewyn` 对应 yoa。历史显示名及原始作者页地址见 CSV。[原站作者目录][author-directory] · [作者索引 CSV](evidence/authors-2005.csv)

[L1-实体可验证] `WALTROT` 与 `gar-bi` 的个别作者页也成功回放，实际捕获时间均为 2003 年。其余三个账号的逐页查询未找到对应回放，此处的映射依据 2005 年整页目录。[遠いそらの雨作者页][waltrot] · [カルビ作者页][garbi]

## 作品关联和保存状态

| 原站记录 | 发现 | 证据 |
|---|---|---|
| No. 2497、3572 · カルビ | [L1-实体可验证] 原站列出早期 **Midnight hospital** 和同名改编版 **Midnight hospital ―眠れぬ夜―**。作者站也说明后者重制自 FlontDoor 企划投稿。[L5-未检索到] 作者站列出的 MIDI、MP3 均返回 404，精确 CDX 也没有条目。 | [2005 年原站曲库][catalogue] · [作者曲目表][kalbi] |
| No. 3698、3699、3987 · eca、雨中工房、遠いそらの雨 | [L1-实体可验证] 曲库保留 **chrysalis → chrysalisys → chrysalisyth** 三条记录，并注明 3987 改编自 3699。合作者的博文叙述了原曲、合作和后来编曲的过程。后两条的作者视频返回了标题和频道一致的公开 YouTube 元数据。[L5-未检索到] 三条原站 MIDI 的精确 CDX 均为空。 | [合作者说明][chrysalis] · [chrysalisys 视频][yt-chrysalisys] · [chrysalisyth 视频][yt-chrysalisyth] |
| No. 3846 · 遠いそらの雨 | [L1-实体可验证] 原站名为 **marginal dream/reprise;世界の終りの静かな呼吸**。2023 年博文以相同的日文标题介绍其 2005 年 MIDIFlick 作品，并嵌入可核验的视频条目。[L2-元数据留存] 2005 年 CGI 跳转到 `waltrot00.mid`。该路径后来回放为 **HTTP 200 的域名停放页**。 | [作者博文][breath] · [视频条目][yt-breath] · [原站下载跳转][walt-download] |
| No. 3868、3902、3965、3992、4031 · yoa | [L1-实体可验证] 作者的《曇雲》曲目表与原站对应到 **Cloudy Window**、**週休５日**、**星降夜話**、**SeaSideHouse-Doll-** 和 **蜻蛉**。后续发行继续列出前两首的周年版本。[L2-元数据留存] No. 3868 和 3992 的原站 CGI 保留了 `cloudy.mid` 和 `sshd_long.mid` 的重定向，目标回放均为 404。 | [《曇雲》发行页][yoa] · [后续发行页][yoa-later] · [Cloudy Window CGI][cloudy] · [SeaSideHouse-Doll- CGI][sshd] |

[L1-实体可验证] 三个视频以作者博文中的嵌入 ID 和 YouTube oEmbed 返回的标题、频道相互核对。此处验收对象为公开条目与来源，未取得原始 MIDI 字节。[视频证据 JSON](evidence/video-entries.json)

[L5-未检索到] 本轮下载核验没有取得上述作品的新 SMF。原站 CGI 的 `200` 和 `302` 已逐项检查响应类型和终点。按已见账号和文件名组合的 `user/` 路径查询作为候选验证，三条精确 CDX 均为空。原作者 Dropbox 文件、历史目录与相关域名路径均在日志中列明。[HTTP 日志](evidence/http-probes.jsonl) · [公开检索式](evidence/search-queries.jsonl)

## 复跑作者索引

先在本地保存[作者目录原始响应][author-directory]为 `authors.html`。目录为 CP932 兼容编码。

~~~sh
python3 author_index.py authors.html \
  'http://www.rukaf.net:80/flontdoor/lib.cgi?action=userlist' > authors-2005.csv
~~~

[作品对照 CSV](evidence/reconciled-works.csv)保留原站快照时间、作品编号、曲名、旧署名、后续链接和原文件状态。复查涉及 60 条 HTTP 请求和 42 条公开检索式。现代版本由作者页面或发行方链接提供。

[author-directory]: https://web.archive.org/web/20051227105439id_/http://www.rukaf.net:80/flontdoor/lib.cgi?action=userlist
[waltrot]: https://web.archive.org/web/20030425100241id_/http://www.rukaf.net/flontdoor/lib.cgi?action=userlist_userpage&command=WALTROT&return=lib.cgi?action=userlist
[garbi]: https://web.archive.org/web/20030428212715id_/http://www.rukaf.net/flontdoor/lib.cgi?action=userlist_userpage&command=gar-bi&return=lib.cgi?action=userlist
[catalogue]: https://web.archive.org/web/20051109031203id_/http://www.rukaf.net/flontdoor/lib.cgi?action=filelist_order
[kalbi]: https://sites.google.com/site/emonagikalbi/music
[chrysalis]: https://chrysalisys.hatenablog.com/entry/2023/09/08/010957
[yt-chrysalisys]: https://www.youtube.com/watch?v=4NCDO-TShZA
[yt-chrysalisyth]: https://www.youtube.com/watch?v=vcm3YvCG1Mk
[breath]: https://water-sky.hatenablog.jp/entry/2023/03/02/181345
[yt-breath]: https://www.youtube.com/watch?v=HIGHONxc7Fw
[walt-download]: https://web.archive.org/web/20050505151446id_/http://www.rukaf.net:80/flontdoor/lib.cgi?action=getfile&number=3846&type=midi
[yoa]: https://booth.pm/ja/items/4721179
[yoa-later]: https://booth.pm/ja/items/7441917
[cloudy]: https://web.archive.org/web/20050507150432id_/http://www.rukaf.net:80/flontdoor/lib.cgi?action=getfile&number=3868&type=midi
[sshd]: https://web.archive.org/web/20051109081300id_/http://www.rukaf.net:80/flontdoor/lib.cgi?action=getfile&number=3992&type=midi
