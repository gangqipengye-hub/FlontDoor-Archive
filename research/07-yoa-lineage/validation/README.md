# 导入验证的范围与复跑

导入新增卡本身只需使用旧站家谱的「从备份恢复，或导入单张 JSON」。本目录的脚本用于复核兼容性，不是使用 JSON 的前置步骤。

`import-validation.json` 记录本轮在 Linux / Node v24.24.0 下运行固定版本导入器的结果：10 项通过，0 项失败。未验证浏览器 DOM、原生文件选择器、localStorage 持久化或 Windows 界面。

## 固定的只读输入

两份仓库文件没有重复放入本证据包。复跑时从以下固定提交取得原始字节，存入单独的本地校验目录：

- [notes-store.js](https://raw.githubusercontent.com/gangqipengye-hub/FlontDoor-Archive/8b3ec576e7ac6f473d8b9795fc98982b329987f3/jiu-zhan-jiapu/js/notes-store.js)
- [原有七条证据卡](https://raw.githubusercontent.com/gangqipengye-hub/FlontDoor-Archive/8b3ec576e7ac6f473d8b9795fc98982b329987f3/jiu-zhan-jiapu/exports/yoa-lineage-card.json)

脚本先核对 Git blob SHA-1、SHA-256 和字节数。预期值在 `baseline-provenance.json`，因此换行被转换或取得了不同版本时会明确失败，不会默认为同一输入。

在解压后的证据包根目录运行，替换前两项为本机实际路径：

```bash
node validation/validate-import.cjs \
  --importer /path/to/notes-store.js \
  --baseline /path/to/yoa-lineage-card.json \
  --provenance validation/baseline-provenance.json \
  --card yoa-lineage-additions-2026-12-15.json \
  --out import-validation-local.json
```

脚本只读取指定输入并写出指定结果文件，不访问网络、不操作 GitHub、不修改仓库，也不写入真实用户笔记。

## 关键限制

固定版本的单卡重复判断只比较核心字段。只改扩展元数据、却不改核心标题或结论时，可能仍被判为相同。本轮已将重要证据等级及边界写进标题／结论，并验证额外的来源、哈希、日期和音频记录在初次导入及纯逻辑整库备份往返中保留。后续修改也应保持这一做法。

`report-review.json` 仅记录对本轮来源提取与报告措辞的独立复核；它不是新的一份历史来源。
