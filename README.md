# 华夏节序 · 中国传统节日文化网站

《Web 前端开发》期末考核作品。以「春节 · 端午 · 中秋」三个传统节日为轴，用纯 HTML5 + CSS3 + 原生 JavaScript 搭建的响应式静态网站。

> **⚠ 正确打开方式：请先把整个压缩包完整解压，确认 `index.html` 与 `css/`、`js/`、`images/`、`audio/`、`video/` 位于同一个文件夹，再双击 `index.html`。**
> 不要在压缩软件里直接双击 `index.html`，也不要用“只打开单个 HTML 文件”的预览器查看——那样浏览器找不到同目录的样式和图片，页面就会显示成无样式的纯 HTML、图片全部裂开。
> 如果当前环境只能打开单个文件，请使用另附的「华夏节序_单文件预览版」（样式、脚本、图片、音频与本地演示视频已内嵌；三段节日视频仍为在线链接）。
> 也可以在本目录执行 `python -m http.server 8000`，然后访问 `http://localhost:8000/`。
> 说明：祝福留言使用 `localStorage`，换设备或清除浏览器数据后不会保留；如用自带视频预览服务器，需支持 HTTP Range 才能拖动进度条，GitHub Pages 与本地文件均支持。
> 节日视频（春节醒狮、端午龙舟、中秋圆月）使用 Pexels 在线链接播放，需要联网；图片、音频、期末演示视频等其余资源均已本地化。

---

## 一、项目概况

| 项目 | 内容 |
| --- | --- |
| 主题 | 弘扬中国传统文化 —— 中国传统节日 |
| 子标题 | 华夏节序 · 春节 / 端午 / 中秋 |
| 页面 | 首页 `index.html` + 3 个子页面（春节、端午、中秋） |
| 技术栈 | HTML5、CSS3、原生 JavaScript（ES6），无第三方前端框架；仅三段节日视频使用 Pexels 在线链接 |
| 分辨率适配 | 1440 桌面、768 平板、390 手机三档已验证 |
| 交互 | 吸顶导航、移动端菜单、滚动揭示、数字递增、春节倒计时、自定义视频播放器、首页视频选集、图片灯箱、滚动进度条、灯谜翻牌、表单校验、localStorage 留言墙 |
| 音视频 | 3 段原创合成 WAV 音频、1 段本地期末演示视频（`video/intro.mp4`，H.264，3 分 20 秒、约 90.4MB，转码后浏览器可正常播放）、3 段 Pexels 在线节日视频（春节醒狮、端午龙舟、中秋圆月） |
| 站点根文件 | `index.html`、`ai.txt`、`README.md` |

### 页面结构

| 文件 | 内容 |
| --- | --- |
| `index.html` | 首屏水墨 Hero、三个节日卡片、文化意涵（图文交错两栏）、引文横幅、节日时间表格、民俗关键词无序列表、影像记录（自定义播放器 + 四集视频选集）、页脚 |
| `spring-festival.html` | 春节：起源（竖排引文、错位边框图片）、习俗四宫格、诗词《元日》、原创音频 + 春节倒计时、春节影像（在线舞狮视频）、祝福留言表单、原创插画 |
| `dragon-boat.html` | 端午：起源与时间轴（有序列表）、龙舟竞渡、粽香十里、端午风物六宫格（悬停浮层）、南北粽子对比表格、诗词、原创鼓点音频、端午影像（在线龙舟视频） |
| `mid-autumn.html` | 中秋：CSS 径向渐变月亮 Hero、中秋三事、灯谜翻牌互动、月饼图鉴、诗词、原创音频、中秋影像（在线圆月视频）、团圆寄语（表单 + localStorage 留言墙） |

### 新增交互功能

- **自定义视频播放器**：全部页面使用同一套播放器，支持播放/暂停、进度拖动、时间显示、静音/音量、倍速（1× / 1.25× / 1.5× / 2× / 0.75×）、画中画、全屏；键盘快捷键为空格或 K 播放/暂停、←/→ 快退快进、M 静音、F 全屏；加载失败时显示错误提示。
- **首页视频选集**：在「影像记录」里可以在春节醒狮、端午龙舟、中秋圆月与期末演示四个视频之间切换。
- **图片灯箱**：点击卡片、图文、图鉴、寄语等区域中的图片可放大查看，支持左右切换、Esc 关闭、键盘操作与焦点管理。
- **滚动进度条**：页面顶部显示当前浏览进度，配合吸顶导航使用。

