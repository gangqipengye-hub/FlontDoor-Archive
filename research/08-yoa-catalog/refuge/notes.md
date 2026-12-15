# 第八轮：FlontDoor 避难所／GeoCities 支线

检索日：2026-12-15（Asia/Shanghai）。本支线先读取第七轮公开日志与已保存来源，避开已做过的现代发行试听。本轮新增 **21 项请求**：公开 HTTP 9 项、搜索查询 7 项、网页打开 4 项、实际链接点击 1 项。没有修改远端仓库。

## 结果

**没有恢复两首目标的 MIDI，没有新增目标音频，没有作音源同一性比对。** 本支线的推进是取得可复核的避难所域名索引，读到更早的 BMS 目录，以及明确哪些大型归档路线不应误用。

### 1. fdist 公开路径索引本轮成功返回

第七轮的 MIDI 过滤查询曾失败。本轮改用该域名的公开 CDX 前缀查询，保留所有历史状态并按 `urlkey` 折叠，返回 **38 个路径**：历史 HTTP 200 为 20 条、302 为 9 条、404 为 9 条。本次索引请求本身为 HTTP 200。

响应中的路径主要位于 `/bms/`，还有少量 `/music/` 与其他路径；没有 `.mid` 后缀或两首目标标题。这里只检查了返回的 URL 文字，没有下载或解包其中的 ZIP，不能据此说全站或全部时点都没有两首作品。

精确请求、响应哈希与全部返回行见 `fdist-url-index.json`、`log.jsonl` 的 `RF-H04`。

### 2. 2012 BMS 页留下另一个真实下载域名

沿上述索引实际条目读取到 [2012-08-06 09:59:52 UTC BMS 目录](https://web.archive.org/web/20120806095952/http://fdist.ps.land.to/bms/music_bms.html)，匿名 GET 成功并以 CP932 严格解码。该捕获不同于第七轮已读的 2015 页面。

页面有 **7 条实际下载 href** 指向 `http://yasuragi.is.land.to/bms/`，并有旧 TmBox 试听链接。原样链接与解析后的原始 URL 见 `observed-bms-links.json`。正文没有命中 `Cloudy`、`cloudy`、`週休`、`gw.mid`、`ewyn` 或两首旧编号。

本支线仅发出一次 `yasuragi.is.land.to/` 根域名前缀索引，结果为 25 秒读取超时；没有把它解释成不存在。`/music/` 的进一步核查由并行目录支线负责，本支线没有重复查询。现有 BMS href 不足以把该域名所有内容归为作者个人作品，也不足以关联两首目标。

### 3. GeoCities 避难所仍只有关系证据

[mixi 的公开 FlontDoor 社区介绍](https://mixi.jp/view_community.pl?id=542228)直接链接 `http://music.geocities.jp/xhqjs083/flont_door/`，并提到原站消失后建立避难所。页面标示更新日期 2020-04-02，含 2006/06/30 与 2006/07/28 的历史文字；本轮读取的是当前公开页，不能当作 2006 年存档捕获。

该避难所地址的 Availability 返回空；避难所前缀 CDX 超时、账户前缀 CDX 返回 503。Archive.org item 元数据精确检索 `xhqjs083` 为零项。各结果分开保留，均不构成“没有任何存档”的证明。

搜索还返回了 [2006-06-30 的建立者博客候选](https://blog.livedoor.jp/dtm_0714/archives/50517192.html)。本轮网页打开失败、匿名 GET 返回 503，HTTPS 精确 URL 的 Availability 为空，因此只保留为搜索索引层的线索，未声称取得博客正文或其实际下载 href。

### 4. 大型 MIDI 合集与日本 GeoCities 不能混为一谈

沿 [ArchiveTeam 的 GeoCities 说明页](https://wiki.archiveteam.org/index.php/GeoCities)实际链接读到 [GeoCities MIDI Collection 2009](https://archive.org/details/archiveteam-geocities-midi-collection-2009)。其公开页面明确显示 `Access-restricted-item: true`，并说明部分文件曾任意重命名。本支线停在公开说明页，没有请求受限媒体、文件清单或其他服务器地址。必要的公开元数据与停止决定见 `access-restriction-decision.json`。

[日本 GeoCities 项目页](https://wiki.archiveteam.org/index.php/GeoCities_Japan)明确区分日本服务与 2009 年关闭的国际服务，并将日本项目标为部分保存、数据链接带锁。由此，本轮没有把同一账号名直接拼接为 OoCities 或 Geocities.ws 的所谓镜像地址，也没有请求受限 WARC。该边界不能替代对目标账户的具体检索。

## 交付范围与证据等级

- `findings.json`：7 条发现／限制记录。目录及索引可读不代表 MIDI 已恢复。
- `log.jsonl`：21 项逐条记录，含 UTC 请求时间、来源、查询、返回结果、等级及适用范围。访问失败等级为 `null`，查询成功后的空结果限于相应范围标 L5。
- `fdist-url-index.json`：38 个公开索引行与响应校验值。
- `observed-bms-links.json`：2012 页面中指向新下载域名的 7 条实际 href。
- `access-restriction-decision.json`：公开限制标记、命名风险与停止决定。

`internal/` 仅用于研究过程中保存原始网页／工具响应和脚本，不属于公开交付内容。没有整页复制、音乐本体、私密账户资料或联系他人的操作。

网页工具响应的哈希明确标为工具响应 JSON 哈希；只有普通 HTTP 响应的哈希才描述原始响应字节。网页日期、事件文字与实际 Wayback 捕获时间分别记录。
