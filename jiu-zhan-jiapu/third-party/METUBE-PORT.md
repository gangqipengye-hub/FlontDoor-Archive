# MeTube 玻璃界面照搬清单

来源仓库：`gangqipengye-hub/MeTube-Public`（公开，本机克隆于 2026-12-09 的 `main`）。私有 `gangqipengye-hub/MeTube` 没有读。没有 CLANNAD 人物图，没有 MeTube 标志。

背景用的是 `glass-shell.css` 里的 `.scene-field` / `.scene-aurora` / `.scene-pointer`，以及 `warm-glass.css` 对浅色场景的光场改写。没有搬 `scene-frame` 的作品背景图。

存储键：`jiu-zhan-jiapu-glass`、`jiu-zhan-jiapu-motion`、`jiu-zhan-jiapu-theme`。不使用 `jiu-zhan-jiapu-v0.1-custom-sites`。

## 原样复制

| 本仓库 | MeTube-Public |
| --- | --- |
| `third-party/metube/css/tokens.css` | `src/main/webapp/static/css/tokens.css` |
| `third-party/metube/css/motion-prefs.css` | `src/main/webapp/static/css/motion-prefs.css` |
| `third-party/metube/css/spotlight-card.css` | `src/main/webapp/static/css/spotlight-card.css` |
| `third-party/metube/css/glare-hover.css` | `src/main/webapp/static/css/glare-hover.css` |
| `third-party/metube/css/gradual-blur.css` | `src/main/webapp/static/css/gradual-blur.css` |
| `third-party/metube/css/shiny-title.css` | `src/main/webapp/static/css/shiny-title.css` |
| `third-party/metube/css/scroll-reveal.css` | `src/main/webapp/static/css/scroll-reveal.css` |
| `third-party/metube/css/animated-content.css` | `src/main/webapp/static/css/animated-content.css` |
| `third-party/metube/css/glass-shell.css` | `src/main/webapp/static/css/glass-shell.css` |
| `third-party/metube/css/warm-glass.css` | `src/main/webapp/static/css/warm-glass.css` |
| `third-party/metube/css/liquid-glass.css` | `src/main/webapp/static/css/liquid-glass.css` |
| `third-party/metube/css/official-glass-bar.css` | `src/main/webapp/static/css/official-glass-bar.css` |
| `third-party/metube/css/glass-motion.css` | `src/main/webapp/static/css/glass-motion.css` |
| `third-party/metube/js/glass-motion.js` | `src/main/webapp/static/js/glass-motion.js` |
| `third-party/metube/js/glare-hover.js` | `src/main/webapp/static/js/glare-hover.js` |
| `third-party/metube/js/gradual-blur.js` | `src/main/webapp/static/js/gradual-blur.js` |
| `third-party/metube/js/shiny-title.js` | `src/main/webapp/static/js/shiny-title.js` |
| `third-party/metube/js/scroll-reveal.js` | `src/main/webapp/static/js/scroll-reveal.js` |
| `third-party/metube/js/animated-content.js` | `src/main/webapp/static/js/animated-content.js` |
| `third-party/react-bits-LICENSE.md` | `ui/third-party/react-bits-LICENSE.md` |

`official-glass-bar.css` 只画 MeTube 首页 WebGL 玻璃条。本页没有那条轮播，也没有引入构建，所以这份样式在此不产生表面。

## 改过的复制

| 本仓库 | 来源 | 改动 |
| --- | --- | --- |
| `third-party/metube/js/liquid-glass.js` | `src/main/webapp/static/js/liquid-glass.js` | 存储键 `metube-glass` → `jiu-zhan-jiapu-glass`；读取动效键改为 `jiu-zhan-jiapu-motion` |
| `third-party/metube/js/motion-prefs.js` | `src/main/webapp/static/js/motion-prefs.js` | 存储键 `metube-motion` → `jiu-zhan-jiapu-motion` |
| `third-party/metube/js/spotlight-card.js` | `src/main/webapp/static/js/spotlight-card.js` | 增加 `[data-spotlight-card]`，让时间线卡、案例条和关系详情自己成为聚光卡 |

## 本页新写的接缝（不是另一套玻璃）

| 文件 | 作用 |
| --- | --- |
| `css/glass-bridge.css` | 把 warm-glass 卡片声明、liquid-glass 的 soft/off 实色，接到本页已有的时间线、案例、曲目、关系和图例上。深色正文改用 tokens.css 的墨色。冲突条用 warm-glass 的 `--amber` 作内缘。 |
| `js/glass-bridge.js` | 挂上聚光、眩光、标题扫光、滚动显现；跟随指针点亮 `.scene-pointer`；主题写入 `jiu-zhan-jiapu-theme`。不接触笔记键。 |

## 用上的 React Bits 原生组件

| 效果 | 用在 | 文件 |
| --- | --- | --- |
| 卡片聚光 | 时间线卡、案例条、关系详情 | `spotlight-card.css` / `spotlight-card.js`（见上，多了属性） |
| 眩光悬停 | 首页主卡、案例详情、曲目卡 | `glare-hover.css` / `glare-hover.js`（未改） |
| 标题扫光 | 首页标题 | `shiny-title.css` / `shiny-title.js`（未改） |
| 渐进模糊 | 案例列表滚动边缘 | `gradual-blur.css` / `gradual-blur.js`（未改） |
| 滚动显现 | 各 `home-section` 与 `.panel` | `scroll-reveal.css` / `scroll-reveal.js`（未改） |
| 内容入场 | 时间线卡、案例条、曲目卡、关系详情 | `animated-content.css` / `animated-content.js`（未改） |

没有搬 pill-nav、WebGL 玻璃和 `ui/src/glass/*.jsx`。
