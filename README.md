# Dragon Studio — 官方网站

Astro 静态站。

- **线上地址**：https://rockeyld.github.io/Dragon-Studio/ （GitHub Pages，推 main 自动发布）
- 备用地址：https://dragon-studio.app.workbuddy.host/?sharecode=RGL5SIAZ6W
- 本地预览：双击 `打开网站.command` → http://localhost:4321/Dragon-Studio/

---

## 目录结构

```
Dragon Studio/
├─ astro.config.mjs          ← site / base 在这里，换仓库名只改这两行
├─ src/
│  ├─ data/site.ts           ← 全站文案：中英两套 + 品牌信息
│  ├─ lib/url.ts             ← 路径工具：base 前缀、语言前缀、语言互跳
│  ├─ content.config.ts      ← 项目卡片的字段定义（schema）
│  ├─ content/projects/      ← 中文项目：一个项目 = 一个 .md
│  ├─ content/projects-en/   ← 英文项目：同 slug 同名文件
│  ├─ views/
│  │  ├─ Home.astro          ← 首页正文（中英共用同一个文件）
│  │  └─ Project.astro       ← 项目详情正文（中英共用）
│  ├─ components/
│  │  ├─ ProjectCard.astro   ← 项目卡片模板
│  │  ├─ ProjectThumb.astro  ← 缩略图模板（有图用图，无图程序化生成）
│  │  ├─ Header.astro        ← 含语言切换 + 深浅色切换
│  │  ├─ Footer.astro
│  │  ├─ IntroOverlay.astro  ← 开场动画遮罩
│  │  └─ Logo.astro          ← 品牌标记包装（自适应深浅色）
│  ├─ pages/
│  │  ├─ index.astro         ← 英文首页（默认语言）
│  │  ├─ projects/[...slug].astro ← 英文详情
│  │  ├─ zh/index.astro      ← 中文首页
│  │  ├─ zh/projects/[...slug].astro ← 中文详情
│  │  └─ 404.astro           ← 英文 404（中文的在 zh/404.astro）
│  └─ styles/global.css      ← 全站样式、深/浅两套配色变量
├─ serve.py                  ← 本地预览服务（把 dist 挂到 /Dragon-Studio 前缀）
├─ 打开网站.command           ← 双击就预览，不用记命令
├─ public/
│  ├─ brand-mark.svg         ← 正式 logo（LDArt 矢量稿，已裁边+品牌青）
│  ├─ favicon.svg            ← 由同一份路径生成的方形应用图标
│  ├─ intro.html             ← 开场动画（iframe 内嵌，播完自动收）
│  └─ thumbnails/            ← 项目缩略图放这里
└─ .github/workflows/deploy.yml ← 推 main 自动发布
```

## 怎么打开看

**只想看效果** → 直接开线上地址，不用本地跑任何东西：
https://dragon-studio.app.workbuddy.host/?sharecode=RGL5SIAZ6W

**本地预览** → 双击 `打开网站.command`，地址是 http://localhost:4321/Dragon-Studio/ 。

它只做「起服务 + 开浏览器」两件事，不再顺手出包 —— 出包在这个环境里偶发挂死，是唯一不可靠的环节，
挪出去之后这个脚本 2 秒内必开。

> 服务跟着终端窗口活：**窗口一关，网址立刻失效**（这也是 `localhost` 打不开最常见的原因）。
> 第一次双击若被 macOS 拦，右键 → 打开 → 再点「打开」。

改了内容要先出包，否则本地看到的还是旧版：

```bash
cd "/Users/s031010/Desktop/My Work/Dragon Studio"
npm run build     # 约 3 秒
```

为什么要绕这一道：站点的 `base` 是 `/Dragon-Studio/`，**直接双击 `dist/index.html` 会白屏** ——
file:// 协议下 `/Dragon-Studio/_assets/...` 这种绝对路径找不到文件。必须有个服务把前缀映射上去。

手动版（效果一样）：

```bash
cd "/Users/s031010/Desktop/My Work/Dragon Studio"
python3 serve.py            # 默认 4321，可传端口：python3 serve.py 8080
```

不想看开场动画时，浏览器打开 `http://localhost:4321/Dragon-Studio/?nointro` 直接跳过。

---

## 常用命令

```bash
npm install      # 首次
npm run dev      # 本地开发（热更新），地址同样是 /Dragon-Studio/
npm run build    # 产出 dist/（base = /Dragon-Studio/，给 GitHub Pages 用）
DS_BASE=/ npm run build -- --outDir dist-deploy
                 # 产出根路径版本，给 workbuddy.host 这类托管用（线上那份就是它）
```

> `astro dev` 在 WorkBuddy 的沙箱里起不来（无输出、不监听、直接退），
> 所以本地看效果走 `serve.py`，不要指望 `npm run dev`。

## 怎么改内容

### 1. 工作室简介 / 联系方式
改 `src/data/site.ts`。文件里有两块：`BRAND`（名字、邮箱、社交链接，跟语言无关）和
`copy.zh` / `copy.en`（所有会随语言变的文字）。**改文案记得两边一起改**，否则切到英文会看到没翻的旧内容。

### 2. 加一个项目
在 `src/content/projects/` 新建 `my-project.md`：

