# 第八轮导入兼容性复核

检查使用未修改的固定版本 `notes-store.js`，在隔离的Node VM中导入三张真实卡：最初7条、第七轮14条、第八轮8条。验证新增、共存、重复跳过、扩展字段保留和整库备份往返。未触及真实localStorage，也未执行浏览器/Windows界面或音频播放测试。

## 固定输入

- [导入模块](https://raw.githubusercontent.com/gangqipengye-hub/FlontDoor-Archive/8b3ec576e7ac6f473d8b9795fc98982b329987f3/jiu-zhan-jiapu/js/notes-store.js)
- [最初七条卡](https://raw.githubusercontent.com/gangqipengye-hub/FlontDoor-Archive/8b3ec576e7ac6f473d8b9795fc98982b329987f3/jiu-zhan-jiapu/exports/yoa-lineage-card.json)
- [第七轮十四条卡](https://raw.githubusercontent.com/gangqipengye-hub/FlontDoor-Archive/441a6ebecae04c5bbcac17ed0dd3f221a8f7cb46/jiu-zhan-jiapu/exports/yoa-lineage-additions-2026-12-15.json)

脚本先核对这些输入的固定Git blob/SHA-256，再运行真实导入逻辑。将三份原始文件存到本机独立目录，在证据包根目录运行：

```bash
node validation/validate-import.cjs \
  --importer /path/to/notes-store.js \
  --baseline /path/to/yoa-lineage-card.json \
  --round7 /path/to/yoa-lineage-additions-2026-12-15.json \
  --card yoa-lineage-round8-2026-12-15.json \
  --out import-validation-local.json
```

固定导入器按核心字段判断同一张卡；只修改扩展元数据时可能仍跳过。本轮关键边界同时写进标题与结论，不依赖隐藏字段。没有修改导入器或原卡来通过验证。
