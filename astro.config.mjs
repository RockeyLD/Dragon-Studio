import { defineConfig } from 'astro/config';

// ─────────────────────────────────────────────────────────────
// GitHub Pages 配置
// 如果仓库名不是 Dragon-Studio，只改下面两行：
//   site: 'https://<你的用户名>.github.io'
//   base: '/<仓库名>'
// 若部署到 <用户名>.github.io 这个仓库（根域名），把 base 改成 '/'
// ─────────────────────────────────────────────────────────────
// 部署到别的托管（根路径）时，用环境变量覆盖：DS_BASE=/ npm run build
const base = process.env.DS_BASE ?? '/Dragon-Studio';

export default defineConfig({
  site: 'https://rockeyld.github.io',
  base,
  trailingSlash: 'ignore',
  build: {
    assets: '_assets',
  },
});
