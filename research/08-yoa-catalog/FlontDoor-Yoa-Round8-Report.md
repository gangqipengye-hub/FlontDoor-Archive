# FlontDoor：yoa 两首作品第八轮考古报告

核查日期：2026-12-15（Asia/Shanghai）。历史捕获时间保留 UTC；网页事件日期、平台发行日期、视频上传日期与本次核查日期分别记录。

## 本轮结果

**恢复了作者 2008 年的 Me 曲目表。** 同一页明确列出《Cloudy Window》和《週休５日》，每首各有真实 MIDI、低音质 MP3 与歌词文件链接。此前只追到的 2009 年目录名，与本次实际恢复的 2008 年目录名不同。

同时，从作者直接链接的公开曲目表找到了两首 2025 版各自的 YouTube 单曲入口。页面、频道、发行信息和播放器元数据已经核验；本轮没有实际播放或下载音频。

| 指标 | 本轮结果 |
|---|---:|
| 恢复的、含两首目标的作者曲目表 | 1 页 |
| 该表中确认的目标文件实际链接 | 6 个 |
| 新找到的作者来源链明确的 YouTube 单曲入口 | 2 个 |
| 新增可导入证据记录 | 8 条 |
| 逐项检索与核查操作记录 | 100 条 |
| 原始 MIDI、旧 MP3、歌词正文的恢复数 | 均为 0 |
| 本轮实际音频播放／跨版本音源比对 | 均为 0 |

第七轮已验证的两段 2025 官方短试听仍保留在原记录中，本轮不重复计为新取得的音频。

## 一、找回曲目表的关键：查到了较早的真实目录名

第七轮取得的 2009-09-05 音乐菜单，第一、第二期链接分别为 `music_1.html` 与 `music_2.html`，对应目录回放未取得。本轮精确索引发现了 2008 年的其他菜单捕获，三份正文均实际链接到 `music_me.html` 与 `music_xp.html`。

| 实际捕获 | 第一类目录的真实 href | 第二类目录的真实 href |
|---|---|---|
| 2008-01-13 19:31:19 UTC | `./music_1/music_me.html` | `./music_2/music_xp.html` |
| 2008-04-23 05:23:56 UTC | `./music_1/music_me.html` | `./music_2/music_xp.html` |
| 2008-08-28 13:07:05 UTC | `./music_1/music_me.html` | `./music_2/music_xp.html` |
| 2009-09-05 06:01:21 UTC（第七轮来源） | `./music_1/music_1.html` | `./music_2/music_2.html` |

