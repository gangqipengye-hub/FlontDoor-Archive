# FlontDoor 续查记录

本轮沿着上一轮的作品 No. 153 和 FlontDoor避難所继续追查，新增 74 项 HTTP 请求记录和 37 条公开检索式。档案时间均为 UTC。曲目页面显示的时间沿用原格式。

## 1. 作者站多找到两条压缩包线索

[L1-实体可验证] **2002 年 6 月 23 日**的 cosmic blue MP3 目录能够读取。作者把《悲しみの棲む森》的 VSC、XG 两个版本各提供为 MP3 和 LZH。LZH 文件名来自当年 HTML 中下载链接的 `down` 参数。 [作者站 MP3 目录][mp3-archive]

| 版本 | 原目录列出的 MP3 | 原目录列出的 LZH |
|---|---|---|
| Roland VSC | `VSCkanashii.mp3` | `mp3_VSCkanashii.lzh` |
| Yamaha XG | `XGkanashii.mp3` | `mp3_XGkanashii.lzh` |

[L5-未检索到] 两个 LZH 的原址在 `www.ismusic.ne.jp` 和裸域 CDX 中均为空，两个原始 `lime.cgi` 下载链接的精确 CDX 也为空。两个 MP3 的裸域查询也为空。另有一条 2004 年 XG CGI 查询收到 429，保留为接口受限。可查到的是四种历史分发条目，恢复的本体仍为此前验证的 MIDI。 [MP3 目录][mp3-archive] · [已恢复的 MIDI][sample] · `evidence/http-probes.jsonl`

## 2. 避难所链接的可见时间延长到 2010 年

[L1-实体可验证] 从 `xhqjs083` 账户根页逐个回放。2007-02-21、2007-09-20、2008-12-07、2009-05-01、2010-01-12 和 **2010-04-23** 的页面都仍链接到 `flont_door/index.html`。**2014-01-27** 和 **2015-05-24** 的根页已没有此链接。这限定的是入口链接从可见到消失的区间。 [2010 年保留入口的首页][geo-2010] · [2014 年首页][geo-2014] · [2015 年首页][geo-2015]

