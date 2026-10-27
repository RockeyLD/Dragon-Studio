import fs from 'node:fs';
import path from 'node:path';

/**
 * 社交分享卡：优先用 public/og/<slug>.jpg，没有就退回站点通用卡。
 * 新项目想有自己的卡片，就把 1200×630 的 jpg 丢进 public/og/，文件名跟 slug 一致。
 */
export function ogImageFor(slug?: string): string {
  if (slug) {
    const file = path.join(process.cwd(), 'public', 'og', `${slug}.jpg`);
    if (fs.existsSync(file)) return `/og/${slug}.jpg`;
  }
  return '/og/home.jpg';
}
