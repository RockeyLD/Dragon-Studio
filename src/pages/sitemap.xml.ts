import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { url } from '../lib/url';

/**
 * /sitemap.xml —— 手工生成，不引第三方集成。
 * 收录：中英首页 + 每个项目的详情页。404 和 sitemap 自身不收。
 */
export const GET: APIRoute = async ({ site }) => {
  const en = await getCollection('projectsEn', ({ data }) => !data.draft);
  const zh = await getCollection('projects', ({ data }) => !data.draft);

  const paths = [
    '/',
    '/zh/',
    ...en.map((p) => `/projects/${p.data.slug}/`),
    ...zh.map((p) => `/zh/projects/${p.data.slug}/`),
  ];

  const origin = (site ?? new URL('https://rockeyld.github.io')).origin;
  const body = paths
    .map((p) => `  <url>\n    <loc>${origin}${url(p)}</loc>\n  </url>`)
    .join('\n');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } }
  );
};