[L5-未检索到] 2010 年 4 月的 Availability API 查询仍指向 **2008 年 12 月 16 日**的避难所框架页。针对 `fd_top.html` 和 `fd_bottom.html`，`www.geocities.jp`、`geocities.yahoo.co.jp` 和 GeoLog 镜像 URL 的精确 CDX 均为空。GeoLog 当前入口回落到 Wayback 的 2018 年 404。立命馆大学 GeoCities 检索入口和 Common Crawl 查询分别受 403、503 限制。尚未确认两个子页的正文或停用日期。 [Availability 查询][geo-availability] · [GeoCities 检索项目说明](https://note.com/kotoribox/n/na138be342dd6) · `evidence/http-probes.jsonl`

## 3. 三首同作者作品的详情页可以读到

[L1-实体可验证] 沿 `mana` 的作者页和原曲库链接，实取了以下三首作品的详情页。标题、作者、编号和文件主名均在原站正文有据。个人站「作成日」另列为独立记录。 [FlontDoor 作者页][author] · [cosmic blue 曲目表][cosmic]

| FlontDoor 编号 | 原站曲名 | 已证实的文件名 | FlontDoor「更新日」 | cosmic blue「作成日」 |
|---|---|---|---|---|
| 97 | dance again | `dance_again.mid` | 7月23日(月)1時19分 | 不明 |
| 178 | 夜のヒミツ基地 | `kichi.mid` | 10月5日(金)4時8分 | 01/10/15 |
| 188 | ラピスラズリ - lapis lazuli - (XG) | `lapis_lazuli.mid` | 10月12日(金)1時33分 | 01/10/12 |

[No. 97 详情][work97] · [No. 178 详情][work178] · [No. 188 详情][work188]

[L2-元数据留存] No. 178 的 MIDI／FLK 和 No. 188 的 MIDI 均保存了原始 CGI 到 `gztmp/` 的重定向，已回放的目标都返回 404。No. 97 的 MIDI 和 FLK CGI 精确 CDX 均为空。因此这三首新增的是作品档案。No. 178 两个站点日期字段含义不同，首发时间仍未核定。 [No. 178 MIDI 入口][work178-midi] · [No. 188 MIDI 入口][work188-midi] · `evidence/http-probes.jsonl`

[L2-元数据留存] 此前在曲库发现的受本曲启发之作《蒼》（SHIN，No. 158），本轮证实 MIDI 中转文件名为 `ao.mid`。2002 年 7 月的 CGI 归档重定向至 `gztmp/ao.mid`，目标回放为 404，精确 CDX 为空。 [2001 年曲库][catalogue] · [No. 158 MIDI 入口][work158-midi]

## 4. 两套公开 MIDI 索引已实际比对

| 证据等级 | 索引 | 实际比对结果 |
|---|---|---|
| [L5-未检索到] | Lakh MIDI 公开文件名索引 | 下载并解析了 **178,561 个 MD5 键**。样本解包后 MD5 `c6c0c00cb657e8bb1e757b2fc4fc6eaf` 未命中。四首已知文件名，以及 `flontdoor`、`flont_door`、`xhqjs083`、`cosmic_blue` 和日文原题均无匹配路径。 |
| [L5-未检索到] | 2009 GeoCities MIDI Collection V1.2 | 实取公开 `list.txt`，逐行检查 **50,613 行**，含目录行。上述文件名和路径线索均未命中。本轮核查覆盖文件列表。 |

[L1-实体可验证] 上表计数来自下载的实际索引。Lakh 的项目页所描述的是数据集规模，和这份实际解析的索引键数分别记录。2009 GeoCities MIDI Collection 的清单只能用于检索其中列出的文件名。两项检查均无法排除内容有改动且改名的副本。 [Lakh 项目](https://colinraffel.com/projects/lmd/) · [Lakh 文件名索引](https://colinraffel.com/projects/lmd/md5_to_paths.json) · [GeoCities MIDI 清单](https://archive.org/download/TheGeocitiesMidiCollectionVersion1.2/list.txt)

## 复核材料

`evidence/http-probes.jsonl` 记录请求、HTTP 状态、重定向、回放头和响应哈希。`evidence/corpus-check.json` 记录索引和 MIDI 的校验值。`check_corpus.py` 使用 Python 标准库对同一份解包 MIDI、Lakh JSON 和 GeoCities 清单复跑比对。证据包收录工具和观察记录，音频沿用原始存档链接。

[mp3-archive]: https://web.archive.org/web/20020623160114id_/http://olive.zero.ad.jp:80/cosmic_blue/mp3.html
[sample]: https://web.archive.org/web/20021031010422id_/http://www.rukaf.net/flontdoor/user/rop/kanashii.mid
[geo-2010]: https://web.archive.org/web/20100423192812id_/http://music.geocities.jp/xhqjs083/
[geo-2014]: https://web.archive.org/web/20140127001604id_/http://music.geocities.jp/xhqjs083/
[geo-2015]: https://web.archive.org/web/20150524233934id_/http://music.geocities.jp/xhqjs083/
[geo-availability]: https://archive.org/wayback/available?url=http%3A%2F%2Fmusic.geocities.jp%2Fxhqjs083%2Fflont_door%2Findex.html&timestamp=20100423192812
[author]: https://web.archive.org/web/20050516121813id_/http://www.rukaf.net/flontdoor/lib.cgi?action=userlist_userpage&command=rop&return=main.cgi
[cosmic]: https://web.archive.org/web/20041221094659id_/http://olive.zero.ad.jp/cosmic_blue/midi.html
[work97]: https://web.archive.org/web/20020721221315id_/http://www.rukaf.net:80/flontdoor/lib.cgi?action=filelist_viewall&command=97&return=lib.cgi?action=filelist_order
[work178]: https://web.archive.org/web/20030518210743id_/http://www.rukaf.net:80/flontdoor/lib.cgi?action=filelist_viewall&command=178&return=lib.cgi?action=filelist_order
[work188]: https://web.archive.org/web/20030520210140id_/http://www.rukaf.net:80/flontdoor/lib.cgi?action=filelist_viewall&command=188&return=lib.cgi?action=filelist_order
[work178-midi]: https://web.archive.org/web/20020724160530id_/http://www.rukaf.net/flontdoor/lib.cgi?action=getfile&number=178&type=midi
[work188-midi]: https://web.archive.org/web/20020725012217id_/http://www.rukaf.net/flontdoor/lib.cgi?action=getfile&number=188&type=midi
[work158-midi]: https://web.archive.org/web/20020724005625id_/http://www.rukaf.net/flontdoor/lib.cgi?action=getfile&number=158&type=midi
[catalogue]: https://web.archive.org/web/20011225232458id_/http://www.rukaf.net/flontdoor/lib.cgi?action=filelist_order
