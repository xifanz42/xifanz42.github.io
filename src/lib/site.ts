import { WORK_ENTRIES } from '../data/work';

export type Lang = 'en' | 'zh-cn';

export const SITE = {
  name: 'Xifan',
  fullName: 'Xifan Zou',
  url: 'https://xifanz42.github.io',
  email: 'xifan.zou@outlook.com',
  github: 'https://github.com/xifanz42',
  ga4Id: 'G-YQ9KK9WLNC',
  clarityId: 'yk3e1tw4zc',
  gscVerification: 'vv6XQcPp1r31BKdT4Gt2_LHDXm-eSv6JnqmJNn7ozUA',
  langStorageKey: 'xifan_preferred_language',
  themeStorageKey: 'xifan_theme',
};

export function langPrefix(lang: Lang): string {
  return lang === 'zh-cn' ? '/zh-cn' : '';
}

export function withLang(lang: Lang, path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (lang === 'zh-cn') {
    return normalized === '/' ? '/zh-cn/' : `/zh-cn${normalized}`;
  }
  return normalized;
}

export function altLang(lang: Lang): Lang {
  return lang === 'zh-cn' ? 'en' : 'zh-cn';
}

/** Canonical case-study routes keyed by portfolio content urlSlug. */
export const WORK_ROUTES: Record<string, string> = Object.fromEntries(
  WORK_ENTRIES.map((entry) => [entry.contentSlug, `/work/${entry.route}/`])
);

/** Canonical URL for a portfolio entry: custom work route when it exists, else detail page. */
export function portfolioHref(lang: Lang, slug: string): string {
  const workRoute = WORK_ROUTES[slug];
  return workRoute ? withLang(lang, workRoute) : withLang(lang, `/portfolio/${slug}/`);
}

export function slugifyTerm(term: string): string {
  const trimmed = term.trim().toLowerCase();
  const ascii = trimmed
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\u4e00-\u9fff]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return ascii || encodeURIComponent(trimmed);
}

export function formatDateShort(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  return `${y}·${m}`;
}

export function formatDateFull(date: Date, lang: Lang): string {
  return date.toLocaleDateString(lang === 'zh-cn' ? 'zh-CN' : 'en-US', {
    year: 'numeric',
    month: lang === 'zh-cn' ? 'numeric' : 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export function estimateReadingTime(text: string): number {
  const cjkCount = (text.match(/[\u4e00-\u9fff]/g) || []).length;
  const wordCount = text
    .replace(/[\u4e00-\u9fff]/g, ' ')
    .replace(/```[\s\S]*?```/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length;
  const minutes = Math.ceil(cjkCount / 420 + wordCount / 220);
  return Math.max(1, minutes);
}

export function stripMarkdown(md: string): string {
  return md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`~|-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function xmlEscape(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export type TaxonomyKey = 'tags' | 'categories' | 'authorship' | 'topic' | 'series' | 'authors';

export const TAXONOMY_META: Record<
  TaxonomyKey,
  { en: string; zh: string; descEn: string; descZh: string }
> = {
  tags: {
    en: 'Tags',
    zh: '标签',
    descEn: 'Keywords across case studies and essays.',
    descZh: '跨案例与文章的主题关键词。',
  },
  categories: {
    en: 'Categories',
    zh: '分类',
    descEn: 'High-level grouping of published work.',
    descZh: '按内容类型汇总的已发布内容。',
  },
  authorship: {
    en: 'Authorship',
    zh: '创作方式',
    descEn: 'Whether a piece was AI-collaborated or human-written.',
    descZh: '标注文章由人工独立撰写还是 AI 协作完成。',
  },
  topic: {
    en: 'Topics',
    zh: '主题',
    descEn: 'Tech notes versus personal reflections.',
    descZh: '区分技术与个人两大主题维度。',
  },
  series: {
    en: 'Series',
    zh: '系列',
    descEn: 'Multi-part sequences grouped together.',
    descZh: '关联成系列的连续内容。',
  },
  authors: {
    en: 'Authors',
    zh: '作者',
    descEn: 'Contributors to published pages.',
    descZh: '页面与文章的作者归档。',
  },
};

export interface IndexableEntry {
  section: 'portfolio' | 'articles';
  slug: string;
  lang: Lang;
  title: string;
  date: Date;
  summary: string;
  url: string;
  featuredImage?: string;
  tags: string[];
  categories: string[];
  authorship?: string;
  topic?: string;
  series: string[];
  authors: string[];
}

export function extractTerms(entry: IndexableEntry, key: TaxonomyKey): string[] {
  switch (key) {
    case 'tags':
      return entry.tags;
    case 'categories':
      return entry.categories;
    case 'series':
      return entry.series;
    case 'authors':
      return entry.authors;
    case 'authorship':
      return entry.authorship ? [entry.authorship] : [];
    case 'topic':
      return entry.topic ? [entry.topic] : [];
  }
}

export function buildTaxonomyMap(
  entries: IndexableEntry[],
  key: TaxonomyKey
): Array<{ term: string; slug: string; items: IndexableEntry[] }> {
  const map = new Map<string, { term: string; slug: string; items: IndexableEntry[] }>();
  for (const entry of entries) {
    for (const term of extractTerms(entry, key)) {
      const slug = slugifyTerm(term);
      const existing = map.get(slug);
      if (existing) {
        existing.items.push(entry);
      } else {
        map.set(slug, { term, slug, items: [entry] });
      }
    }
  }
  return [...map.values()].sort(
    (a, b) => b.items.length - a.items.length || a.term.localeCompare(b.term)
  );
}

export function buildRssXml(opts: {
  title: string;
  description: string;
  siteUrl: string;
  feedUrl: string;
  lang: Lang;
  items: IndexableEntry[];
}): string {
  const itemsXml = opts.items
    .map(
      (item) => `    <item>
      <title>${xmlEscape(item.title)}</title>
      <link>${opts.siteUrl}${item.url}</link>
      <guid isPermaLink="true">${opts.siteUrl}${item.url}</guid>
      <pubDate>${item.date.toUTCString()}</pubDate>
      <description>${xmlEscape(item.summary)}</description>
    </item>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="utf-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${xmlEscape(opts.title)}</title>
    <link>${opts.siteUrl}${opts.lang === 'zh-cn' ? '/zh-cn/' : '/'}</link>
    <description>${xmlEscape(opts.description)}</description>
    <language>${opts.lang === 'zh-cn' ? 'zh-cn' : 'en'}</language>
    <atom:link href="${opts.siteUrl}${opts.feedUrl}" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>
`;
}
