# FlontDoor 原站与旧曲库补查

这份补查更新了初查关于建站日期和曲库规模的证据。新增结果来自旧域名快照、原站页面、旧曲库两期带链接的档案，以及目标 MIDI 回放头对应的 ARC 元数据。档案时间均为 UTC。

## 建站、迁站与计数

| 证据等级 | 核验结果 | 来源 |
|---|---|---|
| [L1-实体可验证] | 2001 年 6 月 26 日的原站正文页脚自述 FlontDoor 始于 **2000-05-28**，`www.flontdoor.com` 自 **2001-02-01** 启用，`www.rukaf.net/flontdoor` 自 **2001-06-12** 启用。旧域名 2001 年 3 月有可读首页，7 月有迁往 rukaf.net 的公告。 | [原站页脚][main2001] · [旧域名首页][oldhome] · [迁站公告][move] |
| [L1-实体可验证] | 2002-08-08 首页显示 **877 首当前登记作品**。2005-09-06「新曲情報」显示 **1,914 首当前登记作品**、最新可见编号 4009。2006-05-02 首页收录作品至少到编号 **4191**。编号和在册量分别记录。 | [2002 年首页][main2002] · [2005 年新曲页][new2005] · [2006 年 5 月首页][may2006] |
| [L1-实体可验证] | 2006-05-02 首页计数表中 **56,368** 对应 `MIDIFlick` 标签，`Download` 一栏显示 **85,618**。2005-11-09 同一 `MIDIFlick` 栏为 **54,112**。这两个页面为约 **56,000** 的数字提供了可查的上下文。累计曲数仍待独立证据。 | [2005 年首页][nov2005] · [2006 年 5 月首页][may2006] |
| [L1-实体可验证] | 2006-05-02 首页是完整的 FlontDoor 页面，2006-06-26 作品列表路径已显示域名停放页。两次观察支持原站在 5 月至 6 月之间出现失效。 | [2006 年 5 月首页][may2006] · [2006 年 6 月作品列表路径][jun2006] |

[L4-推断假设] 初始案卷的「约 56,000 首」可能误读了 `MIDIFlick` 栏的数值，依据是 2006 年首页的 56,368 与原说法相近，且同站曲库另有明确的在册计数。该栏具体计量口径与全站最终累计投稿总量仍待查。 [2006 年 5 月首页][may2006] · [2005 年新曲页][new2005]