---

## 二、目录结构

```
traditional-festivals/
├─ index.html                 首页
├─ spring-festival.html       春节子页
├─ dragon-boat.html           端午子页
├─ mid-autumn.html            中秋子页
├─ css/
│  ├─ reset.css               基础重置
│  ├─ common.css              全站通用：变量、排版、导航、按钮、页脚、动效
│  └─ page.css                页面组件：Hero、卡片、表格、表单、灯谜、图鉴等
├─ js/
│  ├─ main.js                 导航、滚动揭示、数字递增、倒计时、灯谜翻牌、滚动进度条、返回顶部
│  ├─ form.js                 表单校验、localStorage 读写、寄语墙渲染
│  ├─ player.js               自定义视频播放器与首页视频选集
│  └─ lightbox.js             图片灯箱（放大、切换、键盘与焦点管理）
├─ images/                    实拍照片（JPG）与原创 SVG 插画
├─ audio/                     原创合成音频：spring-melody.wav、dragon-drum.wav、autumn-moon.wav
├─ video/
│  ├─ intro.mp4               期末演示视频（1920×1080，60fps，H.264/AAC，3 分 20 秒，约 90.4MB）
│  └─ demo.webm               旧的 32 秒自动演示（备用，页面未引用）
├─ ai.txt                     全部提示词记录
└─ README.md                  本文件
```

---

## 三、考核要求 → 实现位置对照

| 考核要求（原文档） | 实现位置与说明 |
| --- | --- |
| 1. 网站内容：首页 + 2 个子页以上；导航栏、图文、卡片、图片排版；配色贴合主题；使用 CSS 选择器、盒子模型、浮动/弹性布局、背景、边框、hover；不使用第三方框架；页脚版权、制作人、联系方式 | `index.html` + `spring-festival.html` / `dragon-boat.html` / `mid-autumn.html`；`.card-grid`/`.card`（卡片布局）、`.culture-row`（图文交错）、`.page-hero`/`.hero`（背景图 + 渐变）；`css/common.css` 与 `css/page.css` 中的 `:hover`、`::before/::after`、`:nth-child`、`[aria-current="page"]` 等选择器；`.vertical-quote` 使用 `float`，其余大量使用 flex / grid；页脚位于四个页面底部（`#contact`） |
| 2. 站点结构：根文件夹含 `images`、`css`、`audio` 等；主页 `index.html`；英文命名；根目录含 `ai.txt` 存放全部提示词 | 结构见上；所有文件名均为英文小写或短横线；`ai.txt` 位于根目录，记录了主提示词与追问指令 |
| 3. 网站结构：表格/Div+CSS 布局；结构清晰，模板统一；无空链接和错误链接 | 各页共用 `header` / `footer` 模板；布局使用 `container` + `section` + flex/grid；页面内的表格见首页「节日时间一览」与端午「南北粽子」；所有链接指向真实页面或页内锚点（已用脚本逐个校验） |
| 4. 核心技术：基本元素、超链接、CSS 样式表、表格、无序/有序列表、表单控件、音频、动画、视频；CSS 统一样式；建议 JavaScript 交互 | 基本元素 `img/h1/p/figure/blockquote` 等；导航与卡片超链接；3 个 CSS 文件；2 张数据表格；关键词无序列表、时间轴有序列表；两个祝福表单（`text/email/textarea/select/checkbox/submit`）；3 段音频；`@keyframes scrollDown` 与滚动揭示动画；首页与三个子页均有 `<video>`；`js/main.js`、`js/form.js`、`js/player.js`、`js/lightbox.js` 实现交互 |
| 5. 网站效果：导航简洁、色彩和字体合理、布局清晰、美观；代码规范、缩进整齐、有注释；不乱码、不错位 | 配色集中在 `:root` 变量（墨、宣纸、朱砂、鎏金、黛青、青瓷）；标题楷体、正文宋体；`common.css` 统一组件样式；三段响应式断点（1100 / 900 / 640，另含 980 卡片断点）；各文件按模块添加中文注释；全站 UTF-8 |
| 6. 创意设计：风格有创意、素材原创、理念新颖 | 原创 SVG 插画：`hero-mountains.svg`、`festival-spring.svg`、`festival-dragon.svg`、`festival-autumn.svg`、`grid-sachet/mugwort/rope/catkin.svg`、回纹/云纹图案；CSS 径向渐变月亮；原创五声音阶音频（Karplus-Strong 合成）；自定义视频播放器、首页视频选集、图片灯箱、滚动进度条、灯谜 3D 翻牌、localStorage 跨页留言墙 |
| 7. 考核验收：演示项目、GitHub 仓库与 Pages、3 分钟内视频（≤10MB）、可制作 PPT、视频嵌入网页 | 首页与三个子页都有视频；本地期末演示视频 `video/intro.mp4` 时长 3 分 20 秒、约 90.4MB（H.264 转码版本，浏览器可正常播放）；三段节日视频使用 Pexels 在线链接（11–13 秒）；部署步骤、3 分钟讲解脚本、5 页 PPT 大纲见下文；GitHub 链接需要在页脚自行填写 |

