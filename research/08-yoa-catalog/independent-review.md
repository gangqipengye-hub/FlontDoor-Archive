# 第八轮独立复核记录

复核日期：2026-12-15（Asia/Shanghai）。本复核只读取本地已取得的原始响应、请求记录与提炼文件，未新增网络请求，未修改其他分支文件或远端仓库。

**最终结论：通过，无阻断项。** 已完成根分支 ARC 限制元数据、2008 年目录原文、catalog 与 mirrors 最终公开提炼、两条 YouTube 元数据来源链及 11 项新路径后续索引请求的本地独立核对。没有把目录恢复写成音源恢复，也没有把空索引或访问失败写成全网不存在。

## 1. 原始 302 的 ARC 来源载体与访问边界

核对 `root/arc-metadata-selected.json`、两份原始 metadata JSON、`root/prior-http-metadata.json` 的既有响应头及本轮请求日志。

| ARC | 既有捕获链 | 本轮公开 metadata |
|---|---|---|
| `EF_6_0_crawl27_.20051109070835.arc.gz` | 2005-11-09 07:08:37 UTC 的 No.3868 下载端点返回 302，`x-archive-src` 指向该 ARC；后续 `cloudy.mid` 回放为 404 | 选取的 ARC、逐 ARC 索引与 item 索引均为 `private: "true"` |
| `ED_crawl27.20050507150409.arc.gz` | 2005-05-07 15:04:32 UTC 的 No.3868 下载端点返回 302，`x-archive-src` 指向该 ARC；后续 `cloudy.mid` 回放为 404 | 选取的 ARC、逐 ARC 索引与 item 索引均为 `private: "true"` |

两组共 **8 条选取文件元数据**与原始 JSON 的所有已选字段一致；两份原始 metadata 响应的 SHA-256 与日志一致。已检查的本轮根分支日志中没有 ARC 下载 URL，也没有对私有载体的 Range 读取记录。

**支持的结论仅是：找到了既有 302 回应的归档载体名称，并核实其相关文件访问标记。** 这不证明 ARC 内含目标 MIDI、完整音频或后来跳转目标的响应。公开 metadata 可读取也不等于媒体载体公开可下载。现有停止决定和结论限制准确。

## 2. 2008 年作者目录：题名与真实 href 已独立核实

