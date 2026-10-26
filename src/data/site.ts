/**
 * 全站文案 —— 中英两套，改这一个文件就能改整站。
 *
 * 结构：BRAND 放跟语言无关的东西（名字、邮箱、链接），
 * copy.zh / copy.en 放所有会随语言变的文字。
 */

export const BRAND = {
  name: 'Dragon Studio',
  email: 'rl.longdragon@gmail.com',
  since: '2023',
  social: [
    { label: 'GitHub', href: 'https://github.com/RockeyLD' },
    { label: 'Email', href: 'mailto:rl.longdragon@gmail.com' },
  ],
} as const;

export const copy = {
  zh: {
    // <html lang>
    htmlLang: 'zh-CN',
    // 浏览器标签 / 搜索结果里的一句话
    description:
      'Dragon Studio 是一个独立创作工作室，做实时影像、交互体验和小游戏。',

    tagline: '独立工作室 · 影像 / 互动 / 实验',
    taglineAlt: 'An independent studio building worlds, one frame at a time.',

    nav: {
      projects: '项目',
      studio: '工作室',
      contact: '联系',
      cta: '打个招呼',
      menu: '导航',
    },

    hero: {
      eyebrow: `独立工作室 — ${BRAND.since} 年至今`,
      viewProjects: '看项目',
      getInTouch: '联系我',
      stats: {
        projects: '项目',
        released: '已发布',
        basedIn: '所在地',
        status: '状态',
        basedInValue: '地球',
        statusValue: '接受委托',
      },
    },

    marquee: ['实时影像', '3D 与动态', '交互', '网页', '短片', '工具'],

    studio: {
      eyebrow: '工作室',
      titleLine1: '小团队，',
      titleLine2: '做能记住的东西',
    },

    about: [
      'Dragon Studio 是一个独立创作工作室，做影像、交互和小游戏。名字来自一条龙——不是那种守着金币睡觉的龙，是那种半夜三点还在调渲染参数、第二天早上还能给你端出一版能跑的东西的龙。',
      '我们相信小团队能做出有棱角的东西：不追求把所有人都说服，只追求让看到的人记住。每个项目都从一张草图开始，最后要么变成能玩的东西，要么变成一段能看的影像，要么变成一条写进日志的教训。',
    ],

    services: [
      { title: 'Real-time Visuals', desc: '实时光影、程序化动画与品牌开场影像。' },
      { title: 'Interactive', desc: '网页交互、小游戏与可玩的实验。' },
      { title: '3D & Motion', desc: '建模、材质、镜头语言与后期合成。' },
      { title: 'Tooling', desc: '自己用的工具与流程，做完顺手开源。' },
    ],

    projects: {
      eyebrow: '项目',
      title: '做过与在做的事',
      count: '件作品',
      empty: '还没有公开的项目。',
      note: '更多实验与半成品散落在别处 —— ',
      noteLink: '问我要',
    },

    contact: {
      eyebrow: '联系',
      titleLine1: '有想法？',
      titleLine2: '写邮件。',
      note: '合作、委托、或者只是想聊两句，都发邮件。',
    },

    project: {
      back: '全部项目',
      year: '年份',
      status: '状态',
      links: '链接',
      previous: '上一个',
      next: '下一个',
      bodyFallback: '这个项目的详细说明还在写。',
    },

    status: {
      released: '已发布',
      'in-development': '开发中',
      prototype: '原型',
      archived: '归档',
    },

    footer: {
      sitemap: '站内',
      elsewhere: '别处',
      rights: '保留所有权利',
      colophon: 'Astro 构建，托管在 GitHub Pages。',
    },

    a11y: {
      toLight: '切换到浅色',
      toDark: '切换到深色',
      langSwitch: 'Switch to English',
      langLabel: 'EN',
      skip: '跳到正文',
      primaryNav: '主导航',
      projectNav: '项目导航',
    },

    notFound: {
      title: '404',
      text: '这一页不存在。可能是龙吃了，也可能只是链接过期了。',
      back: '回工作室',
    },
  },

  en: {
    htmlLang: 'en',
    description:
      'Dragon Studio is an independent creative studio building real-time visuals, interactive experiences and small games.',

    tagline: 'An independent studio building worlds, one frame at a time.',
    taglineAlt: '独立工作室 · 影像 / 互动 / 实验',

    nav: {
      projects: 'Projects',
      studio: 'Studio',
      contact: 'Contact',
      cta: 'Say hi',
      menu: 'Navigation',
    },

    hero: {
      eyebrow: `Independent Studio — Est. ${BRAND.since}`,
      viewProjects: 'View projects',
      getInTouch: 'Get in touch',
      stats: {
        projects: 'Projects',
        released: 'Released',
        basedIn: 'Based in',
        status: 'Status',
        basedInValue: 'Earth',
        statusValue: 'Open for work',
      },
    },

    marquee: ['Real-time', '3D & Motion', 'Interactive', 'Web', 'Short Film', 'Tooling'],

    studio: {
      eyebrow: 'The Studio',
      titleLine1: 'Small team,',
      titleLine2: 'things people remember',
    },

    about: [
      'Dragon Studio is an independent creative studio working in motion, interaction and small games. The name comes from a dragon — not the kind that sleeps on a pile of gold, the kind that is still tuning render parameters at 3 a.m. and hands you something that runs by morning.',
      'We believe small teams can make things with edges. We are not trying to convince everyone, only to make the people who look remember. Every project starts as a sketch and ends up either playable, watchable, or a lesson written into the log.',
    ],

    services: [
      { title: 'Real-time Visuals', desc: 'Real-time lighting, procedural animation, brand openers.' },
      { title: 'Interactive', desc: 'Web interaction, small games, playable experiments.' },
      { title: '3D & Motion', desc: 'Modeling, materials, camera language and compositing.' },
      { title: 'Tooling', desc: 'In-house tools and pipelines, open-sourced when done.' },
    ],

    projects: {
      eyebrow: 'Projects',
      title: 'Built and building',
      count: 'selected works',
      empty: 'No public projects yet.',
      note: 'More experiments and half-finished things live elsewhere — ',
      noteLink: 'ask me',
    },

    contact: {
      eyebrow: 'Contact',
      titleLine1: 'Got an idea?',
      titleLine2: 'Send a mail.',
      note: 'Collaboration, commissions, or just saying hi — email works.',
    },

    project: {
      back: 'All projects',
      year: 'Year',
      status: 'Status',
      links: 'Links',
      previous: 'Previous',
      next: 'Next',
      bodyFallback: 'The full write-up for this one is still being written.',
    },

    status: {
      released: 'Released',
      'in-development': 'In development',
      prototype: 'Prototype',
      archived: 'Archived',
    },

    footer: {
      sitemap: 'Sitemap',
      elsewhere: 'Elsewhere',
      rights: 'All rights reserved',
      colophon: 'Built with Astro. Hosted on GitHub Pages.',
    },

    a11y: {
      toLight: 'Switch to light',
      toDark: 'Switch to dark',
      langSwitch: '切换到中文',
      langLabel: '中文',
      skip: 'Skip to content',
      primaryNav: 'Primary',
      projectNav: 'Project navigation',
    },

    notFound: {
      title: '404',
      text: 'This page does not exist. Either the dragon ate it, or the link just expired.',
      back: 'Back to studio',
    },
  },
} as const;

export type Lang = keyof typeof copy;
export const LANGS: Lang[] = ['en', 'zh'];
/** 英文是默认语言 —— 根路径 / 就是英文，中文挂在 /zh/ 下面 */
export const DEFAULT_LANG: Lang = 'en';

export const t = (lang: Lang) => copy[lang];
