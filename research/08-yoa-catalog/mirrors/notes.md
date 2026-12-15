# 第八轮：作者镜像与公开音乐目录分支

检索日期：2026-12-15，Asia/Shanghai。27 次网络操作：11 条搜索查询、16 次普通匿名 HTTP GET。前 19 次覆盖旧站链接页、BMS 目录及公开表；作者直接链接的表出现两首目标的单曲 YouTube 地址后，增加 4 次页面/oEmbed 元数据核对。目录分支随后恢复 2008 年作者曲目页的真实 MP3 链接，再增加 4 次精确公开索引核对。完整操作在 `log.jsonl`。

## 主要新增：两首 2025 版本的单曲入口

来源链为作者当前 [aboutus.html](https://raymaykikou.com/aboutus.html) 的真实链接，指向 [ガイドライン適用楽曲リスト](https://docs.google.com/spreadsheets/d/1ufmgkF-5QLDv1Rv2HTWMCob_IWK8PqI0_weO-LnAeng)，表第 26、28 行再分别指向以下视频：

| 表行 | 作品 | YouTube 视频 | 可确认的范围 |
| --- | --- | --- | --- |
| 26 | 週休５日（20年後） | [Zt5v4yn9tnE](https://www.youtube.com/watch?v=Zt5v4yn9tnE) | 2025 版单曲目录、视频元数据；未实际播放 |
| 28 | Cloudy Window ～曇った窓ガラス～ | [M9cVm6221OE](https://www.youtube.com/watch?v=M9cVm6221OE) | 2025 版单曲目录、视频元数据；未实际播放 |

两首视频及各自 oEmbed 均返回 HTTP 200，watch 页面内播放器状态为 `OK`。两者的发行说明均列 BWRECORDS、发行日期 2025-10-26。上传/发布微格式日期另为 2026-04-24，保留原时区字符串，不与发行日期合并。

本次响应的频道是自动生成的 **Release - Topic**，ID `UCu7iVw2qMWY7M95cZg5yeUg`；并非第七轮发现的 dawn-system 自营频道。作者页面直接链接表、表直接列出视频，支持将其记录为有作者来源链的官方发行单曲入口。建议证据等级为 **L2—元数据留存**，状态“仅有目录/跳转”，避免使用“已验证文件”或“已播放”。

平台字段需逐源保留。表把两首作词、作曲列为 yoa，编曲列为うしろぎよあ；YouTube 的週休作词写うしろぎよあ，Cloudy 编曲写 yoa。表中歌唱分别为花隈千冬、Protects-AI。`youtube-listening-entries.json` 保留了两行必要字段、响应 SHA-256、频道、视频 ID、日期和这些差异。

视频元数据长度分别为 96 和 317 秒；该数值只作为平台字段保存。没有下载音频，没有实际播放或听辨，也没有与 2005 MIDI 或第七轮 Apple 短试听做字节、旋律、音色或时长同一性判定。原始 MIDI 新增仍为 **0**。

## 旧站与镜像目录所得

旧作者链接页实际回放到 [2012-08-06 09:55:21 UTC 快照](https://web.archive.org/web/20120806095521/http://ennui.in/yoa/linkpage.html)。它把 MIDIFlick / FlontDoor 称为 DTM 原点，并有 rukaf.net/flontdoor 和 FlontDoor 难民营的真实出站链接。该页没有作品号、Muzie 账号或两首目标文件，只能补充作者与社区关系。

[2015-03-25 fdist BMS Room](https://web.archive.org/web/20150325000527/http://fdist.ps.land.to/bms/music_bms.html) 可通过普通 HTTP 回放，CP932 严格解码成功。实际表内未见 Cloudy、週休或 gw.mid。其他作品的包及试听链接没有作为目标文件下载。

BMS SEARCH 的 [dawn-system 目录](https://bmssearch.net/artists/CbRinoFwDp5J09) 指向公开表 [廃屋保管庫](https://docs.google.com/spreadsheets/d/1lO2z7KVYyMpE-SjFwEEtvCwQhadl9Kgoqge_j2wsUPI)。该表默认页可读 HTML 未见目标题名或 gw.mid。表中其他作品提到 Muzie 初出，成为新增检索词：yoa 的 Lycoris 原曲为 2009 年、蛍为 2010 年。由于尚未独立确认表所有者，这些仅作为第三方元数据线索；不作为目标作品发行证据。

表中 FlontDoor 2005 一行属于 KV 的《季節外れの赤とんぼ》的后续翻作，不能跨行归给 yoa 两首目标。类似地，M3 综合名单及 CHUNITHM 多作者页面搜索摘要中的 Muzie 介绍属于其他作者，没有用于建立 yoa 的账号关系。本轮未定位可确认的 yoa Muzie 账号。MySound 未重复第七轮检索，不宣称已清查其库存。

## 追加：两条真实 2008 年 MP3 链接

目录分支恢复的 [2008-02-07 作者曲目页](https://web.archive.org/web/20080207061335/http://highoc-nostalgy.hp.infoseek.co.jp:80/music/music_1/music_me.html) 在目标两行分别包含 `cloudy.mp3` 与 `gw.mp3` 的真实相对 href。由该页解析得到：

- `http://highoc-nostalgy.hp.infoseek.co.jp/music/music_1/cloudy.mp3`
- `http://highoc-nostalgy.hp.infoseek.co.jp/music/music_1/gw.mp3`

本分支对每条精确 URL 各请求一次公开 CDX 和一次 Wayback availability（请求参考时间 20080207061335）。4 次均返回 HTTP 200；两份 CDX 为 `[]`，两份 availability 的 `archived_snapshots` 为空。没有返回可用回放 URL，因此没有取得旧 MP3。准确的 API URL、响应摘要和 SHA-256 均记录在 R8-MIR-H13～H16 及 `findings.json`。

这是 **L5—本次精确公开索引未检索到**，不是对历史上是否发布或其他副本是否存在的判断。作者目录中的链接是正面的沿革证据；文件本体仍未取得，须分开记录。

## 文件与边界

- `findings.json`：供主代理选用的必要提取和明确限制。
- `youtube-listening-entries.json`：两条 L2 单曲入口材料及完整可核对来源链。
- `log.jsonl`：27 条逐次操作记录；搜索结果保留可移植的实际网页 URL，未把工具引用号作为永久来源。

完整页面、完整表格和 YouTube 页面响应仅保留在 `internal/` 供内部审计，不应纳入公开交付。没有音频下载，没有绕过访问限制，没有联系作者，没有远端写入。
