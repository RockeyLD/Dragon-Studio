# Dragon Studio 官方网站
[![en](https://img.shields.io/badge/docs-English-blue.svg)](README.md)
[![zh-CN](https://img.shields.io/badge/docs-%E4%B8%AD%E6%96%87-red.svg)](README.zh-CN.md)

Dragon Studio 的官方网站 —— 一个做实时影像、交互体验和小游戏的独立创作工作室。



官方链接：[https://rockeyld.github.io/Dragon-Studio](https://rockeyld.github.io/Dragon-Studio/)

---

## 给 AI 助手和维护者的笔记

### 1. 项目架构
- **Astro 5 静态站**：没有前端框架、没有 UI 库、没有图标库。样式和 Logo 全部手写，没有授权纠纷。
- **产物**：`dist/`，由 GitHub Pages 挂在 base `/Dragon-Studio` 下。
- **`astro.config.mjs`**：`site` 和 `base` 在这里；换仓库名只改这两行。
- **`src/data/site.ts`**：全站文案。`BRAND`（名字、邮箱、社交链接）跟语言无关；`copy.en` / `copy.zh` 放所有会随语言变的文字。**两块要一起改**，否则切过去会看到没翻的旧内容。
- **`src/lib/url.ts`**：站内链接统一走这里。`url()` 补 base 前缀，`localeUrl()` 再加语言前缀，`altLangHref()` 算当前页对应的另一语言地址。
- **`src/content.config.ts`**：项目条目的 frontmatter 字段定义（schema）。
- **`src/components/ProjectTile.astro`**：首页项目格。**只有图 + 标题** —— 状态、年份、标签、正文全在详情页。别往上加信息，首页是作品墙，不是目录。

### 2. 路由与语言
英文是默认语言，挂在根路径；中文在 `/zh/` 下面。

| 路由 | 内容 |
|---|---|
| `/` | 英文首页 |
| `/projects/<slug>/` | 英文项目详情 |
| `/zh/` | 中文首页 |
| `/zh/projects/<slug>/` | 中文项目详情 |
| `/404.html`、`/zh/404/` | 找不到页面 |

- **一份正文，两种语言**：`src/views/Home.astro`、`src/views/Project.astro` 中英共用；`src/pages/*.astro` 只负责接上 `lang` 和对应的 collection。
- **`DEFAULT_LANG`**（在 `src/data/site.ts`）决定哪种语言不带前缀。`langFromPath()` 会遍历 `LANGS` 把前缀读回来，所以加第三种语言不用改这里。
- **Collection**：`projects` = 中文 markdown，`projectsEn` = 英文 markdown（`src/content/projects/`、`src/content/projects-en/`）。**两边 `slug` 必须一致**，否则语言切换按钮会跳到别的项目去。
- **SEO**：`<html lang>`、`rel="canonical"`、`hreflang`（`zh-CN`、`en`、`x-default`）、`og:locale` 都由 `src/layouts/Base.astro` 生成。

### 3. 主题系统
`src/styles/global.css` 顶部有两套变量：`:root[data-theme='dark']` 和 `:root[data-theme='light']`。

- **组件里不要写死颜色**，一律用变量，否则浅色主题下会脏。
- `--bg` 底色 / `--text` 正文 / `--muted` 次要文字 / `--accent` 主色（深色 `#2be0ff`，浅色压成 `#0b93b8` 才在白底上看得清）。
- `--stroke` 是描边镂空大字（首屏 `STUDIO`、联系区、404），浅色下必须压深。
- **默认深色。** 用户的选择写进 `localStorage` 的 `ds-theme`。`<html data-theme="dark">` 是静态写死的，内联脚本在首次绘制前把存的值盖上去，所以不会先闪一下白。
- `--mark-tone` / `--mark-glow` 控制 logo 在浅色下的压暗程度和光晕。

### 4. 加一个项目
新建 `src/content/projects/my-project.md`：

```markdown
---
title: My Project
slug: my-project          # 必须和文件名一致，就是 URL
year: '2026'
status: in-development    # released | in-development | prototype | archived
tagline: 一句话介绍，详情页顶部显示。
summary: 详情页开头的一段话。
tags: ['3D', 'Game']
thumbnail:
  image: /thumbnails/my-project.jpg   # 有图才写
  accent: '#2be0ff'                   # 没图时的主色
  pattern: waves                      # grid | diagonal | waves | orbit | bars
featured: false            # 字段还在，但已经不影响布局
order: 6                   # 数字小的排前面
draft: false               # true = 不显示
---

## 小标题

正文用 Markdown 写，随便加。
```

然后在 `src/content/projects-en/my-project.md` 建同名文件，`slug` 写成一样的，正文放英文。

**`tags` 同时就是首页的筛选条。** 每个不同的 tag 都会变成作品墙上方的一颗按钮，按用到它的项目数排序。每个项目都留一个语言 tag（中文库里写 `中文` / `英文`，英文库里写 `Chinese` / `English`）——那是访客真正会用的那一维。筛选是纯前端的（`Home.astro`，每张卡片带 `data-tags`），不额外生成静态路由。

### 5. 缩略图
把图片丢进 `public/thumbnails/`，frontmatter 里写：

```yaml
thumbnail:
  image: /thumbnails/whatever.jpg
```

建议 1200×900（4:3）或 1400×800，jpg/webp，别超过 400KB。**删掉 `image` 这一行就会自动回落到程序化占位图**，不会出现空框。占位图是确定性生成的：同一个项目名永远得到同一张图案（`ProjectThumb.astro`），详情页另有宽屏变体。

图片放进目录后，再导出三份 WebP：`<文件名>-480.webp`、`-960.webp`、`-1200.webp`。`ProjectThumb` 用 `<picture>` + `sizes` 选宽度 —— 手机下 480，retina 桌面上 1200。原 jpg 留作兜底，WebP 缺了也能跑，只是体积大。

社交分享卡放 `public/og/`：`home.jpg` 是默认的 1200×630，再加一张 `<项目 slug>.jpg`，`src/lib/og.ts` 就会自动给那个项目页用。没有就退回 `home.jpg`。

### 6. Logo 与开场动画
- `public/brand-mark.svg` 是品牌标记，由 `LDArt-half.svg` 处理而来：裁掉了原始 1350×1350 画布上的空白，填充统一成品牌青 `#2be0ff`。
- `public/favicon.svg` 是同一份路径做出的 64px 应用图标 —— 取龙头特写，16px 下才认得出。
- 要换颜色，改两个文件里 `fill="#2be0ff"` 这一处。头部尺寸在 `src/components/Header.astro` 的 `<Logo size={35} />`，移动端在同一个文件的媒体查询里用 `--mark-h` 覆盖。
- **品牌配色不要改。** 开场动画 `public/intro.html` 里的龙是另一套素材（盘旋的长龙 + 手写体字标），动效是围着那只龙和那套青蓝色调的，别为了配合页面主题改它的颜色。
- 开场动画由 `IntroOverlay.astro` 以透明 `<iframe>` 内嵌。任何页面加 `?nointro` 就跳过。

### 7. 本地开发
`astro dev` 在这个环境里起不来，所以本地预览改成「先出包，再起服务」。

- **只想看效果** → 双击 `打开网站.command`（起服务 + 开浏览器）→ http://localhost:4321/Dragon-Studio/
- **手动版**：

```bash
cd "/Users/s031010/Desktop/My Work/Dragon Studio"
python3 serve.py            # 默认 4321，可传端口：python3 serve.py 8080
```

- **服务跟着终端窗口活**：窗口一关，网址立刻失效 —— 这是 `localhost` 打不开最常见的原因。第一次双击若被 macOS 拦，右键 → 打开。
- **改了东西要先出包**，否则看到的是旧版：

```bash
npm run build     # 约 3 秒
```

- **为什么非要起服务**：`base` 是 `/Dragon-Studio/`，直接双击 `dist/index.html` 会白屏 —— `file://` 下 `/Dragon-Studio/_assets/...` 这种绝对路径找不到文件。`serve.py` 把 `dist/` 挂到同一前缀，模拟 GitHub Pages。

### 8. 部署
**主站 —— GitHub Pages**（已上线）：[https://rockeyld.github.io/Dragon-Studio](https://rockeyld.github.io/Dragon-Studio/) · 仓库：[https://github.com/RockeyLD/Dragon-Studio](https://github.com/RockeyLD/Dragon-Studio)

- **构建**：`.github/workflows/deploy.yml`，推 `main` 就自动跑，约 1 分钟上线。
- **Pages 源**：Settings → Pages → Source = **GitHub Actions**。
- **发布改动**：双击 `发布到GitHub.command`，或者

```bash
cd "/Users/s031010/Desktop/My Work/Dragon Studio"
git add -A && git commit -m "update" && git push origin main
```

- **认证**：Settings → Deploy keys 里那把 `Dragon Studio 本机`，对应本机 `~/.ssh/id_ed25519_dragon`，只对这个仓库有效，有写权限。
- **必须走 SSH，不要用 HTTPS**：这台机器的代理把 `github.com` 的 HTTPS 挡死了（curl 返回 000），只有 `api.github.com` 通。别把 remote 改成 `https://`。
- **现在只有 `main` 一条分支。** 早期那份 `gh-pages` 快照（在接上 Actions 之前用 API 直推的）已经删了 —— 构建产物只走 Actions，不落在任何分支上。

**备用 —— workbuddy.host**：[https://dragon-studio.app.workbuddy.host/?sharecode=RGL5SIAZ6W](https://dragon-studio.app.workbuddy.host/?sharecode=RGL5SIAZ6W)

发布的是 `dist-deploy/`（根路径版，`base = /`）。要更新：

```bash
DS_BASE=/ npm run build -- --outDir dist-deploy
```

然后重新发布一次 `dist-deploy/` 目录。管理入口在**设置—数据管理—应用**。

**如果仓库名不是 `Dragon-Studio`**，改 `astro.config.mjs` 里的 `base`：

```js
base: '/你的仓库名',
```

如果部署在 `rockeyld.github.io` 这个用户主页仓库，`base` 写 `'/'`。

### 9. 常见坑
- **本地看到的是旧版**：`serve.py` 服务的是静态 `dist/`，改完源码必须 `npm run build`。
- **`file://` 打开白屏**：正常现象，一律走 `serve.py` 或线上地址。
- **本地构建被 SIGKILL**：这台机器空闲内存很少（实测约 110MB），`npm run build` 偶尔退出码 137、无任何输出。重试，或者关掉点别的东西。线上构建跑在 GitHub 的机器上，本地失败不影响发布。
- **`rename()` 在项目目录里报 EPERM**：`astro build` 会挂在 `node_modules/.astro/data-store.json.tmp → .json`，或者删不掉 `dist/pages/*.mjs`。绕法：`ln -s /tmp/astro-store node_modules/.astro` 再构建，最后手动删掉残留的 `dist/pages/`。
- **文案只改了一边**：所有界面文字都在 `copy.en` 和 `copy.zh` 里，只给一边加 key 会让 `Base.astro` 那些地方的类型检查报错。
- **slug 对不上**：中文项目没有英文孪生文件时，它会从 `/` 消失，语言切换也找不到对应页。