---

## 四、素材与版权说明

### 1. 实拍照片（Pexels 免费图库）

以下照片均下载到本地 `images/`，按照 Pexels License 使用（可免费使用，无需署名；此处仍列出作者与来源）。访问 `https://www.pexels.com/photo/<ID>/` 可查看原图页面。

| 本地文件 | Pexels ID | 摄影师 |
| --- | --- | --- |
| `home-spring.jpg` | 36207901 | David Lund |
| `home-autumn.jpg` | 39131014 | Annie Hatuanh |
| `culture-time.jpg` | 35055124 | Imam Efendi |
| `culture-people.jpg` | 36219543 | David Tumpal |
| `dragon-race.jpg` | 39242807 | Anupom Datta |
| `spring-hero.jpg` | 35138538 | Stacey Koenitz |
| `spring-fu.jpg` | 36692248 | Lily Lili |
| `spring-couplet.jpg` | 30918012 | Matthew Jesús |
| `spring-dinner.jpg` | 7363988 | Angela Roma |
| `spring-night.jpg` | 13696820 | Mario Rodriguez |
| `spring-greet.jpg` | 7363703 | Angela Roma |
| `dragon-team.jpg` | 38264535 | Yuko Photography |
| `zongzi.jpg` | 18505750 | zhen tang |
| `zongzi-pot.jpg` | 32301687 | Charles Chen |
| `autumn-moon.jpg` | 27887562 | AhmadReza Pishnamazi |
| `autumn-mooncake.jpg` | 9651159 | Teddy Yang |
| `autumn-lantern.jpg` | 38583721 | Selim Karadayı |
| `mooncake-a.jpg` | 33921267 | Change C.C |
| `mooncake-b.jpg` | 35186473 | Thái Trường Giang |
| `mooncake-c.jpg` | 39748202 | Huỳnh Như Mavi |
| `family-meal.jpg` | 36304896 | Adam Stuart |
| `video-poster.jpg` | 由首页截图裁切生成 | 项目自身截图 |
| `spring-video-poster.jpg` | 裁切自 36219543 | David Tumpal |
| `dragon-video-poster.jpg` | 裁切自 39242807 | Anupom Datta |
| `autumn-video-poster.jpg` | 裁切自 27887562 | AhmadReza Pishnamazi |

### 2. 原创素材

- **SVG 插画与图案**：`hero-mountains.svg`、`festival-spring.svg`、`festival-dragon.svg`、`festival-autumn.svg`、`grid-sachet.svg`、`grid-mugwort.svg`、`grid-rope.svg`、`grid-catkin.svg`、`pattern-huiwen.svg`、`pattern-yunwen.svg`、`icon-petal.svg` 均为本项目原创，使用 Python 脚本绘制。
- **音频**：`spring-melody.wav`、`dragon-drum.wav`、`autumn-moon.wav` 为原创五声音阶旋律，使用 Python + numpy 通过 Karplus-Strong 算法合成，无第三方音频素材。
- **期末演示视频**：`video/intro.mp4` 是你提供的期末演示视频。原文件为 1920×1080、60fps、HEVC/H.265 视频 + AAC 音频、3 分 20 秒、约 109.6MB；由于部分浏览器无法解码 HEVC、会出现画面静止的问题，已将视频转码为浏览器通用的 H.264 High + AAC（1920×1080、60fps、完整 3 分 20 秒、约 90.4MB），未剪短内容、未降低分辨率和帧率。另保留早期自动生成的 32 秒 `video/demo.webm` 作为备用，页面未引用。
- **字体**：未引入网络字体，全部使用系统自带的楷体/宋体回退方案（Windows 下为 KaiTi / SimSun），断网时也能正常显示。

