# 旧站家谱 V0.2

离线优先的静态证据链页面。记录的是**证据链**，不是宣布找回了整个曲库。

schemaVersion 仍为 **0.1.0**（导出兼容 V0.1）；应用版本号为 V0.2。

顶栏「外观」使用 MeTube 的液态玻璃 / 毛玻璃和几件 React Bits 原生组件。玻璃强度、明暗和动效写在 `jiu-zhan-jiapu-glass`、`jiu-zhan-jiapu-theme`、`jiu-zhan-jiapu-motion`，不读、不改笔记键 `jiu-zhan-jiapu-v0.1-custom-sites`。对照清单见 `third-party/METUBE-PORT.md`。

## 如何打开

1. **双击 / 直接打开**（推荐验证 `file://`）  
   用浏览器打开本目录下的 `index.html`。
2. **本地小伺服**（可选）  
   ```bash
   python3 -m http.server 8765
   ```
   然后访问 `http://127.0.0.1:8765/`。

无需构建步骤，无 npm 依赖。相对路径引用 `css/` 与 `js/`。

## 从 V0.1 迁到 V0.2（跨设备 / 换目录）

`file://` 页面的 `localStorage` **按来源路径隔离**。换了文件夹或换了电脑后，本机旧数据不会自动出现。请从原目录导出备份，再到新目录恢复。不要把空列表理解成资料已经不在原处。

1. **在仍有笔记的目录**：打开页面 → 「备份我的全部笔记」。文件 kind 为 `jiapu-notes-backup`，只含个人笔记，不含内置种子和只读示例。单张卡仍可用「导出 JSON」。
2. **在新目录**：打开本页 → 「从备份恢复，或导入单张 JSON」→ 核对预览（新增 / 相同 / 冲突，或单张的新增 / 跳过 / 冲突）→ 「确认导入所选」。点取消不会写入。
3. 冲突时默认**保留当前记录**；只有勾选「另存为副本」才会新增一张带新 ID 的卡。不会自动覆盖。

内置 FlontDoor 时间线与 No.153 / No.178 **只读**，不会因导入变成重复卡，也不会被导入改写（No.178 不会升格成「已验证文件」）。

## 本机笔记怎么避免被另一页盖掉

新建、编辑、删除、添加或删除证据、导入确认，都走同一条保存路径：

1. 保存前重读最新 `localStorage`。
2. 只把这次的改动合并到相关卡片上，保留其他页新增的卡（按 ID，不整表盲写）。
3. 同一张卡若已被另一页修改或删除，会显示选择：保留当前（放弃本次）、另存副本、返回重看。不会静默覆盖。
4. 存储读失败或内容损坏时禁止写入。若还能读到原文，可以「导出原文用于恢复」。
5. 写入失败时保留原记录和当前表单或导入预览，可以重试，不会提示已经保存。

这不是两页同时写入的原子锁。若两页刚好在重读和写入的缝隙里一起保存，后写入的仍可能盖住先写入的。保护范围是重读合并和同卡冲突检测。

## 页面能做什么

1. 阅读站史时间线，点开来源。July 19, 2006 那张卡（MIDIFlick虎の巻留言互教）默认收起；点开后，留言、教程存档和样例文件头分成几份来源。不画迁移边。
2. **浏览案例**：本机搜索站名、作者、作品、编号，并按证据状态或关系类型筛选。同名不合并。搜「MIDIFlick」「虎の巻」「muracchi」会打开同一张 2006-07-19 留言互教卡。
3. 并排对照 No.153（已验证文件）与 No.178（仅有目录/跳转 + 查询受阻）。
4. 点「另建避难所」「同站换域」「后续发行」，或点关系列表里的一行，查看起点、关系、终点、依据、日期和边界。窄屏先看列表。
5. **建自己的卡** → 添加证据 → 刷新后仍在 → 导出 Markdown / JSON。新卡会进同一份索引。
6. **备份与导入**：备份全部个人笔记，或导入单张 custom-site JSON / 整库 `jiapu-notes-backup`（选文件 → 预览 → 确认）。

## 目录

