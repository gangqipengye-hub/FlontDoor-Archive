# FlontDoor 数字考古记录

调查日期 2026 年 12 月 6 日（北京时间）。档案抓取时刻均以 UTC 记录，历史网页内展示的本地时刻保留原样。

## 作品身份与时间线

| 证据等级 | 发现 | 来源 |
|---|---|---|
| [L1-实体可验证] | 《悲しみの棲む森》，作者署名 **mana**，FlontDoor 编号 **153**，原文件名 **kanashii.mid**。2001 年 12 月 25 日的作品目录已经列出该作。2003 年作品详情页再次列出曲名、署名、编号和文件主名。 | [2001 年作品目录][catalogue-2001] · [作品详情][detail] |
| [L1-实体可验证] | 2002 年 8 月的站内首页把显示名 **mana** 连到查询参数 `command=rop` 的作者页。2005 年作者页把同一作品列入 mana 名下，并给出个人站 **cosmic blue**。 | [FlontDoor 首页][flont-main] · [作者页][author] · [cosmic blue 首页][cosmic-home] |
| [L1-实体可验证] | 个人站目录的「作成日」为 **2001-09-17**（原文 `01/09/17`），风格写作「悲しい・幻想系」，建议音源 VSC/XG。FlontDoor 详情的「更新日」为「9月17日(月)21時46分」，页面省略年份及时间带。首发的准确时刻和 FlontDoor 自身的分类字段仍待查。 | [个人站曲目目录][cosmic-list] · [个人站作品页][cosmic-track] · [2002 年作品页][cosmic-track-early] · [FlontDoor 详情][detail] |
| [L1-实体可验证] | 创作用途是给朋友「ことり」的个人主页做 BGM，这是作者对作品用途的自述。2001 年作品目录同时保存了 SHIN 的《蒼》（No. 158），条目说明该曲受到 No. 153 启发。 | [作品详情][detail] · [2001 年作品目录][catalogue-2001] |
| [L5-未检索到] | 本轮未定位到能证明「ことり」网站实际播放此曲的网页，或有确切出处的游戏收录、后续转载。已执行的查询逐项见附带日志。 | `evidence/search-queries.jsonl` · `evidence/http-probes.jsonl` |

## 二进制核验

