# 第八轮：作者音乐目录分支

本分支完成 **31 次有明确范围的公开 HTTP 请求**。先做 20 次目录和索引检查；发现 2008 年真实目录文件名后，继续 11 次沿实际链接的核验。没有写入远端仓库。

## 核心发现

恢复了 [2008-02-07 的 Me 曲目表](https://web.archive.org/web/20080207061335/http://highoc-nostalgy.hp.infoseek.co.jp:80/music/music_1/music_me.html)。两个目标各自在同一表行列出 MIDI、MP3、歌词链接。无 `base` 标签，按源 URL 解析相对路径；公开 JSON 同时保留带 `:80` 的解析原址和省略默认端口的规范地址。

| 作品 | 原页曲风 | 推荐音源 | MIDI href | MP3 href | 歌词 href |
| --- | --- | --- | --- | --- | --- |
| Cloudy Window | Rainy pop | XG | cloudy.mid | cloudy.mp3 | cloudy.txt |
| 週休５日 | piano ambient pop | XG | gw.mid | gw.mp3 | gw.txt |

这些链接的父目录是 `http://highoc-nostalgy.hp.infoseek.co.jp:80/music/music_1/`。其中 `music_1` 有下划线，与第七轮从较晚问卷得到的 `ennui.in/yoa/music/music1/` 路径不同。

页首自述本区全部作品用 MIDIFlick 制作，并将 XG 推荐设备列为 YAMAHA S-YXG50。这是作者自述和推荐配置，不是对 MIDI 内部事件、录音音色或后续版本的检验。

## 为什么找到了此前漏掉的目录

本轮恢复的三份 2008 音乐菜单使用 `music_1/music_me.html` 与 `music_2/music_xp.html`；已知 2009 菜单使用 `music_1/music_1.html` 与 `music_2/music_2.html`。最早新菜单捕获是 2008-01-13，目标 Me 表的捕获是 2008-02-07。只确认捕获时链接不同，不断言实际改名日期。

## 文件核验结果与边界

两条实际 MIDI 和两条歌词 URL 的公开精确 CDX 均为空；两条 MIDI 的 Availability 也为空。没有取得 MIDI 字节，因此没有 SMF 结构或旧音频比对结果。两条 MP3 的核验由 mirrors 分支单独记录；本分支不重复计数。真实 `album.html` 链接的精确 CDX 也为空。

较早的两个目录前缀请求超时，旧域 HTML 索引返回 503；这些是访问失败，不写作空索引。Arquivo.pt 对 2009 两条目录的精确 URL-history 返回 0。另见到一个与目标未建立联系的 ZIP 索引条目，未下载。

## 交付与复核

`findings.json` 提供两目标的行级事实、原始 href、解析地址、来源捕获时间和证据边界；`log.jsonl` 逐项记录请求时间、URL、结果、等级和响应哈希。所有源页面正文和完整解析只在 `internal/`，不进入最终交付。核心页面已经另一代理本地独立复核：哈希、CP932 严格解码、表行、链接、推荐音源及无 base 均吻合。

新增证据为 L2 元数据；未建立与 2005 原 MIDI、2023 或 2025 音频的实体同一性。
