import { describe, expect, it } from 'vitest';
import {
  WORK_ROUTES,
  altLang,
  buildRssXml,
  buildTaxonomyMap,
  estimateReadingTime,
  extractTerms,
  formatDateFull,
  formatDateShort,
  langPrefix,
  portfolioHref,
  slugifyTerm,
  stripMarkdown,
  withLang,
  xmlEscape,
  type IndexableEntry,
} from '../../src/lib/site';

const baseEntry: IndexableEntry = {
  section: 'articles',
  slug: 'example',
  lang: 'en',
  title: 'Example',
  date: new Date('2026-10-14T00:00:00Z'),
  summary: 'Summary',
  url: '/articles/example/',
  tags: ['NL2SQL', 'RAG'],
  categories: ['Engineering'],
  authorship: 'AI-collaborated',
  topic: 'Tech',
  series: [],
  authors: ['Xifan'],
};

describe('language helpers', () => {
  it('prefixes paths for zh-cn only', () => {
    expect(langPrefix('en')).toBe('');
    expect(langPrefix('zh-cn')).toBe('/zh-cn');
    expect(withLang('en', '/about/')).toBe('/about/');
    expect(withLang('en', 'about/')).toBe('/about/');
    expect(withLang('zh-cn', '/')).toBe('/zh-cn/');
    expect(withLang('zh-cn', '/about/')).toBe('/zh-cn/about/');
    expect(altLang('en')).toBe('zh-cn');
    expect(altLang('zh-cn')).toBe('en');
  });

  it('builds canonical portfolio and work URLs', () => {
    expect(portfolioHref('en', 'leadx-case-study')).toBe('/work/leadx/');
    expect(portfolioHref('zh-cn', 'leadx-case-study')).toBe('/zh-cn/work/leadx/');
    expect(portfolioHref('en', 'nl2sql-dify-case-study')).toBe('/work/nl2sql/');
    expect(portfolioHref('zh-cn', 'nl2sql-dify-case-study')).toBe('/zh-cn/work/nl2sql/');
    expect(portfolioHref('en', 'some-other-project')).toBe('/portfolio/some-other-project/');
    expect(WORK_ROUTES['leadx-case-study']).toBe('/work/leadx/');
    expect(Object.keys(WORK_ROUTES)).toHaveLength(2);
  });
});

describe('slugifyTerm', () => {
  it('normalizes Latin terms', () => {
    expect(slugifyTerm('Project Case Studies')).toBe('project-case-studies');
    expect(slugifyTerm('AI-collaborated')).toBe('ai-collaborated');
    expect(slugifyTerm('Café')).toBe('cafe');
  });

  it('keeps CJK characters', () => {
    expect(slugifyTerm('项目复盘')).toBe('项目复盘');
    expect(slugifyTerm('AI 协作')).toBe('ai-协作');
  });
});

describe('date and reading time helpers', () => {
  it('formats dates', () => {
    expect(formatDateShort(new Date('2026-10-14T12:00:00Z'))).toBe('2026·10');
    expect(formatDateFull(new Date('2026-10-14T00:00:00Z'), 'en')).toBe('Oct 14, 2026');
    expect(formatDateFull(new Date('2026-10-14T00:00:00Z'), 'zh-cn')).toBe('2026/10/14');
  });

  it('estimates reading time for English and Chinese', () => {
    expect(estimateReadingTime('')).toBe(1);
    expect(estimateReadingTime('word '.repeat(440))).toBe(2);
    expect(estimateReadingTime('字'.repeat(840))).toBe(2);
    expect(estimateReadingTime('字'.repeat(10) + ' ' + 'word '.repeat(220))).toBe(2);
  });
});

describe('markdown and XML helpers', () => {
  it('strips markdown and HTML syntax', () => {
    const input =
      '## Title\n\n```js\nconst a = 1;\n```\n\n![alt](/img.png) [link](https://example.com) <b>bold</b>';
    expect(stripMarkdown(input)).toBe('Title link bold');
  });

  it('escapes XML entities', () => {
    expect(xmlEscape(`<a href="x" data='y'>&</a>`)).toBe(
      '&lt;a href=&quot;x&quot; data=&apos;y&apos;&gt;&amp;&lt;/a&gt;'
    );
  });

  it('builds RSS with escaped fields and absolute links', () => {
    const xml = buildRssXml({
      title: 'Test <Feed>',
      description: 'Desc & more',
      siteUrl: 'https://example.com',
      feedUrl: '/index.xml',
      lang: 'en',
      items: [{ ...baseEntry, title: 'A < B', summary: 'Summary & notes' }],
    });
    expect(xml).toContain('<title>Test &lt;Feed&gt;</title>');
    expect(xml).toContain('<description>Desc &amp; more</description>');
    expect(xml).toContain('<link>https://example.com/articles/example/</link>');
    expect(xml).toContain('<title>A &lt; B</title>');
    expect(xml).toContain('<description>Summary &amp; notes</description>');
    expect(xml).toContain('<language>en</language>');
  });
});

describe('taxonomy helpers', () => {
  it('extracts terms per taxonomy key', () => {
    expect(extractTerms(baseEntry, 'tags')).toEqual(['NL2SQL', 'RAG']);
    expect(extractTerms(baseEntry, 'categories')).toEqual(['Engineering']);
    expect(extractTerms(baseEntry, 'authorship')).toEqual(['AI-collaborated']);
    expect(extractTerms(baseEntry, 'topic')).toEqual(['Tech']);
    expect(extractTerms(baseEntry, 'series')).toEqual([]);
    expect(extractTerms(baseEntry, 'authors')).toEqual(['Xifan']);
  });

  it('groups entries into sorted buckets', () => {
    const other: IndexableEntry = { ...baseEntry, slug: 'other', tags: ['RAG', 'Evaluation'] };
    const buckets = buildTaxonomyMap([baseEntry, other], 'tags');
    expect(buckets.map((bucket) => [bucket.slug, bucket.items.length])).toEqual([
      ['rag', 2],
      ['evaluation', 1],
      ['nl2sql', 1],
    ]);
  });
});