来源：[2008 年 1 月菜单](https://web.archive.org/web/20080113193119/http://highoc-nostalgy.hp.infoseek.co.jp:80/music/musicroom.html)、[4 月菜单](https://web.archive.org/web/20080423052356/http://highoc-nostalgy.hp.infoseek.co.jp:80/music/musicroom.html)、[8 月菜单](https://web.archive.org/web/20080828130705/http://highoc-nostalgy.hp.infoseek.co.jp/music/musicroom.html)、[2009 年菜单](https://web.archive.org/web/20090905060121/http://highoc-nostalgy.hp.infoseek.co.jp/music/musicroom.html)。

这只确认不同捕获时的链接不同，不能确定实际改动日期，也不能证明两种文件名下的页面内容相同。新增证据保留了各次实际捕获时间。

沿这些真实链接，本轮恢复：

- [Me 曲目表，2008-02-07 06:13:35 UTC](https://web.archive.org/web/20080207061335/http://highoc-nostalgy.hp.infoseek.co.jp:80/music/music_1/music_me.html)：含两首目标。
- [XP 曲目表，2008-01-10 22:40:52 UTC](https://web.archive.org/web/20080110224052/http://highoc-nostalgy.hp.infoseek.co.jp:80/music/music_2/music_xp.html)：已取得正文，未列两首目标。

Me 页的 HTTP 响应 SHA-256 为 `4d2c54f2b61f85b9e338928b5017a2e1440c382368402f1217a15473160db045`。CP932 严格解码成功，未使用替换字符。它是包含 Wayback 包装的网页响应哈希，不是 MIDI 哈希。两首标题与各自三个 href 的同表行关系，已由另一条复核流程独立确认。

## 二、两首作品现在都有作者旧站的直接文件路径

以下六个文件名都来自 Me 页的实际 href。网页没有 `<base>` 改写相对地址；解析父路径为：

`http://highoc-nostalgy.hp.infoseek.co.jp:80/music/music_1/`

| 作者表中题名 | 曲风字段 | 推荐音源字段 | MIDI href | mp3(LQ) href | 歌词 href |
|---|---|---|---|---|---|
| Cloudy Window | Rainy pop | XG | `cloudy.mid` | `cloudy.mp3` | `cloudy.txt` |
| 週休５日 | piano ambient pop | XG | `gw.mid` | `gw.mp3` | `gw.txt` |

实际 MIDI 原址为 [cloudy.mid](http://highoc-nostalgy.hp.infoseek.co.jp:80/music/music_1/cloudy.mid) 与 [gw.mid](http://highoc-nostalgy.hp.infoseek.co.jp:80/music/music_1/gw.mid)。它们是历史网页中的地址，本轮没有取得其文件内容。JSON 同时保存原始相对 href、保留 `:80` 的解析原址及省略默认端口的规范地址。

作者页首自述该分区作品全部使用 MIDIFlick 制作，并把 XG 对应的推荐设备列为 YAMAHA S-YXG50；MP3 列标注为低音质。这支持制作背景和推荐播放环境的文献记录，**不能代替 MIDI 内部消息、SysEx、编码参数或录音音色的检查**。

作者目录没有写 FlontDoor No.3868／No.3902。新增卡保留这两个编号作为任务与旧曲库的研究上下文，没有把编号伪装成作者页原文。

### 本轮对六个文件链接的核查

| 文件类型 | 已做的具体检查 | 结果与范围 |
|---|---|---|
| 两个 MIDI | 每个精确 CDX；每个一次 Availability，目标时间 20080207061335 | 四次均 HTTP 200；CDX 空数组，Availability 无候选 |
| 两个旧 MP3 | 每个精确 CDX；每个一次 Availability | 四次均 HTTP 200；CDX 空数组，Availability 无候选 |
| 两个歌词 TXT | 每个精确 CDX | 两次均 HTTP 200，空数组；没有取得歌词正文 |

这些结果只是所列 URL 在本次公开接口查询中的结果，不证明文件从未发布，也不排除其他捕获、其他域名或有出处的副本。操作号及精确请求见 `catalog/log.jsonl` 与 `mirrors/log.jsonl`。

《週休５日》现有两段独立的路径证据：2008 年 Infoseek 表中的 `music/music_1/gw.mid`，以及第七轮在 2011 年修订问卷、2012 年捕获中发现的 `ennui.in/yoa/music/music1/gw.mid`。两处题名和文件名可以作文献对照；缺少字节时，不能说迁站后文件完全未变。

## 三、新找到两首 2025 版各自的 YouTube 单曲入口

来源链为：作者 [aboutus.html](https://raymaykikou.com/aboutus.html) 的真实出站链接 → [指南适用曲目公开表](https://docs.google.com/spreadsheets/d/1ufmgkF-5QLDv1Rv2HTWMCob_IWK8PqI0_weO-LnAeng) → 第 26、28 行的单曲视频 URL。

| 单曲 | 作者表行号 | 公开入口 | 平台时长字段 |
|---|---:|---|---:|
| 週休５日（20年後） | 26 | [YouTube：Zt5v4yn9tnE](https://www.youtube.com/watch?v=Zt5v4yn9tnE) | 96 秒 |
| Cloudy Window ～曇った窓ガラス～ | 28 | [YouTube：M9cVm6221OE](https://www.youtube.com/watch?v=M9cVm6221OE) | 317 秒 |

两条 watch 页和两条 oEmbed 请求均 HTTP 200；页面播放器字段为 `playabilityStatus: OK`。这比只找到整张专辑的宣传片更具体，但本轮未实际播放，也未取得音频文件，因此两条记录均为 **L2 元数据留存／仅有目录或跳转**。

### 日期、频道和署名分别保留

- 发行说明列出 BWRECORDS，发行日为 **2025-10-26**。
- 两个视频的上传／发布字段为 **2026-04-24**；JSON 保存原始 `-07:00` 时区字符串。不能把视频上传日期写成 2025 年。
- 本次返回频道为平台自动生成的 **Release - Topic**，并非之前见到的 dawn-system 自营宣传频道。
- 《週休５日》在作者表中的作词署名是 `yoa`，YouTube 说明中为 `うしろぎよあ`；《Cloudy Window》在表中的编曲为 `うしろぎよあ`，YouTube 为 `yoa`。逐源保留这些字符串差异，没有将它们改写成完全一致。

时长字段仅用于描述对应平台条目，不用于推断它与 2005 MIDI、2008 MP3 或第七轮 Apple 预览是同一个文件或编配。出处链、元数据、响应哈希见 `mirrors/youtube-listening-entries.json`。

## 四、其他公开路径及已经明确的边界

### 1. 新观察到的 yasuragi 托管链接

[作者另一首作品介绍页的 2021 捕获](https://web.archive.org/web/20211203070343/http://ennui.in/yoa/music/mermaid.html)实际链接 `yasuragi.is.land.to/music/` 中两段其他作品试听；[2012 fdist BMS 页](https://web.archive.org/web/20120806095952/http://fdist.ps.land.to/bms/music_bms.html)也实际链接该域名下的 BMS 下载。

这两处能支持“旧网页使用过这个外部托管地址”，不能证明作者拥有该域，也不能把其他作品当成两首目标。`/music/` 的本次 CDX 只返回 `kazekiri_ost.zip` 的一条历史记录；未建立该 ZIP 与目标曲的关联，没有下载。根域索引请求超时，未当作无存档。

### 2. 避难所公开索引

fdist 域名前缀 CDX 本轮成功返回 **38 个折叠路径**，历史状态为 200 × 20、302 × 9、404 × 9。路径中未见目标题名或 `.mid`，但没有解包其 ZIP，也没有据此宣称全站不存在两首作品。完整索引在 `refuge/fdist-url-index.json`。

当前 [mixi 公开社区介绍](https://mixi.jp/view_community.pl?id=542228)仍链接同一个 GeoCities 避难所地址，含历史回顾。它是当前可读页面，不是本轮取得的 2006 同期捕获。GeoCities 的空 Availability、CDX 超时／503，以及 item 元数据零结果分别记录。

### 3. Cloudy 下载跳转的档案载体

从既有仓库记录中两次 302 响应的 `x-archive-src`，本轮核对了 [2005 年 5 月项目 metadata](https://archive.org/metadata/ED_crawl27.20050507121634-c)与 [2005 年 11 月项目 metadata](https://archive.org/metadata/EF_6_0_crawl27_.20051106135425-c)。对应 ARC 文件名确实出现在项目元数据里。

两个 ARC、两个关联 CDX，以及项目级索引与元索引共八项均标为 `private=true`。本轮仅读取公开 metadata，没有请求这些文件的下载、分段读取或替代服务器。**它们是既有重定向记录指向的档案载体，不能据此断言包含 `cloudy.mid` 音频。** 精简字段与来源链在 `root/arc-metadata-selected.json`、`root/archive-carrier-provenance.json`。

公开 [GeoCities MIDI 集合介绍页](https://archive.org/details/archiveteam-geocities-midi-collection-2009)也显示访问限制，并说明部分文件曾任意重命名；本轮未请求其媒体或受限文件清单。没有把该集合等同于日本账号的备份。

## 五、证据卡、验证及复查方式

新增卡为 `yoa-lineage-round8-2026-12-15.json`，沿用 `schemaVersion: 0.1.0`、`kind: custom-site`，使用独立 site ID。它与最初七条及第七轮十四条记录共存，不修改旧卡，也不会自动写入浏览器个人笔记。

导入方法：旧站家谱 →「从备份恢复，或导入单张 JSON」→ 选取第八轮 JSON → 核对新增卡 → 确认导入。

本轮等级针对具体断言：L1 只说明所读网页或作者自述可核查；L2 说明目录、真实链接或平台元数据留存；L5 只说明该次有边界的查询未检出。503、超时和工具无法读取保留空等级，不能写成“没有存档”。所有八条新增卡都没有使用“已验证文件”状态。

导入检查使用指定固定提交的原始 `notes-store.js`，同时载入最初七条卡、第七轮十四条卡和本轮八条卡，验证共存、重复导入跳过、字段保留及整库备份往返。**10 项纯逻辑检查通过，原有 21 条保持不变。** 未声明浏览器 DOM、localStorage 或 Windows 界面实机验收。脚本和固定输入的取得方式在 `validation/README.md`。

统一日志包含 **100 条操作**：catalog 31、mirrors 27、refuge 21、root 21。这是检索、打开、请求与基线读取次数，不是独立历史来源数；同批搜索无法拆分命中归属时明确保留批次说明。部分早期根分支工具调用只记录日期，未补造秒级时间。

## 六、下一步的具体检索对象

这轮已经把搜索对象收敛成六个有作者网页出处的文件名和准确旧目录。后续若出现公开副本，应先要求其出处能回溯到该目录，保留字节哈希和结构检查，再讨论它与 FlontDoor 2005 文件或后续发行的关系。对于没有出处的同名 MIDI／MP3，不作归入。

如果仍取不到旧文件，可继续查可公开访问的、含这些精确 URL 的索引或备份目录；不能把当前的空查询扩大为永久灭失结论。两条新 YouTube 单曲入口可用于听取平台发行版，但在取得早期文件前，跨版本同一性仍没有可执行的两端材料。

## 交付范围

本报告、八条证据 JSON、逐项日志、必要字段提取、独立复核、导入验证和 SHA-256 清单。完整作者页面、完整公开表格、歌词正文、音频及受限档案未放入交付包。公开材料不含个人文件标识或绝对工作区路径。
