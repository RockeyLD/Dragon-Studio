import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * 一个项目 = 一个 .md 文件，文件名就是 URL 里的 slug。
 * 中文在 src/content/projects/，英文在 src/content/projects-en/
 * 两边用同一个 slug，语言切换才能对上号。
 */
const projectSchema = z.object({
  // 项目展示名
  title: z.string(),
  // URL slug，必须和另一个语言的文件名一致
  slug: z.string(),
  // 年份，写字符串省事（"2026"、"2025–2026" 都行）
  year: z.string().default(''),
  // 状态标签
  status: z
    .enum(['released', 'in-development', 'prototype', 'archived'])
    .default('in-development'),
  // 卡片上那一行小字
  tagline: z.string().default(''),
  // 详情页开头的一段话
  summary: z.string().default(''),
  // 卡片上的分类标签
  tags: z.array(z.string()).default([]),
  // 缩略图模板
  thumbnail: z
    .object({
      // 有图就用图：放 public/thumbnails/xxx.jpg，这里写相对路径
      image: z.string().optional(),
      // 没有图时，用这个主色生成程序化缩略图
      accent: z.string().default('#2be0ff'),
      // 占位图案：grid | diagonal | waves | orbit | bars
      pattern: z
        .enum(['grid', 'diagonal', 'waves', 'orbit', 'bars'])
        .default('grid'),
      // 占位图上的水印字（默认取 title 首字母）
      mark: z.string().optional(),
    })
    .default({}),
  // 外部链接
  links: z
    .array(z.object({ label: z.string(), href: z.string() }))
    .default([]),
  // 首页是否置顶（横跨两列）
  featured: z.boolean().default(false),
  // 排序，数字小的在前（两侧语言保持一致）
  order: z.number().default(99),
  // 草稿：true 则构建时不显示
  draft: z.boolean().default(false),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: projectSchema,
});

const projectsEn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects-en' }),
  schema: projectSchema,
});

export const collections = { projects, projectsEn };
