# FlontDoor Research Toolkit

## 中文

本项目用 Python 3 标准库复核 FlontDoor 存档、提取 MIDI 元数据和整理作品目录。源站作品仍适用作者各自的使用说明。包内包含证据摘要、目录和真实请求记录。MIDI 和 WARC 的出处由原始存档链接提供。

~~~sh
curl -fLsS --max-time 40 \
  'https://web.archive.org/web/20021031010422id_/http://www.rukaf.net/flontdoor/user/rop/kanashii.mid' \
  -o kanashii-response.gz
python3 smf.py kanashii-response.gz --extract kanashii.mid > inspection.json
python3 archive.py cdx www.rukaf.net/flontdoor/user/rop/kanashii.mid
~~~

先对照 `evidence/kanashii-smf.json` 的两种哈希。解包命令只创建新文件。已知样本是 gzip，也支持直接读取 SMF。完整校验应同时保留源 URL、HTTP 响应头、原字节和提取后的哈希。

~~~sh
python3 archive.py cdx www.rukaf.net/flontdoor/user/rop/ \
  --scope prefix --from 2000 --to 2007 --limit 100 --pages 3
python3 archive.py links saved.html http://www.rukaf.net/flontdoor/main.cgi --relevant-only
python3 archive.py scan-index xhqjs083 authorized.cdx.gz
python3 catalogue.py 20011225232458 catalogue-2001.html > work-index.csv
~~~

CDX 接口出错时命令以非零状态结束。若接口返回续查键，可用 `--resume-key` 接续。JSON 中的 `has_more` 表明是否仍需分页。只对可访问的索引或分卷做小批量检索。拿到授权的 WARC 记录地址后，先用 CDXJ 的 URL、时间戳、字节偏移和压缩长度核对单条记录。复核 gzip member、WARC 头、嵌入式 HTTP 与 payload digest。若记录为 revisit，沿原记录指针继续查。该步骤为后续作业方案，本轮没有成功获取受限 WARC 分卷本体。

目录 CSV 来自已验证的三个快照。文本列导入时选用文本类型以保持曲名和记号。合并时保留快照时间，用作品编号做跨快照连接，对曲名或作者变化保留多个观察值。对名字相同的 MIDI，优先比对解包后 SHA-256。旋律比对仅用于产生待验证候选。

## 日本語

FlontDoor の保存資料を調査するためのツールです。作品番号、曲名、作者名義、保存日時、元の URL を記録します。実ファイル、資料上の記録、第三者の言及を区別して扱います。作品や音源の再配布については、作者の利用案内と許諾をご確認ください。情報提供の文面は `CONTACT-JA.md` にあります。

## English

The toolkit inspects captured Standard MIDI Files, follows links in saved Japanese HTML, queries Wayback CDX and extracts observed catalogue records. The JSON and CSV evidence preserve capture dates and observed metadata. If you contribute a lead, include its original URL, archive timestamp, credited handle, and a SHA-256 when you have the bytes. Confirm permission before publicly sharing a recovered recording or project file.

The 0BSD license applies to the three Python tools. It does not grant rights to the archived material.
