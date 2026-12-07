# TEST-RESULTS-v0.2 — 旧站家谱

- 测试时间：2026/12/7 10:06:51 Asia/Shanghai (UTC+8)
- 打开方式：`file:///workspace/jiu-zhan-jiapu/index.html`
- 浏览器：Google Chrome headless via puppeteer-core（两个独立 userDataDir 模拟设备 A/B）
- 实际手机：没测

## 结果摘要

- 自动化通过：30
- 自动化失败：0
- 实际手机：没测

## 分项

- ✅ **第一屏论题句保留** — 我们记录的是一条证据链，不是宣布找回了整个曲库。
- ✅ **可见版本 V0.2** — V0.2 · schema 0.1.0（兼容 V0.1 导出）
- ✅ **No.178 初始状态** — 仅有目录/跳转
- ✅ **设备A：两证据已保存** — ["开站公告","目录页快照"]
- ✅ **设备A：写出导出 JSON** — /workspace/jiu-zhan-jiapu/exports/roundtrip-from-A.json
- ✅ **设备B：初始无自定义卡** — 0
- ✅ **设备B：预览显示将新增** — 预览：将新增 1 张，跳过 0 张。站点：「往返验收站 A」· ID：site-mxcmqii8-ku5q0 · 证据 2 条 · schema 0.1.0动作：新增
- ✅ **取消确认：未写入** — 0
- ✅ **设备B：导入后证据/日期/状态完整** — [{"id":"ev-mxcmqiky-6iglq","title":"开站公告","claim":"主张一：公告存在（测试）","status":"当年公告","source":"https://example.com/a/announce","dateType":"event","eventDate":"2004-01-02","snapshotTime":null,"queryTime":n
- ✅ **设备B：刷新后仍在** — 往返验收站 A
- ✅ **设备B：可继续编辑** — 3
- ✅ **设备B：再导出含 3 条证据** — 3
- ✅ **导入后 No.178 仍为仅有目录/跳转** — 仅有目录/跳转
- ✅ **V0.1 样本 schemaVersion** — 0.1.0
- ✅ **导入真实 V0.1 haishi JSON** — 往返验收站 A,海市 MIDI 社
- ✅ **重复导入预览为跳过** — 预览：将新增 0 张，跳过 1 张。站点：「海市 MIDI 社」· ID：site-mxcm3l30-0619b · 证据 1 条 · schema 0.1.0动作：跳过（同 ID 且内容相同）
- ✅ **重复导入确认后数量不变** — 2
- ✅ **冲突预览** — 预览：将新增 0 张，跳过 1 张。 发现 ID 冲突。站点：「海市 MIDI 社」· ID：site-mxcm3l30-0619b · 证据 1 条 · schema 0.1.0动作：冲突（同 ID 内容不同）— 默认保留本机版冲突 ID：site-mxcm3l30-0619b。本机「海市 MIDI 社」vs 导入「海市 MIDI 社」。同名不等于同 ID
- ✅ **冲突默认保留本机** — 已编辑摘要：仍为测试样例，刷新后应保留。
- ✅ **冲突勾选副本后新增且原卡未改** — 海市 MIDI 社（导入副本） / site-mxcmqjtd-7z0wv
- ✅ **损坏 JSON 报错且不写入** — 校验失败：JSON 解析失败：Expected property name or '}' in JSON at position 1 (line 1 column 2)
- ✅ **损坏 JSON 后数量不变** — 3
- ✅ **未知 schemaVersion 拒绝** — 校验失败：未知 schemaVersion：「9.9.9」。本页接受 0.1.0 / 0.2.0（与 V0.1 导出兼容）。
- ✅ **built-in-seed 拒绝** — 校验失败：这是内置种子导出（built-in-seed），不会导入为自定义卡，以免与只读 FlontDoor 案例重复。
- ✅ **未知状态「文件已找回」拒绝** — 校验失败：未知状态值：「文件已找回」。允许：已验证文件、仅有目录/跳转、查询受阻、尚未证实、当年公告、使用迹象
- ✅ **拒绝升格状态后 No.178 仍未变** — 仅有目录/跳转
- ✅ **320px 无横向溢出** — {"scrollWidth":320,"clientWidth":320}
- ✅ **320px 可建卡**
- ✅ **320px 可预览导入** — 预览：将新增 0 张，跳过 1 张。 发现 ID 冲突。站点：「往返验收站 A」· ID：site-mxcmqii8-ku5q0 · 证据 2 条 · sche
- ✅ **内置时间线仍 4 节点** — 4

## 说明

1. V0.1 源码目录继续演进，未从零重建；`jiu-zhan-jiapu-v0.1.zip` 字节未改。
2. 导入真实 `exports/haishi-midi-test.json`（schemaVersion 0.1.0）成功。
3. 冲突默认保留本机；勾选副本才新增。取消确认不写入。
4. 未知状态「文件已找回」、未知 schema、损坏 JSON、built-in-seed 均拒绝；No.178 不被导入升格。