### 3. 在线节日视频（Pexels 免费图库，链接播放）

按照要求，以下三段节日视频只使用在线链接，没有下载到本地：

| 所在页面 | 视频内容 | Pexels ID | 作者 | 视频页面 | 在线视频地址（页面内使用） |
| --- | --- | --- | --- | --- | --- |
| 首页 / 春节 | 醒狮贺岁 | 31955211 | SHEAN JOHN | https://www.pexels.com/video/31955211/ | `https://videos.pexels.com/video-files/31955211/13615386_1280_720_30fps.mp4` |
| 首页 / 端午 | 龙舟竞渡 | 32577285 | Efrem Efre | https://www.pexels.com/video/32577285/ | `https://videos.pexels.com/video-files/32577285/13891259_1280_720_25fps.mp4` |
| 首页 / 中秋 | 月满中秋 | 4230172 | Waqas Ahmad Wicky | https://www.pexels.com/video/4230172/ | `https://videos.pexels.com/video-files/4230172/4230172-hd_1920_1080_25fps.mp4` |

说明：

- 视频使用 Pexels License，可免费使用；本项目的播放器通过 `src` 与首页选集按钮的 `data-video-src` 直接加载上述在线地址。
- 播放节日视频需要联网；断网时视频会显示封面图与「视频加载失败」提示，其余页面内容仍可正常浏览。
- 首页「期末演示」选集对应的 `video/intro.mp4` 为本地文件；它和三段 Pexels 在线节日视频用途不同，互不替代。

---

## 五、需要你本人替换 / 补充的内容

1. **页脚制作信息**：四个页面的页脚中 `制作人：XXX`、`学号：XXXXXXXX`、`专业：计算机科学与技术`、`邮箱：xxx@example.com`、`电话：000-0000-0000`、`GitHub：待发布` 均为占位符，请替换为你的真实信息（建议同时填写真实的 GitHub Pages 链接）。
2. **更换期末演示视频**：替换 `video/intro.mp4` 即可；首页「期末演示」选集按钮的 `data-video-src` 已经指向 `video/intro.mp4`。若使用其他文件名或格式，还需同步修改 `index.html` 里该按钮的 `data-video-src`（封面图对应 `data-video-poster`）。
3. **PPT（可选）**：可按下文「PPT 大纲」制作 5 页 PPT。

页面其余信息（标题、正文、图片、音频）无需修改即可直接使用。

---

## 六、GitHub Pages 部署步骤

在 `traditional-festivals` 目录中执行（替换为你的仓库地址）：

```bash
git init
git add .
git commit -m "完成 Web 前端期末考核：华夏节序"
git branch -M main
git remote add origin https://github.com/<你的用户名>/<仓库名>.git
git push -u origin main
```

然后：

1. 打开仓库的 **Settings → Pages**；
2. **Build and deployment → Source** 选择 `Deploy from a branch`；
3. **Branch** 选择 `main`，目录选择 `/ (root)`，点击 **Save**；
4. 等待 1–2 分钟，访问 `https://<你的用户名>.github.io/<仓库名>/`。

常见问题：如果首页 404，先确认 `index.html` 在仓库根目录而不是子文件夹中；如果资源 404，确认大小写与路径完全一致（`images`、`css`、`js`、`audio`、`video`）。如果视频无法拖动进度条，请确认部署平台支持 Range 请求（GitHub Pages 支持）。

> 注意：课程要求演示视频 ≤3 分钟、压缩到 10MB 以内；当前 `video/intro.mp4` 为 3 分 20 秒、约 90.4MB（已转为 H.264，可正常播放，但尚未裁剪和压缩到 10MB）。正式提交前建议裁到 3 分钟以内并压缩到 10MB 以内。

---

## 七、3 分钟演示讲解脚本（可对照录屏）