- [L1-实体可验证] 对已知直链实取成功。CDX 返回 2002-10-31 的三条捕获，时间为 **01:04:22、01:04:43、01:05:18 UTC**。三份实际响应逐字节相同，均为 **4,658 字节的 gzip**。解包后是 **13,051 字节的标准 MIDI**。CDX 的 Base32 SHA-1 与 gzip 响应一致。旧 HTTP 报文的 `Last-Modified` 和 gzip 头的 mtime 都记为 **2001-09-17 12:46:20 UTC**。 [Wayback 原始响应][sample] · [精确 CDX][sample-cdx]
- [L1-实体可验证] 解包后为 SMF Format 1、20 轨、480 PPQN。第 1 轨 tick 0 的 `FF 02` 在字节偏移 23，内容为 `6d 61 6e 61`（`mana`）。`FF 03` 在字节偏移 31，内容为 `94 df 82 b5 82 dd 82 cc 90 b1 82 de 90 58`，严格按 CP932 和 Shift_JIS 解码均得到「悲しみの棲む森」。第 2 轨记录 3 个 SysEx 初始化序列，逐字节输出见附带 JSON。 [Wayback 原始响应][sample] · [SMF 格式文档](https://midi.org/standard-midi-files)
- [L4-推断假设] 2001 年 9 月 17 日是星期一。若详情页时间采用 JST，服务器时间对应 **21:46:20 JST**，与网页的分钟值一致。两者支持同一时间段的文件修改／站内更新，投稿时刻仍缺独立字段。 [作品详情][detail] · [Wayback 原始响应][sample]
- [L2-元数据留存] CGI 下载入口已找到。2002 年 7 月 24 日的 `getfile&number=153&type=midi` 是到 `gztmp/kanashii.mid` 的归档跳转，目标回放返回 404。FLK 入口也留有重定向，目标 `gztmp/kanashii.flk` 的已见回放返回 404。2002 年 10 月 31 日依旧是本轮确认取得该 MIDI 字节的最早归档时间。 [2002 年 MIDI 下载跳转][midi-redirect] · [FLK 下载跳转][flk-redirect]
- [L2-元数据留存] cosmic blue 的作品页和菜单记录另一个 MIDI 路径，作品目录还链接两份 MP3 渲染（VSC、XG）。个人站 MIDI 的精确 CDX 只返回 2011 年 404，两条 MP3 原址的精确 CDX 均返回空数组。 [个人站作品页][cosmic-track] · [个人站曲目目录][cosmic-list]

| 校验对象 | SHA-256 |
|---|---|
| 4,658 字节 gzip 响应 | `efd18c6ececadab6b8314455413a45fa5c7afc1df2b80d4e0bf90f46addc9e1c` |
| 13,051 字节解包后 SMF | `7162c5a35de8824213fecfeac22990a219d6ec9809fd85620959ea54cb699bbc` |

CDX 中的 `length` 属于档案索引值。样本三条分别是 5,128、5,126、5,126，和 HTTP 响应体的 4,658 字节各有独立来源。三个响应的 `X-Archive-Src` 指向三个 ARC 记录来源，索引查询未得到 offset 或 filename 字段值；回应头原样记录于证据包的白名单字段中。

## 五个排查方向

### A. 网页档案与原站目录

- [L1-实体可验证] 2001 年 6 月 16 日的 rukaf.net 主站和 FlontDoor 框架首页可读。2002 年 `main.cgi` 自称 MIDIFlick 官方站，含作者页、作品目录、MIDI/FLK 与作品详情的公开路由。2006 年 6 月 26 日所见作品目录路径已回放为域名停放页，之后的首页快照也可见域名停放内容。该观测和社区的故障报告不能确定永久关站的精确日期。案卷原有的 2000-05-28 和约 56,000 首仍待同期原始来源独立验证。 [2001 年主站][root-first] · [2001 年 FlontDoor][fd-first] · [2002 年站内首页][flont-main] · [2006 年目录路径][fd-jun]
- [L1-实体可验证] 从三个可读作品目录实际提取 **278、657、1,932** 条带作品编号、曲名、作者的记录，跨快照按编号去重得 **2,358** 个编号。这是三次目录快照的统计，范围随作者删除、隐藏、目录版本和过滤变化。CSV 保留各自快照时间。 [2001 年目录][catalogue-2001] · [2002 年目录][catalogue-2002] · [2005 年目录][catalogue-2005]
- [L1-实体可验证] FlontDoor避難所的 2007、2008 年 Wayback 快照包含可读框架页，声明为非官方，并指向 `fd_top.html` 和 `fd_bottom.html`。同一 GeoCities 账户的 2006 年根页直接链接避难所。 [2007 年避难所][rescue-2007] · [2008 年避难所][rescue-2008] · [2006 年账户根页][geo-root-2006]
- [L5-未检索到] 两个框架子页精确 CDX 各只返回 2024 年的 301，尝试按 2007/2008 时间回放未得到当年子页内容。2015–2019 窗口中避难所 `index.html` 的已见条目为 404，其中一条带尾斜杠。Arquivo.pt 精确历史查询对原站主页和避难所首页均返回 0，标题全文查询也返回 0。 [避难所精确 CDX][rescue-cdx] · `evidence/http-probes.jsonl`
- **接口受限。** 多个 Wayback 前缀/主机查询收到 503 或读空超时，包括带 www、不带 www、`frontdoor`、`ru-kaf.net` 和三个 GeoCities 变体；已用精确 CDX 与链接逐级展开补取。WARP 公开索引检索没有有效命中，其站内入口直接请求返回 403；Archive.ph、Archive.is、Archive.today 的直接请求受 403/503 阻挡。通用搜索仅覆盖已收录网页。 [WARP 公开说明](https://warp.ndl.go.jp/en/info/help) · `evidence/http-probes.jsonl`
- [L3-第三方转述] Memento Time Travel 公共聚合器已停止服务；本轮请求其旧服务得到 503。 [Wikimedia 维护记录](https://phabricator.wikimedia.org/T407694)

### B. GeoCities 2018–2019 WARC

- [L1-实体可验证] Internet Archive 的集合标识是 `archiveteam_geocitiesjp`；实际 Advanced Search 返回 43 个集合成员。GeoCities URL 收集表里含 `xhqjs083` 根目录及 `music/blk_05_vbr.mp3`。在这份列表内未找到避难所子目录。GeoLog 的迁站表和 Archive Team 引用的 Sanqui 种子表中也未匹配该账号。 [Archive Team 项目][archive-team] · [IA 集合](https://archive.org/details/archiveteam_geocitiesjp) · [GeoCities URL 收集表](https://geo.98nx.jp/list.txt) · [GeoLog Project](https://thaliana.mydns.jp/GeoLog/)
- [L1-实体可验证] 下列两个分卷由 Wayback 回放的 `X-Archive-Src` 与 IA 文件清单交叉验证。2019 年捕获中的 MP3 是相同账户下的独立对象，对应本曲的证据仍缺。两个已定位分卷的 CDX sidecar 均返回 **401**，本轮未直接读取这些分卷的 WARC 字节。 [2018 年账户根页][geo-root-2018] · [2019 年账户 MP3 回放][geo-mp3]

| 已证实对象 | IA Item | WARC 文件 |
|---|---|---|
| 2018-11-10 账户根页 | [archiveteam_archivebot_go_20181110190002](https://archive.org/metadata/archiveteam_archivebot_go_20181110190002) | `urls-transfer.sh-geocities-patch.txt-inf-20181007-220131-31ges-00097.warc.gz` |
| 2019-03-31 账户下 `music/blk_05_vbr.mp3` | [archiveteam_archivebot_go_20190331110001](https://archive.org/metadata/archiveteam_archivebot_go_20190331110001) | `urls-transfer.sh-biglist.txt-inf-20190330-033748-aa63s-00001.warc.gz` |

- [L5-未检索到] `archive.org` 元数据对 `xhqjs083`、`flont_door`、`flontdoor`、`Flontdoor避難所`、`rukaf.net`、`MIDIFLICK` 返回 0。未定位确实装有 `flont_door/` 子目录的 Archive Team 分卷。集合分卷示例 `archiveteam_geocitiesjp_20181111195338` 的 `.cdx.idx` 直接访问也返回 401。 [示例分卷元数据](https://archive.org/metadata/archiveteam_geocitiesjp_20181111195338) · `evidence/http-probes.jsonl`

### C. 代码托管与游戏工程

- [L5-未检索到] GitHub 文件、仓库、Issues、Gist 的已执行查询里没有可信同源件。`kanashii.mid` 文件搜索的一个候选只是 `sukoshikanashii.mid` 的子串；检索 `flontdoor` 也返回过游戏脚本中的门音效名 `flontdooropen.mp3`。官网 `path:kanashii.mid` 要求登录。Gist 搜索页显示无匹配；Software Heritage 的原生 Origin API 返回 403。GitLab、Bitbucket、SourceForge、OSDN 实际只查了公开网页索引，未覆盖受登录保护的索引、未提交文件和二进制包内部。 `evidence/search-queries.jsonl` · `evidence/http-probes.jsonl`

### D. 社区与同好出版物

- [L3-第三方转述] 2004 年 Hatena 讨论链接了原站。2006 年 6 月 30 日的博客文和 mixi 社群说明均提到停摆和避难所；两处可能转述相同社群消息。之后的 FC2 镜像讨论指向 `ru-kaf.net/flontdoor/`，该历史链接的精确 CDX 返回空。 [Hatena 讨论](https://q.hatena.ne.jp/1099350647) · [停摆期间的博客](https://blog.livedoor.jp/dtm_0714/archives/50517192.html) · [mixi 社群](https://mixi.jp/view_community.pl?id=542228) · [FC2 讨论备份](https://music2chan.blog88.fc2.com/blog-entry-64.html)
- [L3-第三方转述] BOOTH《曇雲》的鸣谢同时列出 FlontDoor、MIDIFlick 和避难所。凪カルビ与 chrysalisys 的作品页记载了站内投稿、企划和合作，提供社区活动线索。对 NicoNico、YouTube、Vector、2ch／5ch 和游戏鸣谢的公开检索未确认目标曲的转存。 [《曇雲》](https://booth.pm/ja/items/4721179) · [凪カルビ的作品页](https://sites.google.com/site/emonagikalbi/music) · [chrysalisys 回忆](https://chrysalisys.hatenablog.com/entry/2023/09/08/010957)

### E. 文件取证与可复跑编目

三份 gzip 回放完成哈希比对。工具可读取原始 SMF 或 gzip，输出逐轨事件、曲名/版权文本原始字节和解码候选，验证轨道数量、分块边界及结束事件。CDX 查询支持日期与分页，HTML 路由提取保留旧 CGI 查询字符串，本地索引扫描支持纯文本和 gzip 文件。目录导出可从三份实际回放重新得到作品条目。检索日志保留具体搜索词、HTTP URL、重定向终点和真实状态。当前请求在维度 C 中途截断，D 与 E 按任务开头给出的社区线索和 MIDI 取证范围补做。

## 继续验证与贡献

1. 如有授权可读的 CDX/CDXJ，先查 `xhqjs083/flont_door/`、`fd_top.html` 和 `fd_bottom.html`。命中后用记录所在分卷、offset 与压缩长度提取单条 gzip member，核对 WARC 的目标 URL、记录时间和类型。遇到 `revisit`，继续追其所指原记录，等到可重放的正文才提升等级。
2. 全站恢复从作品目录中已见的 `getfile` 和详情链接做小批量精确查找，用编号、作者页和文件哈希对齐。授权可用的样本进编目表。游戏候选可以先比原始或解包哈希；近似旋律比对留作线索，并补做来源核对。
3. 根据原站作品详情和作者站的使用说明，公开再发布 MIDI 或衍生渲染前应取得作者许可。交付包使用代码许可证，保存校验数据、目录和来源链接。未公开上传作品，未发送联系消息。 [FlontDoor 作品详情][detail] · [cosmic blue 使用说明][policy]

工具包附有日文询证稿，可用于核对作品、发布记录和保存许可。

[sample]: https://web.archive.org/web/20021031010422id_/http://www.rukaf.net/flontdoor/user/rop/kanashii.mid
[sample-cdx]: https://web.archive.org/cdx/search/cdx?url=www.rukaf.net%2Fflontdoor%2Fuser%2Frop%2Fkanashii.mid&output=json
[detail]: https://web.archive.org/web/20030130111553id_/http://www.rukaf.net/flontdoor/lib.cgi?action=filelist_viewall&command=153&return=lib.cgi?action=filelist_order
[author]: https://web.archive.org/web/20050516121813id_/http://www.rukaf.net/flontdoor/lib.cgi?action=userlist_userpage&command=rop&return=main.cgi
[flont-main]: https://web.archive.org/web/20020808182211id_/http://www.rukaf.net:80/flontdoor/main.cgi
[cosmic-home]: https://web.archive.org/web/20050404212301id_/http://olive.zero.ad.jp/cosmic_blue/
[cosmic-list]: https://web.archive.org/web/20041221094659id_/http://olive.zero.ad.jp/cosmic_blue/midi.html
[cosmic-track]: https://web.archive.org/web/20041224115108id_/http://olive.zero.ad.jp/cosmic_blue/kanashii.html
[policy]: https://web.archive.org/web/20041221095540id_/http://olive.zero.ad.jp/cosmic_blue/navigate.html
[midi-redirect]: https://web.archive.org/web/20020724003759id_/http://www.rukaf.net/flontdoor/lib.cgi?action=getfile&number=153&type=midi
[flk-redirect]: https://web.archive.org/web/20050118180426id_/http://www.rukaf.net/flontdoor/lib.cgi?action=getfile&number=153&type=data
[root-first]: https://web.archive.org/web/20010616050116id_/http://www.rukaf.net:80/
[fd-first]: https://web.archive.org/web/20010616050951id_/http://www.rukaf.net:80/flontdoor/
[fd-jun]: https://web.archive.org/web/20060626034829id_/http://www.rukaf.net:80/flontdoor/lib.cgi?action=filelist_order
[catalogue-2001]: https://web.archive.org/web/20011225232458id_/http://www.rukaf.net/flontdoor/lib.cgi?action=filelist_order
[catalogue-2002]: https://web.archive.org/web/20020608154553id_/http://www.rukaf.net/flontdoor/lib.cgi?action=filelist_order
[catalogue-2005]: https://web.archive.org/web/20051109031203id_/http://www.rukaf.net/flontdoor/lib.cgi?action=filelist_order
[rescue-2007]: https://web.archive.org/web/20070222200802id_/http://music.geocities.jp:80/xhqjs083/flont_door/index.html
[rescue-2008]: https://web.archive.org/web/20081216165152id_/http://music.geocities.jp:80/xhqjs083/flont_door/index.html
[rescue-cdx]: https://web.archive.org/cdx/search/cdx?url=music.geocities.jp/xhqjs083/flont_door/index.html&output=json
[geo-root-2006]: https://web.archive.org/web/20061116223250id_/http://music.geocities.jp/xhqjs083/
[geo-root-2018]: https://web.archive.org/web/20181110152005id_/http://music.geocities.jp/xhqjs083/
[geo-mp3]: https://web.archive.org/web/20190331015752id_/http://music.geocities.jp/xhqjs083/music/blk_05_vbr.mp3
[archive-team]: https://wiki.archiveteam.org/index.php/GeoCities_Japan
[cosmic-track-early]: https://web.archive.org/web/20020627133249id_/http://olive.zero.ad.jp:80/cosmic_blue/kanashii.html