```markdown
---
title: My Project
slug: my-project          # 必须和文件名一致，就是 URL
year: '2026'
status: in-development    # released | in-development | prototype | archived
tagline: 一句话介绍，卡片上显示。
summary: 详情页开头的一段话。
tags: ['3D', 'Game']
thumbnail:
  image: /thumbnails/my-project.jpg   # 有图就写这行
  accent: '#2be0ff'                   # 没图时的主色
  pattern: waves                      # grid | diagonal | waves | orbit | bars
featured: false            # true = 首页占两列的大卡
order: 6                   # 数字小的排前面
draft: false               # true = 不显示
---

## 小标题

正文用 Markdown 写，随便加。
```

### 3. 换缩略图
把图片丢进 `public/thumbnails/`，然后 frontmatter 里写：

```yaml
thumbnail:
  image: /thumbnails/whatever.jpg
```

建议尺寸 1200×900（4:3）或 1400×800，jpg/webp，别超过 400KB。
**删掉 `image` 这一行就会自动回落到程序化占位图**，不会出现空框。

### 4. 换 Logo

品牌标记是 `public/brand-mark.svg`，由 `LDArt-half.svg` 处理而来：裁掉了原始 1350×1350 画布上的空白，填充统一成品牌青 `#2be0ff`。
`public/favicon.svg` 是同一份路径做出的方形应用图标（取龙头特写，16px 下才认得出）。

要换颜色，改两个文件里 `<svg ... fill="#2be0ff">` 这一处即可。头部尺寸在 `src/components/Header.astro` 的 `<Logo size={35} />`，
移动端在同一个文件的媒体查询里用 `--mark-h` 覆盖。

> 开场动画 `public/intro.html` 里的龙是另一套素材（盘旋的长龙 + 手写体字标），没动它 —— 动效是围着那只龙调的。

### 5. 配色 / 深浅色

`src/styles/global.css` 顶部有两套变量：`:root[data-theme='dark']` 和 `:root[data-theme='light']`。
**组件里不要写死颜色**，一律用变量，否则浅色主题下会脏。

- `--bg` 底色 / `--text` 正文 / `--muted` 次要文字
- `--accent` 主色（深色 `#2be0ff`，浅色压成 `#0b93b8` 才在白底上看得清）
- `--line`、`--tint`、`--card-a` 等语义变量，两套主题各有一套值
- `--stroke` 是描边字（首屏 STUDIO、联系区、404 的镂空大字），浅色下必须压深

主题默认**深色**，用户点右上角月亮/太阳后写进 `localStorage` 的 `ds-theme`，下次直接生效。
变量名 `--mark-tone` / `--mark-glow` 控制 logo 在浅色下的压暗程度和光晕。

### 6. 语言（中 / 英）

英文是默认语言，**不带前缀**（根路径 `/`）；中文在 `/zh/` 下面。

| 文件 | 作用 |
|---|---|
| `src/data/site.ts` | 所有界面文案，`copy.zh` / `copy.en` 两套 |
| `src/content/projects/*.md` | 中文项目内容 |
| `src/content/projects-en/*.md` | 英文项目内容，**slug 必须和中文那个一致** |

要加英文项目：在 `projects-en/` 建同名文件，frontmatter 的 `slug` 跟中文那边写一样的值，
语言切换按钮才能对上同一个项目。

- 页面结构只有一份（`src/views/Home.astro`、`src/views/Project.astro`），两种语言共用
- 站内链接统一走 `localeUrl('/projects/x', lang)`，它会自动补 `base` 和 `/zh` 前缀
- 右上角语言按钮的地址由 `altLangHref()` 算，会自动保留当前页
- 顶部的 `<link rel="alternate" hreflang>` 也一并生成好了

## 部署

### 主站：GitHub Pages（已接通）

- 网址：**https://rockeyld.github.io/Dragon-Studio/**
- 仓库：**https://github.com/RockeyLD/Dragon-Studio**
- 构建：`.github/workflows/deploy.yml`，推 `main` 就自动跑，约 1 分钟上线
- Pages 源：**Settings → Pages → Source = GitHub Actions**

**怎么发布改动**：双击 `发布到GitHub.command`（提交 + 推送），或者

```bash
cd "/Users/s031010/Desktop/My Work/Dragon Studio"
git add -A && git commit -m "update" && git push origin main
```

Actions 负责构建，本地不需要出包，也不需要 token。

**认证方式**：仓库 **Settings → Deploy keys** 里那把 `Dragon Studio 本机`，
对应本机 `~/.ssh/id_ed25519_dragon`。deploy key 只对这个仓库有效，写权限。

> 为什么不用 HTTPS：这台机器的代理把 `github.com` 的 HTTPS 挡死了（curl 返回 000），
> 只有 `api.github.com` 通。所以 git 一律走 SSH，别改成 https 地址。

> `gh-pages` 分支是早期用 API 直推的一份构建快照，现在没在用。留着当备份，也可以删。

### 备用：workbuddy.host

https://dragon-studio.app.workbuddy.host/?sharecode=RGL5SIAZ6W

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

### 本机构建的一个坑

这台机器内存偏紧（实测空闲只有约 110MB），`astro build` 偶尔会被系统 SIGKILL 掉，
表现是退出码 137、没有任何输出。遇到就重试，或者关掉点别的东西。线上构建跑在 GitHub 的机器上，
不受这个影响 —— 所以「本地出包失败」不影响发布。

## 备注

- 没有用任何第三方 UI 框架和图标库，样式和 Logo 全是手写，没有授权纠纷。
- 站内链接统一走 `src/lib/url.ts`：`url()` 补 base 前缀，`localeUrl()` 再加语言前缀。
- 缩略图占位是确定性生成的：同一个项目名永远得到同一张图案。
- 主题切换没有任何第三方依赖，就一段内联脚本 + 两个 CSS 变量块。
