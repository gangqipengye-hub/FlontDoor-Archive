# FlontDoor：yoa 两首作品第七轮考古报告

核查日期：2026 年 12 月 15 日（Asia/Shanghai）。Wayback 捕获时间保留 UTC；网页自报日期、平台发行字段与本次核查日期分别记录。

## 本轮结论

本轮定位了作者旧站《週休５日》的真实 MIDI 链接 `gw.mid`，补上了作者旧域名、音乐目录、创作自述和停止旧作公开的记录，并验证了两首 2025 发行版各约 30 秒的官方公开预览。**两首 FlontDoor 原始 MIDI 本轮仍未取得；没有进行跨版本音源同一性判定。**

| 对象 | 本轮新增 | 尚未解决 |
|---|---|---|
| No.3902《週休５日》 | 作者旧问卷直接给出 `http://ennui.in/yoa/music/music1/gw.mid`；2025 版官方短试听可取并完整解码 | 未取得作者站 MIDI 字节；不能认定此后期作者站文件就是 2005 No.3902 的原件或相同版本 |
| No.3868《Cloudy Window》 | 作者旧问卷提及长版制作计划和创作经历；2025 版官方短试听可取并完整解码 | 没有找到新的作者站 MIDI 下载 href；原站已知 `cloudy.mid` 跳转仍只是既有证据 |
| 作者站与社区 | 恢复 Infoseek → ennui 站点线索，定位“第一期／MIDIFlick”菜单、FlontDoor 投稿自述及旧作撤下公告 | 下一级曲目表和更早问卷正文未取回；不能推断所有历史文件已经灭失 |

交付的单卡 JSON 包含 **14 条新增记录**。原有七条没有复制进新增卡，原仓库没有修改、提交或推送。

## 一、《週休５日》从未知文件名推进到实际链接

来源是作者站《DTMer さんに 100 の質問》问卷。页面标注 **2011/02/26 改訂**，实际 Wayback 捕获为 **2012-08-06 09:57:48 UTC**。Q016 在介绍作者作品时，把《週休５日》链接到相对路径 `./music/music1/gw.mid`。页面没有 `<base>` 覆盖，按原网页地址解析为：

`http://ennui.in/yoa/music/music1/gw.mid`