| 路径 | 说明 |
|------|------|
| `index.html` | 入口 |
| `css/style.css` | 版式与证据状态色 |
| `css/glass-bridge.css` | 把 MeTube 玻璃声明接到本页卡片上 |
| `third-party/metube/` | 从 MeTube-Public 照搬的液态玻璃、毛玻璃和 React Bits 原生文件 |
| `third-party/react-bits-LICENSE.md` | React Bits：MIT + Commons Clause |
| `third-party/METUBE-PORT.md` | 每个文件的来源路径，以及有没有改过 |
| `js/glass-bridge.js` | 挂上 MeTube 玻璃、主题和 React Bits，不接触笔记键 |
| `js/glass-port.test.js` | 检查玻璃脚本没有读写笔记键 |
| `js/data.js` | FlontDoor 种子数据（只读） |
| `js/app.js` | 渲染、建卡、导入、整库备份 |
| `js/notes-store.js` | 重读合并、冲突判断、备份校验（不写 DOM） |
| `js/graph.js` | 证据关系列表、详情和关系图（只读，不改 schemaVersion） |
| `js/examples.js` | MuseWiki、yoa 只读示例（供离线索引；不请求网络） |
| `js/case-index.js` | 跨站案例索引。也收录本机新建或导入的卡 |
| `RELATION-SOURCES.md` | 已证实连线与出处对照；未证实事项没有箭头 |
| `exports/haishi-midi-test.json` | V0.1 真实导出样本（导入自测用） |
| `exports/sample-notes-backup.json` | 假卡整库备份样例（kind `jiapu-notes-backup`，不含真实笔记） |
| `exports/musewiki-migration-card.json` | MuseWiki 迁址示例，schemaVersion 0.1.0，可导入 |
| `exports/yoa-lineage-card.json` | 编入索引的 yoa / ewyn 卡（schemaVersion 0.1.0）。No.3868《Cloudy Window》、No.3902《週休５日》与 2023／2025 发行，可导入 |
| `exports/yoa-lineage-additions-2026-12-15.json` | 第七轮 14 条新增证据，独立卡 ID；作者站 MIDI 链接与 2025 官方短试听分开记录，原 MIDI 未恢复。手动导入后进入本机索引 |
| `exports/yoa-lineage-round8-2026-12-15.json` | 第八轮 8 条新增证据，独立卡 ID；2008 作者曲目表、六条文件链接及两条 YouTube 单曲入口。旧文件未恢复，本轮未播放音频 |
| `exports/yoa-two-works-lineage.json` | 较早一份同题导出，索引不读取它 |
| `TEST-RESULTS-v0.2.md` | V0.2 验收记录 |
| `TEST-RESULTS-notes-backup.md` | 本机笔记防覆盖与整库备份的验收记录 |

## 安全与边界

- 来源只接受 `http` / `https`；未知状态值会拒绝整份导入。
- 用户与导入文字按纯文本显示，不渲染外站 HTML，不加载外站脚本/图片/播放器。
- 不向服务器上传；无账号、无爬虫、无云同步、无媒体托管。
- **不包含 MIDI 二进制。**

## 时区

Asia/Shanghai (UTC+8)。Wayback 快照若带 UTC，页面会另注。

## 2026-12-15：yoa 新增证据卡

[下载新增 JSON](exports/yoa-lineage-additions-2026-12-15.json)后，通过上面的单卡导入流程加入本机笔记。它与原卡共存，不替换原有七条。来源、278 条操作日志及验证边界见[第七轮研究说明](../research/07-yoa-lineage/README.md)。


## 2026-12-15：yoa 第八轮新增证据卡

[下载第八轮 JSON](exports/yoa-lineage-round8-2026-12-15.json)后按单卡流程导入。它使用独立卡 ID，与最初 7 条、第七轮 14 条共存，合计 3 张卡、29 条记录；重复导入跳过。10 项固定导入逻辑与备份往返检查通过，原有 21 条保持不变。关键来源、100 条操作日志与复核边界见[第八轮研究说明](../research/08-yoa-catalog/README.md)。

本轮确认目录中的真实链接及平台元数据，没有取得旧 MIDI／MP3／歌词字节，也没有实际播放新找到的 YouTube 单曲。记录中的 2025 年发行日与 2026 年视频上传日分别保留。
