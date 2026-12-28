import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const entrySchema = z.object({
  title: z.string(),
  urlSlug: z.string(),
  lang: z.enum(['en', 'zh-cn']),
  date: z.coerce.date(),
  draft: z.boolean().default(false),
  summary: z.string().default(''),
  description: z.string().default(''),
  translationKey: z.string().optional(),
  tags: z.array(z.string()).default([]),
  categories: z.array(z.string()).default([]),
  authorship: z.string().optional(),
  topic: z.string().optional(),
  series: z.array(z.string()).default([]),
  authors: z.array(z.string()).default(['Xifan']),
  featuredImage: z.string().optional(),
  hasMath: z.boolean().default(false),
  showToc: z.boolean().default(true),
});

const portfolio = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/portfolio' }),
  schema: entrySchema,
});

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: entrySchema,
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    key: z.string(),
    lang: z.enum(['en', 'zh-cn']),
    description: z.string().default(''),
    date: z.coerce.date().optional(),
  }),
});

export const collections = { portfolio, articles, pages };
