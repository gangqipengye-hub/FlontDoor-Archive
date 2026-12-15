# FlontDoor Archive

FlontDoor 是日本早期的 MIDI 投稿站。本项目保存数字考古的报告、可复查的档案来源、曲库目录，以及可复跑的 Python 工具。

## yoa 两首作品：2026-12-15 第八轮研究

第八轮恢复了作者 2008 年曲目表，确认《Cloudy Window》和《週休５日》各自的 MIDI、低音质 MP3 与歌词实际链接，共六条；另沿作者公开曲目表找到两条 YouTube 单曲入口。旧文件仍未取得，本轮未播放音频，跨版本音源同一性尚未判定。

- [第八轮报告与完整日志](research/08-yoa-catalog/README.md)
- [8 条新增证据的可导入 JSON](jiu-zhan-jiapu/exports/yoa-lineage-round8-2026-12-15.json)
- [固定版本导入验证](research/08-yoa-catalog/validation/import-validation.json)：10 项通过；与最初 7 条及第七轮 14 条共存，原有 21 条保持不变。
- 本轮逐项记录 100 次检索与核查操作；这不是 100 个独立来源。

## yoa 两首作品：第七轮研究

第七轮调查定位了《週休５日》的作者站实际 MIDI 链接，并核验两首 2025 发行版的官方短试听。两首 2005 原始 MIDI 仍未取得，未作跨版本音源同一性判定。

- [研究报告与完整日志](research/07-yoa-lineage/README.md)
- [14 条新增证据的可导入 JSON](jiu-zhan-jiapu/exports/yoa-lineage-additions-2026-12-15.json)
- [固定版本导入验证](research/07-yoa-lineage/validation/import-validation.json)：10 项通过；原有七条证据保持不变。

## 已核验成果

| 发现 | 证据 |
|---|---|
| `kanashii.mid` 的正式曲名是 **悲しみの棲む森**，作者 **mana**，账号 `rop`，FlontDoor 编号 **153**。作者站记载作成日为 **2001-09-17**。 | [作品身份记录](research/01-investigation/evidence/work-153.json) · [MIDI 结构和校验值](research/01-investigation/evidence/kanashii-smf.json) |
| 旧域名 `flontdoor.com` 的 2001 年 5 月目录包含 **362 条作品记录**。后来三个目录快照按编号去重提取了 **2,358 个编号**。两套曲库各有编号体系。 | [旧曲库 CSV](research/03-archive-expansion/evidence/bms-live-2001-05.csv) · [较晚目录](research/01-investigation/evidence/) |
| 已从公开档案取回 **BeingMidiStdio++pro 1.14** 发行包，静态核验了 10 个成员。原曲的三个回放对应同一 IA 项目中的三份 ARC。 | [旧发行包校验](research/03-archive-expansion/evidence/bpf114-lha.jsonl) · [ARC 来源](research/03-archive-expansion/evidence/kanashii-arc-provenance.json) |
| 2006 年首页的 **56,368** 位于 `MIDIFlick` 计数栏。累计曲数仍待独立证据。 | [原站计数核查](research/03-archive-expansion/Archive-Expansion.md#建站迁站与计数) |

## 报告和复跑

- [第一轮调查](research/01-investigation/Investigation.md)核对原曲、网页存档和作品目录。
- [第二轮续查](research/02-followup/Followup.md)整理 VSC／XG 历史下载线索、避难所时间线和公开 MIDI 索引比对。
- [第三轮原站补查](research/03-archive-expansion/Archive-Expansion.md)核对建站日期、旧域名、两套编号及原始发行包，并更新第一轮关于建站日期和曲库规模的证据。
- [Python 工具与示例](research/01-investigation/README.md)介绍 SMF 元数据解析、CDX 查询、链接提取和目录导出。

复核 MIDI 时，使用 Wayback 的原始响应作为输入。该快照的 HTTP 正文是 gzip，`smf.py` 可直接读取，并分别输出响应和解包后 SMF 的校验值。

~~~sh
curl -fLsS --max-time 40 \
  'https://web.archive.org/web/20021031010422id_/http://www.rukaf.net/flontdoor/user/rop/kanashii.mid' \
  -o kanashii-response.gz
python3 research/01-investigation/smf.py kanashii-response.gz
~~~

[0BSD 许可](LICENSE)适用于项目中的 Python 工具。报告中的档案链接提供作品和历史软件的出处。公开再分发作品需遵循作者的使用说明。

## 旧站家谱

离线静态页在 [jiu-zhan-jiapu/](jiu-zhan-jiapu/)。用浏览器打开 [jiu-zhan-jiapu/index.html](jiu-zhan-jiapu/index.html)（支持 `file://`）。首页可以浏览案例，也可以建自己的卡。用法见该目录的 README。