来源为 [2008-02-07 06:13:35 UTC 的 Me 音乐目录](https://web.archive.org/web/20080207061335/http://highoc-nostalgy.hp.infoseek.co.jp:80/music/music_1/music_me.html)，对应 `catalog/internal/R8-CAT-023.body`。

本次直接从原字节以 CP932 严格解码，替换字符数为 0；原响应 SHA-256 为：

`4d2c54f2b61f85b9e338928b5017a2e1440c382368402f1217a15473160db045`

它与日志相同，Memento 时间与返回回放 URL 一致。页面没有 `<base>` 元素。独立按 HTML 表行提取如下：

| 同一表行的题名 | 风格列 | 推荐音源列 | 该行实际相对 href |
|---|---|---|---|
| Cloudy Window | Rainy pop | XG | `cloudy.txt`、`cloudy.mid`、`cloudy.mp3` |
| 週休５日 | piano ambient pop | XG | `gw.txt`、`gw.mid`、`gw.mp3` |

相对链接按来源的原始地址解析，均属于 `http://highoc-nostalgy.hp.infoseek.co.jp:80/music/music_1/`。例如 Cloudy MIDI 的完整目标为 `http://highoc-nostalgy.hp.infoseek.co.jp:80/music/music_1/cloudy.mid`。保留原响应所示默认端口；不把路径中的 `music_1` 改为后期作者站的 `music1`。

页首明确自述本区曲目全部由 MIDIFlick 制作，并把 XG 推荐音源说明为 YAMAHA SoftSyhthesizer S-YXG50。**这属于作者页的制作工具自述与推荐音源元数据，不是对未取得 MIDI 字节的 SysEx、乐器设置或实际录音音色的分析。**

还核对了 `R8-CAT-018`、`019`、`020` 三个 2008 年音乐菜单捕获的实际目录链接，以及 `021`、`022` 的 CDX 行和 `024` 的 XP 目录响应：这些原响应的哈希均与日志一致。CDX 中 Me 捕获为 `20080207061335`，XP 捕获为 `20080110224052`。新目录名来自真实菜单，不是批量猜测。不同捕获的目录名差异不证明准确改名日期。

本页只证明作者站当时按这两个题名列出了六个下载入口；**未据此认定与 2005 FlontDoor 的 No.3868／No.3902 原件同一，也未宣称六个目标文件已取回。** 本复核不复制歌词内容。

## 3. 作者公开表格到两首 YouTube 单曲的来源链

直接读取 mirrors 原始响应，未使用提炼文件代替源文核查。

1. `R8-MIR-H07.body` 为 CP932，严格解码成功。实际 `<a href>` 指向 `1ufmgkF-5QLDv1Rv2HTWMCob_IWK8PqI0_weO-LnAeng` 公开 Google 表；锚文本为“■Googleスプレッドシートのリンク”，位于指南适用作品列表附近。
2. 独立解析 `R8-MIR-H08.body` 的 HTML 表行，确认第 **26 行**为《週休５日（20年後）》、第 **28 行**为《Cloudy Window ～曇った窓ガラス～》，各自与相应 YouTube URL、2025 年、专辑和署名位于同一行。
3. 从 `R8-MIR-H09.body`、`H10.body` 独立解析 `ytInitialPlayerResponse`，按各自 videoId 取 `videoDetails`、`microformat` 与播放器状态，避免把推荐视频字段混入目标。
4. 与 `H11.body`、`H12.body` 的 oEmbed 原 JSON 交叉核对标题和频道。所检查字段均与提炼文件一致；H07–H12 六份响应哈希均匹配日志。

| 项目 | 週休５日（20年後） | Cloudy Window ～曇った窓ガラス～ |
|---|---|---|
| videoId | `Zt5v4yn9tnE` | `M9cVm6221OE` |
| 页面时长字段 | 96 秒 | 317 秒 |
| 频道名 | Release - Topic | Release - Topic |
| 频道 ID | `UCu7iVw2qMWY7M95cZg5yeUg` | 同左 |
| 说明中的发行日 | 2025-10-26 | 2025-10-26 |
| 上传／发布原始字段 | 2026-04-24T08:02:15-07:00 | 2026-04-24T08:01:51-07:00 |
| 提供方／生成说明 | BWRECORDS；YouTube 自动生成 | BWRECORDS；YouTube 自动生成 |

因此，“作者来源链明确的发行单曲入口、元数据已核验”表述成立。它们属于本轮响应中的 **Release - Topic 自动发行频道**，不能写成作者自营频道上传。2025 发行日期与 2026 视频上传日期已分开，不能互换。

表格与 YouTube 的个别署名字段确有差别：週休的作词字段、Cloudy 的编曲字段分别保留各自原文是正确处理；不应为了整齐把它们强行统一。`playabilityStatus=OK`、`playableInEmbed=true`、HTTP 200 和时长都只是元数据，**未实际播放、未下载音频，也没有与旧 MIDI 或 Apple 预览比较**。两条维持 L2／“仅有目录或跳转”的范围合适。

## 4. 新路径后续索引：11 项原始响应均已核对

再次直接读取 `catalog/internal/R8-CAT-025` 至 `031` 和 `mirrors/internal/R8-MIR-H13` 至 `H16` 的原始响应字节，逐项与日志哈希和解析结果核对，全部匹配。

| 对象／接口 | 原始响应 | 结论范围 |
|---|---|---|
| `cloudy.mid`、`gw.mid` 精确 CDX | 各为 `[]` | 本次精确 URL 索引未返回记录 |
| `cloudy.txt`、`gw.txt` 精确 CDX | 各为 `[]` | 只查询歌词链接元数据，没有取得或复制歌词正文 |
| 两个 MIDI 的 Availability | 各为 `archived_snapshots: {}` | 目标参考时间为目录捕获；未返回实际回放 URL |
| `cloudy.mp3`、`gw.mp3` 精确 CDX | 各为 `[]` | 本次索引没有返回旧 MP3 捕获 |
| 两个 MP3 的 Availability | 各为 `archived_snapshots: {}` | 没有取得音频或媒体回放 URL |
| 实际 `album.html` 链接的精确 CDX | `[]` | 两份 Me／XP 目录的回放 HTML 实际 href 都指向原站 `/music/album.html`（回放已重写链接）；未找到本次可用目录结果 |

日志与 mirrors 最终提炼均保留 L5 的具体查询范围，没有把空索引提升成“历史文件不存在”或“全网无存档”。访问失败在其他日志中另记，不与这些成功返回的空 JSON 混用。MIDI／歌词查询保留来源中的 `:80`，MP3 查询省略 HTTP 默认端口；均保留实际请求 URL，不据默认端口差异推断不同音乐文件。

mirrors 最终记录为 **27 项操作**，两条 YouTube 入口维持 L2／“仅有目录或跳转”，旧 MP3、新下载音频、原 MIDI 恢复及播放数均为 0。没有把目录 href 或播放器状态改标成“已验证文件”。

## 5. 最终公开提炼与日志收束复核

catalog 最终 `findings.json`、`notes.md` 和 `log.jsonl` 已完成复核：

- 两行题名、六条原始相对 href、带 `:80` 的解析地址及省略默认端口的规范地址，与直接源字节读取一致。
- `archiveRecordContext` 明确 No.3868／No.3902 是任务研究对象编号，作者目录本身没有这两个编号；没有伪装为来源原文。
- 捕获时间、HTTP 响应哈希和作者页活动日期分别存放；2008 年捕获未被写成作品发布日期。
- 制作工具保留为作者自述，XG／S-YXG50 保留为推荐音源，没有提升成 SysEx 检测或录音配置结论。MP3 的 `LQ` 列名和低音质说明也与原文相符。
- 两目标目录记录为 L2，文件核验 `bytesRetrieved: false`；旧 MIDI、旧 MP3、歌词恢复数均为 0。明确未建立与 2005、2023、2025 版本的实体同一性。
- 31 个操作 ID 唯一，等级计数为 L2 11 项、L5 17 项、`null` 3 项。29 个保存响应的 SHA-256 重新计算后全部与日志一致；另两次超时没有伪造响应字节。
- `R8-CAT-013` 的 404 原响应确实含 Wayback 未归档提示；这仍是该次精确回放结果，不扩大为整个站点无归档。其余失败、空索引与真实页面恢复分别记录。

mirrors 最终的两条 YouTube 入口、来源链和旧 MP3 负结果保持前述边界，公开提炼没有把时长、频道元数据或 `OK` 状态升格为实际听辨或文件验证。

本复核没有提出需要更改原始来源或研究数值的阻断性纠错。若后续找到新副本，应作为新结果追加；当前证据不支持原音源已恢复或已完成跨版本音频比较。