这证明作者这版个人站曾提供一个以该标题标注的 MIDI 链接。网页没有写 No.3902，因此本轮没有把该文件与 FlontDoor 2005 下载项直接画等号。[问卷存档 S01](https://web.archive.org/web/20120806095748/http://ennui.in/yoa/dtm2011.html)

实际后续检查如下：

| 请求 | 本轮观测 | 解释 |
|---|---|---|
| 作者站文件 URL | HTTP 503 | 没有取得 MIDI 响应；属于当前请求失败 |
| Wayback 精确 CDX | HTTP 200，空数组 `[]` | 本次精确查询没有返回记录 |
| Availability API，目标时间 20120806095748 | HTTP 200，`archived_snapshots` 为空 | 接口没有给出该 URL 的捕获 |
| 已观测音乐路径的前缀查询 | 返回 `mermaid.html`、`music_bms.html` 两条，未返回 `gw.mid` | 仅描述该查询返回内容，不是全网存档完整性证明 |
| 旧 Infoseek 域名加相同相对路径的候选 | Availability 未给捕获 | 此拼接仅为迁站假设；未把它写作历史真实链接 |

上述记录保留精确请求、核查时间和响应摘要。`[]`、接口故障与文件不存在是不同结论；本轮只采用前两者能够支持的有限判断。

## 二、《Cloudy Window》补上了早期版本背景

同一问卷的 Q070 把 `Cloudy Window -Long Version-` 写为计划制作的作品；Q072 回顾从想到副歌到在脑中形成作品花费约三年，随后再现。作者没有在这里给出创作起止年份，也没有在这些回答中提供本曲的文件链接。[S01](https://web.archive.org/web/20120806095748/http://ennui.in/yoa/dtm2011.html)

因此，新增证据可以支持“当时存在长版构想”，不能支持“2011 年已经发布长版”，也不能直接等同 2023 商品页的 `instrumental / long WIP` 或 2025 页面的 `2025 airbrushed`。三个版本标记分别保留，仍需文件、作者明确版本说明或可核验的音乐内容比较来连接。

现有证据卡记录的 FlontDoor `cloudy.mid` 跳转、2005 曲库条目及 2023／2025 发行信息作为基线保留。本轮未把重复读到这些信息计算为新恢复的原始音源。

## 三、作者旧站的结构与停止公开记录

### 1. 新定位的旧域名与音乐菜单

2012 年的作者链接页保留 `http://highoc-nostalgy.hp.infoseek.co.jp/`，并把网站标为「ハイオクノスタルジィ／High-oc nostalgy.」。原域名的 2006／2009 入口与后续主页面实际可读。本轮沿真实菜单读取到 **2009-09-05 06:01:21 UTC** 的 `music/musicroom.html`，页面说明这里主要公开 yoa 的 MIDI，并链接「第一期／MIDIFlick」目录。[链接页 S02](https://web.archive.org/web/20120806095513/http://ennui.in/yoa/linktop.html) · [音乐菜单 S03](https://web.archive.org/web/20090905060121/http://highoc-nostalgy.hp.infoseek.co.jp/music/musicroom.html)

该菜单的实际下级路径为：

- `http://highoc-nostalgy.hp.infoseek.co.jp/music/music_1/music_1.html`
- `http://highoc-nostalgy.hp.infoseek.co.jp/music/music_2/music_2.html`

两个下级页面的本次回放均返回 404，未取得曲目表。**旧域的 `music_1` 与后来问卷的 `music1` 是不同字符串**，本轮没有自动归一化成同一目录。

### 2. 已核实的几个时间点

| 事件日期 | 内容 | 证据所处时间与范围 |
|---|---|---|
| 2005-10-09 | 作者个人站开设 | 当前作者沿革页回顾；旧站也自报 origin 日期 |
| 2010-11-01 | 旧站自报迁移日期 | 2012 主页面的 moving 字段 |
| 2011-02-26 | DTM 问卷修订 | 问卷自报改订日期；实际捕获是 2012-08-06 |
| 2012-04-25 | 宣布结束过去作品的公开 | 2012-08-06 10:11:35 UTC 主页存档中的最后更新记录 |
| 2019-04-30 | 个人站关闭，转入现有信息站 | 当前作者沿革页的明确回顾 |
| 2021-12-27 | 个人活动名义改为「うしろぎよあ」 | 当前作者沿革页的明确回顾 |

来源：[2012 主页 S04](https://web.archive.org/web/20120806101135/http://ennui.in/yoa/main.html) · [当前作者沿革页 S05](https://raymaykikou.com/aboutus.html)。2012 公告只证明公开状态的变化，不证明硬盘原件、私人备份或所有公开存档已消失。

问卷 Q083／085 还明确自述曾在 FlontDoor 注册并发表原创作品。这是一条比单纯同名更直接的作者与社区关系证据，但没有给出两首的旧编号。[S01](https://web.archive.org/web/20120806095748/http://ennui.in/yoa/dtm2011.html)

另一个旧链接指向 `fdist.ps.land.to`。其 2011 根页存档自称 FlontDoor 避难所的分支，含 2008 年 6 月的停止管理说明；本轮没有把它误写成作者个人主页，也未确认其中保存这两首音源。[分支页 S06](https://web.archive.org/web/20110523113940/http://fdist.ps.land.to/)

## 四、两首 2025 版的官方公开短试听

本轮沿作者作品页与 20 周年特设站的实际链接进入 narasu/link-map 发行页，再读取其 Apple Music 专辑目标和 Apple 公开 API。来源链是作者提供的具体发行入口，并非单凭曲名搜索匹配。

[作者作品页 S07](https://raymaykikou.com/works/bwcd2502.html) → [20 周年特设站 S08](https://dawnsystem20th.netlify.app/)／[发行页 S09](https://link-map.jp/links/6BzcwuEd) → [Apple 公开 API S10](https://itunes.apple.com/lookup?id=1890099385&entity=song&country=jp)

| 当前发行曲目 | Apple trackId | 本轮取得的预览 | 文件检查 |
|---|---:|---:|---|
| 週休5日(20年後)，第 3 首 | 1890099388 | 30.016009 秒，1,091,441 字节 | AAC，44.1 kHz，双声道；完整解码成功 |
| Cloudy Window ～曇った窓ガラス～，第 5 首 | 1890099390 | 30.016009 秒，1,007,755 字节 | AAC，44.1 kHz，双声道；完整解码成功 |

两次匿名公开请求均返回 HTTP 200；ffprobe 与全文件 ffmpeg 解码均退出 0，错误输出为空。这里验证的是平台提供的短试听字节及其曲目映射，没有宣称听完完整作品或完成旋律比对。API 的完整曲目时长字段与实际短试听长度分别保存。

公开入口：

- 《週休5日(20年後)》：[Apple 曲目页](https://music.apple.com/jp/album/%E9%80%B1%E4%BC%915%E6%97%A5-20%E5%B9%B4%E5%BE%8C/1890099385?i=1890099388&uo=4) · [官方 30 秒预览](https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/e3/5f/98/e35f98ce-dbdd-d266-48b3-6b7132f53958/mzaf_11831879142943931275.plus.aac.p.m4a)
- 《Cloudy Window》：[Apple 曲目页](https://music.apple.com/jp/album/cloudy-window-%E6%9B%87%E3%81%A3%E3%81%9F%E7%AA%93%E3%82%AC%E3%83%A9%E3%82%B9/1890099385?i=1890099390&uo=4) · [官方 30 秒预览](https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ad/ac/70/adac70cf-04ab-8d4b-7581-91ab812a5452/mzaf_14680212047785488993.plus.aac.p.m4a)

公开预览的 SHA-256、格式和解码输出保存在 `listening/preview-verification.json`；曲目 ID 与预览 URL 保存在 `listening/itunes-selected.json`。预览音频本身没有放入交付包。平台地址及提供方式可能更新，哈希只描述本轮取得的响应。

## 五、排除了两项错误的试听推断

| 入口 | 作者标注的范围 | 与目标的关系 |
|---|---|---|
| [2023 SoundCloud S11](https://soundcloud.com/yoakemae/kumorigumo_2023xfade) | Tr1–6 Crossfade Demo | 两首目标为 CD bonus 第 9／11 首；不能把此预览计为目标试听 |
| [2025 SoundCloud S12](https://soundcloud.com/yoakemae/yoake2025xfade) | 第 2 幕 crossfade | 两首目标列在第 1 幕；不能因说明栏列全专辑曲单就判定试听覆盖它们 |

以上是对作者标示范围的核查，没有逐秒听辨这两段 crossfade。2023 曲序依据 [BOOTH S13](https://booth.pm/ja/items/4721179)，2025 幕次依据 [作者曲目表 S07](https://raymaykikou.com/works/bwcd2502.html)。

作者嵌入的 [YouTube 宣传片 S14](https://www.youtube.com/watch?v=XOoYSsVH6Q8) 已核对公开 watch／oEmbed 元数据：作者为 dawn-system，长度字段 140 秒。但未验证目标单曲在其中出现，也没有因它与 SoundCloud 长度接近就判断两个文件相同。AWA、Spotify 和 YouTube Music 只作为当前发行的其他入口保留，不作为多份独立的 2005 证据。

## 六、检索覆盖与负结果

本轮日志包含 **278 条逐项操作记录**，覆盖检索、页面打开、API 查询、文件请求及基线读取。它不是独立来源数量；重复核对、批量搜索与请求失败都有记录。聚合搜索结果不能可靠分配给某一子查询时，日志明确标为同批结果，不伪造逐问命中关系。

| 路线 | 本轮结果 | 保留的限制 |
|---|---|---|
| 作者旧站的实际链接 | 已读主页、链接页、问卷和一级音乐菜单；下级目录回放未取得 | 请求所指定时间与实际返回的捕获时间可能不同 |
| 更早 Infoseek 问卷 | 实际返回 2017 年捕获的维护门户重定向包装页 | 传输 HTTP 200 不等于获得旧问卷；归档内状态为 302 |
| 游戏音楽館五个格式库 | 以投稿名 yoa／曲名 週休 共 10 次查询，均明确未检出 | 两个正例控制成功；仅限这些字段、词形和格式库，不覆盖所有别名 |
| MIDI 扩展名／目录索引 | 部分 CDX 请求 503 或超时 | 查询受阻；不能解释成没有归档 |
| Internet Archive item 元数据 | 两首题名＋作者、highoc-nostalgy 精确检索返回零项；ennui 查询为后台错误 | item 元数据检索不等于检索所有 WARC 内部内容；HTTP 200 的错误 JSON 也没有当作成功 |
| Arquivo.pt 精确 URL 历史 | 两个已观察作者站根地址均返回零项 | 不覆盖域名所有子路径及变体 |
| Common Crawl 两个公开索引 | 503／504 | 未取得索引结果；未进行限制绕过 |

同名无关联条目，例如其他作者的 Cloudy Window、未能与 yoa 建立来源关系的账号，均未归入这两首作品。

## 七、证据等级与可直接导入的 JSON

沿用已有调查的五级词汇，并为每条注明适用对象：

| 等级 | 本轮含义 |
|---|---|
| L1 实体可验证 | 实际读取的网页或实际取得的官方预览，必须说明验证的是哪一种实体；不自动代表原始 MIDI |
| L2 元数据留存 | 曲名—URL、目录、平台条目或重定向等信息，尚未取得所指的目标音源 |
| L3 第三方转述 | 第三方作者／作品资料，用作线索，不能取代作者一手材料 |
| L4 推断假设 | 例如把后来路径移到旧域名的候选；必须明确未经原页链接确认 |
| L5 未检索到 | 仅在所记查询范围和本次返回中未检出；不等于全网不存在 |

访问受阻、503、504、后台错误，以及不足以单独分级的混合批次观察，均单列操作结果并保留等级空值，不误标为第三方转述或无存档。

新增卡采用 `schemaVersion: 0.1.0`、`kind: custom-site`，使用新的 site ID，保留原始 URL、实际存档 URL、事件日期、捕获时间、核查时间与证据范围。发行网页没有直接列 FlontDoor 编号，这一点在新增卡里明确说明；2005、2011、2023、2025 的文件身份没有被合并。

导入方法：打开旧站家谱 →「从备份恢复，或导入单张 JSON」→ 选择 `yoa-lineage-additions-2026-12-15.json` → 核对新增卡预览 → 确认导入。它新增一张独立的本轮证据卡，原有七条仍留在原卡。

导入验证使用你指定提交 `8b3ec576e7ac6f473d8b9795fc98982b329987f3` 的原始 `notes-store.js`。该模块的 Git blob SHA-1 已与返回值 `abb3b0aad9c34f8d168f8bd1037963c95180569a` 校验一致。10 项检查全部通过，覆盖空库导入、与原卡共存、原卡内容保持、重复导入跳过，以及 URL／日期／等级等字段保留。结果见 `validation/import-validation.json`，固定基线的取得方式与复跑命令见 `validation/README.md`。

**验证范围是实际导入纯逻辑；未声明进行 Windows 或浏览器界面实机验收。**

## 八、后续最值得追的两个具体目标

1. **作者音乐表正文**：已定位 Infoseek 域名的 `music/music_1/music_1.html`，对应第一期／MIDIFlick。若公开存档或有出处的镜像返回该页，可继续从实际 href 找 `Cloudy Window` 及更早《週休５日》下载，而不用凭曲名猜文件名。
2. **`gw.mid` 的有出处副本**：优先要求能回溯到上述作者站地址的公开文件。取得后先验证 SMF 结构、元数据、哈希和音乐内容，再分别讨论它与 FlontDoor No.3902 及后续发行的关系。

当前两段 2025 官方预览可作为未来内容比对的一端；缺少早期音源时，本轮不作同曲、同编配、同音符或同文件的结论。

## 包内文件

- 单卡 JSON 与本报告。
- `search-log.jsonl`／`search-log.csv`：统一字段的逐项检索与取证日志。
- `cloudy/`、`weekday/`、`listening/`、`root/`：各路线的精简记录、公开 API 字段、预览校验及独立复核。
- `validation/`：固定版本导入逻辑的验证结果、复跑脚本和基线来源说明。
- `SHA256SUMS.txt`：包内交付文件的校验清单。

包中没有完整音乐、整页作者问卷或无关个人资料；所有媒体来源保留原公开入口。调查只读取仓库，未改变 PR、分支或文件。
