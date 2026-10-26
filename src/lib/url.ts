/**
 * 路径工具 —— 负责三件事：
 * 1. 把站内路径拼上 GitHub Pages 的 base 前缀
 * 2. 给路径加上语言前缀（英文是默认语言，无前缀；中文 /zh/）
 * 3. 在两种语言之间互跳
 */
import { DEFAULT_LANG, LANGS, type Lang } from '../data/site';

const RAW_BASE = import.meta.env.BASE_URL;
const BASE = RAW_BASE.endsWith('/') ? RAW_BASE.slice(0, -1) : RAW_BASE;

/** '/projects' -> '/Dragon-Studio/projects' */
export function url(path = '/'): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  const clean = path.startsWith('/') ? path : `/${path}`;
  const full = `${BASE}${clean}`;
  return full || '/';
}

/** 带语言前缀的站内路径：localeUrl('/projects', 'zh') -> '/Dragon-Studio/zh/projects' */
export function localeUrl(path = '/', lang: Lang = DEFAULT_LANG): string {
  if (lang === DEFAULT_LANG) return url(path);
  const clean = path.startsWith('/') ? path : `/${path}`;
  return url(clean === '/' ? `/${lang}/` : `/${lang}${clean}`);
}

/** 从 /Dragon-Studio/zh/projects/x 里看出 'zh'；没前缀就是默认语言 */
export function langFromPath(pathname: string): Lang {
  let path = pathname;
  if (BASE && path.startsWith(BASE)) path = path.slice(BASE.length);
  path = path || '/';
  const hit = LANGS.find((l) => l !== DEFAULT_LANG && new RegExp(`^/${l}(/|$)`).test(path));
  return hit ?? DEFAULT_LANG;
}

/** 当前页面对应的另一种语言的地址，用于语言切换按钮 */
export function altLangHref(pathname: string, from: Lang, to: Lang): string {
  let path = pathname;
  if (BASE && path.startsWith(BASE)) path = path.slice(BASE.length);
  path = path || '/';

  // 先去掉现有语言前缀，得到"语言中立的路径"
  if (from !== DEFAULT_LANG) {
    path = path.replace(new RegExp(`^/${from}(?=/|$)`), '') || '/';
  }

  if (to === DEFAULT_LANG) return url(path);
  return url(path === '/' ? `/${to}/` : `/${to}${path}`);
}
