# yoa 两首作品：第七轮研究与 GitHub 同步

调查日期：2026-12-15（Asia/Shanghai）。研究与导入验证基线为 PR #13 的提交 `8b3ec576e7ac6f473d8b9795fc98982b329987f3`。

## 本轮材料

- [完整研究报告](FlontDoor-Yoa-Round7-Report.md)：作者旧站实际链接、存档捕获时间、发行来源链及结论边界。
- [可导入的新增证据卡](../../jiu-zhan-jiapu/exports/yoa-lineage-additions-2026-12-15.json)：14 条新增记录，与原有七条证据卡使用不同的 site ID。
- [逐项日志 JSONL](search-log.jsonl) / [CSV](search-log.csv)：278 条检索、打开、点击、请求及基线读取记录；不是 278 个独立来源。
- [导入验证结果](validation/import-validation.json) / [复跑方法](validation/README.md)：固定版本的 10 项纯逻辑检查通过；未声明浏览器或 Windows 界面验收。
- [核查摘要](summary.json)与 [SHA-256 清单](SHA256SUMS.txt)。

`yoa-lineage-additions-2026-12-15.json` 在本目录和 `jiu-zhan-jiapu/exports/` 中逐字节一致，SHA-256 为 `56705d0a0827fa4b3b0ff5e435bd0ae75597a86512dc7431ee4df9c92e776903`。本目录副本保留证据包原有布局，方便执行校验脚本；应用的常用下载入口位于 exports。

## 主要结果与边界

1. 作者 2011 年修订问卷的 2012 年存档实际链接《週休５日》至 `http://ennui.in/yoa/music/music1/gw.mid`。链接已定位，MIDI 字节尚未取得，也未认定它等于 2005 年 No.3902 的原件。
2. 同页提及 `Cloudy Window -Long Version-` 制作计划；不据此宣称长版已完成或与后来发行是同一文件。
3. 两首 2025 版的官方约 30 秒预览成功取得并完整解码。音频本体未包含在本目录中，来源与校验结果见 `listening/`。
4. 两首原始 MIDI 恢复数为 0，跨版本音源同一性比对数为 0。空结果、访问受阻与未找到文件分别记录。

旧站家谱中选择「从备份恢复，或导入单张 JSON」，选取新增卡并核对预览即可。原有 `yoa-lineage-card.json` 和只读示例保持原样；新增卡不会自动写入个人浏览器笔记。

## 调查阶段与同步阶段

报告、证据卡及验证记录中的「未修改／未推送」、`repositoryModified: false`、`repositoryPushed: false` 和 `repositoryMutations: 0` 描述的是调查与本地交付完成时的状态。用户随后明确授权「同步更新GitHub」，本次提交将这批研究材料发布到后续研究分支。原始研究结论和验证输入未因此改写。

公开同步副本仅处理了一条私人上下文来源：第六轮报告读取记录的个人文件链接在 `root/research-operations.json`、`search-log.jsonl` 和 `search-log.csv` 中替换为 `private-context:FlontDoor-Round6-Report.md`，并注明其不是新增独立历史证据。操作 ID、日期、结果和总数保留；已交付原件未改动。公开副本重新生成本目录的 SHA-256 清单。

本次提交包含可直接浏览的报告、JSON、CSV 和校验脚本，不重复提交旧 ZIP。研究报告和单卡与原交付文件逐字节一致。新增的同步说明位于本 README。

## 校验范围

在本目录运行 `sha256sum -c SHA256SUMS.txt` 可核对本目录的全部交付文件（清单自身除外）。`validation/README.md` 给出取得固定基线与复跑导入验证的命令。未重跑网络检索，也没有新增历史断言。