[L3-第三方转述] 2006 年 6 月 30 日的博客和 mixi 社群分别提到停摆与避难所。两处记述和原站快照时间相符，正式关站日仍未核实。 [避难所发起者的博客](https://blog.livedoor.jp/dtm_0714/archives/50517192.html) · [mixi 社群](https://mixi.jp/view_community.pl?id=542228)

## 旧域名下的 BMS 作品集

[L1-实体可验证] 旧域名 2001 年 3 月 6 日的 BMS 作品集提取了 **240 条作品记录**。5 月 23 日的版本提取了 **362 条**，编号范围 1–363，缺 344。5 月版本逐条提取了 **362 个 MIDI 原始地址、361 个 LZH 原始地址**。No. 160 的一行只有 MIDI 下载链接。2001 年 12 月和 2002 年 8 月 rukaf.net 上的《過去の作品集》两份快照，在编号、曲名、文件主名、署名四列一致，共 362 条。 [3 月带链接曲库][bmsmarch] · [5 月带链接曲库][bmsmay] · [12 月旧作表][bmsdec] · [2002 年旧作表][bms2002]

[L1-实体可验证] 旧曲库 No. 1 是《鳥の人》，后来曲库 No. 1 是《Default》。编目时应为两套编号保留来源。旧曲库中的 `kanashimi.mid` 对应 No. 228、shinn 的《悲しみを乗り越えて》，应与 mana 的 `kanashii.mid` 分开。 [5 月旧曲库][bmsmay] · [2001 年 12 月新曲库][newcat]

[L5-未检索到] 按原链接回放了七个不同的旧作 MIDI 地址和三个旧作 LZH 地址，目标回应均为 404；同一 URL 的少量精确 CDX 也没有可用捕获。另查后来曲库的 12 个作品，取得 No. 46、1099、1118 的详情；No. 1099、1118 的 MIDI CGI 保留了 `river.mid`、`tehugu.mid` 两条跳转，目标也返回 404。详细 URL 与状态见证据包。 [旧曲库原链接][bmsmay] · [No. 1099 详情][river] · [No. 1118 详情][tehugu]

## 取回的原始发行包

[L1-实体可验证] 从旧域名的官方软件入口实际下载并校验了 **BeingMidiStdio++pro 1.14** 的 `bpf114.lzh`。Wayback 捕获为 **2001-06-03 02:28:08**。原始响应为 **90,437 字节**。按 CP932 读取 LHa 头后，静态解开并核验 **10 个成员**，包括程序、手册和 `dawn_retry.bpf`、`p-sing2.bpf` 两份工程样例。成员名称、字节数和 SHA-256 均记录在证据清单。验收范围为静态阅读，程序运行和跨系统兼容性仍待实测。 [官方软件说明][bpfdoc] · [原始 LHa 文件][bpf]

| 校验对象 | SHA-256 |
|---|---|
| `bpf114.lzh` | `4de4540b828cd9be9b8d15ef93491f2f32b6bfcb65c8326495e341bfb00edc2b` |

[L5-未检索到] MIDIFlick 2.06 的历史软件下载 CGI 回放正文是 Forbidden，直链的已见捕获是 HTML 域名停放页。旧 BMS 3.62、BMS 1.22 与转换工具的已核查入口也未得到二进制。 [MIDIFlick 历史下载记录][mflk] · `evidence/http-probes.jsonl`

## 目标 MIDI 的三份 ARC 来源

[L1-实体可验证] 将 `kanashii.mid` 三份实际 Wayback 回放的 `X-Archive-Src` 对照到同一个 Internet Archive Item。公开元数据逐一列出三份 ARC 原档和各自的索引文件名，文件元数据标为受限。通过公开下载端点请求首条 ARC 的索引得到 **HTTP 401**，所以本轮的 ARC 结果为来源定位。 [IA Item 元数据][arc] · [目标 MIDI 原样回放][target]

| 回放时刻 | ARC 文件 |
|---|---|
| 2002-10-31 01:04:22 | `cgi2.archive.org.wb_urls.20021031042738.arc.gz` |
| 2002-10-31 01:04:43 | `cgi4.archive.org.wb_urls.20021031050856.arc.gz` |
| 2002-10-31 01:05:18 | `cgi3.archive.org.wb_urls.20021031023510.arc.gz` |

证据包含 92 项 HTTP 观察记录、20 条公开检索式、旧曲库 CSV、复跑脚本和二进制校验清单。历史作品与软件通过来源链接获取。

[main2001]: https://web.archive.org/web/20010626132415id_/http://www.rukaf.net:80/flontdoor/main.cgi
[oldhome]: https://web.archive.org/web/20010302135018id_/http://www.flontdoor.com/
[move]: https://web.archive.org/web/20010721225017id_/http://www.flontdoor.com/
[main2002]: https://web.archive.org/web/20020808182211id_/http://www.rukaf.net:80/flontdoor/main.cgi
[new2005]: https://web.archive.org/web/20050906212640id_/http://www.rukaf.net/flontdoor/main.cgi?page=new
[nov2005]: https://web.archive.org/web/20051109030650id_/http://www.rukaf.net:80/flontdoor/main.cgi
[may2006]: https://web.archive.org/web/20060502011434id_/http://www.rukaf.net:80/flontdoor/main.cgi
[jun2006]: https://web.archive.org/web/20060626034829id_/http://www.rukaf.net:80/flontdoor/lib.cgi?action=filelist_order
[bmsmarch]: https://web.archive.org/web/20010306004237id_/http://www.flontdoor.com/bms_file.html
[bmsmay]: https://web.archive.org/web/20010523160023id_/http://www.flontdoor.com/bms_file.html
[bmsdec]: https://web.archive.org/web/20011213082518id_/http://www.rukaf.net/flontdoor/old_bmsfile.html
[bms2002]: https://web.archive.org/web/20020829183638id_/http://www.rukaf.net/flontdoor/old_bmsfile.html
[newcat]: https://web.archive.org/web/20011225232458id_/http://www.rukaf.net/flontdoor/lib.cgi?action=filelist_order
[river]: https://web.archive.org/web/20020829174743id_/http://www.rukaf.net:80/flontdoor/lib.cgi?action=filelist_viewall&command=1099&return=main.cgi
[tehugu]: https://web.archive.org/web/20020829175906id_/http://www.rukaf.net:80/flontdoor/lib.cgi?action=filelist_viewall&command=1118&return=main.cgi
[bpfdoc]: https://web.archive.org/web/20010523124118id_/http://www.flontdoor.com/bpf_pr.html
[bpf]: https://web.archive.org/web/20010603022808id_/http://www.flontdoor.com/download/bpf114.lzh
[mflk]: https://web.archive.org/web/20050923221956id_/http://www.rukaf.net/flontdoor/dc/dc.cgi?url=http://www.rukaf.net/flontdoor/mflk206.lzh
[arc]: https://archive.org/metadata/cgi2.wb_robots.20021101062333-c
[target]: https://web.archive.org/web/20021031010422id_/http://www.rukaf.net/flontdoor/user/rop/kanashii.mid