| 时间 | 画面 | 口播 / 讲解要点 |
| --- | --- | --- |
| 0:00–0:25 | 首页首屏 | 介绍作品名「华夏节序」与主题：以春节、端午、中秋三个节日为轴，弘扬中国传统文化；纯 HTML5 + CSS3 + 原生 JavaScript，无前端框架；同时说明节日视频使用 Pexels 在线链接。 |
| 0:25–0:55 | 首页 → 传统节日卡片 → hover 效果 | 展示导航栏（吸顶、当前页高亮、移动端汉堡菜单）、三张节日卡片和 hover 上浮效果；点击「走进春节」。 |
| 0:55–1:30 | 春节页 | 展示背景图 Hero、节日起源与竖排引文（`writing-mode: vertical-rl`）、习俗四宫格、诗词卡片；滚动到音频与倒计时，播放一段原创音频；再演示春节影像（自定义播放器播放舞狮视频，尝试进度/音量/倍速/全屏）；最后演示表单提交与校验。 |
| 1:30–2:05 | 端午页 | 展示时间轴（有序列表）与插图、龙舟/粽子图文交错布局、端午风物六宫格（鼠标悬停出现说明浮层）、南北粽子表格（hover 高亮）；播放鼓点音频与端午龙舟视频。 |
| 2:05–2:45 | 中秋页 | 展示 CSS 径向渐变绘制的月亮、中秋三事卡片、点击灯谜翻牌显示谜底、月饼图鉴、中秋圆月视频；点击图片打开灯箱放大；演示留言墙：在表单里填写一条祝福并提交，右侧出现新留言（localStorage）。 |
| 2:45–3:00 | 首页影像记录 + 页脚 | 演示首页视频选集（春节/端午/中秋/期末演示切换）与自定义播放控制，带过顶部滚动进度条；展示页脚版权/制作人/联系方式，并总结技术栈与响应式适配。 |

> 讲解时可打开浏览器开发者工具展示响应式（390 / 768 / 1440）效果。

---

## 八、5 页 PPT 大纲

1. **封面**：华夏节序 · 中国传统节日文化网站 / 课程作业 / 姓名 + 学号。
2. **选题与设计思路**：为什么选传统节日；配色（墨、宣纸、朱砂、鎏金、黛青、青瓷）与字体（楷体 / 宋体）；「循四时之序，见人间烟火」的视觉主线。
3. **页面结构**：首页 + 春节 / 端午 / 中秋子页；统一导航与页脚；关键模块截图（Hero、卡片、图文交错、表格、灯谜、留言墙、每个页面的视频区）。
4. **技术实现**：语义化 HTML5；CSS 变量、Flex/Grid、float、hover、伪类/伪元素、`@keyframes`、`IntersectionObserver` 滚动揭示；原生 JS 表单校验、`localStorage`、灯谜翻牌、倒计时、自定义视频播放器、图片灯箱；三档响应式。
5. **创意与展望**：原创 SVG 插画、原创五声音阶音频、CSS 月亮、自定义视频播放器与视频选集、图片灯箱；节日视频使用 Pexels 在线链接；后续可扩展节气、非遗、更多节日与真实后端留言；致谢。

---

## 九、代码说明（便于答辩）

- `css/reset.css`：统一浏览器默认样式，`box-sizing: border-box`。
- `css/common.css`：`:root` 设计变量、排版、`.container`/`.section`/`.section-head`、导航、按钮、页脚、reveal 动效、滚动进度条、图片灯箱、响应式导航。
- `css/page.css`：首页 Hero 与卡片、文化意涵、引文、表格、关键词、自定义视频播放器与视频选集；子页 Hero、起源、习俗、诗词、音频、表单、灯谜、图鉴、留言墙等。
- `js/main.js`：导航滚动状态与移动端菜单、`IntersectionObserver` 滚动揭示与数字递增、春节倒计时、灯谜翻牌、滚动进度条、返回顶部；所有动画在 `prefers-reduced-motion` 下降级。
- `js/form.js`：两个页面共用的表单校验（姓名、邮箱、祝福语、同意条款）、`localStorage` 读写与留言墙安全渲染（使用 `textContent`，避免注入）；本地存储不可用时自动降级提示。
- `js/player.js`：全站自定义视频播放器与首页视频选集，负责播放控制、快捷键、错误提示、画中画与全屏。
- `js/lightbox.js`：自动为内容图片增加放大查看功能，支持左右切换、Esc 关闭与焦点管理。
- 所有页面共用同一套 Header/Footer 结构，风格统一；字体全部使用系统字体；图片、音频与期末演示视频均已本地化；三段节日视频使用 Pexels 在线链接，需联网播放。
