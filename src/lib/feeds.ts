import { getCollection } from 'astro:content';
import { journeyContent } from '../data/journey';
import {
  SITE,
  buildRssXml,
  formatDateShort,
  portfolioHref,
  stripMarkdown,
  withLang,
  type IndexableEntry,
  type Lang,
} from './site';

export async function getPublishedEntries(lang: Lang): Promise<IndexableEntry[]> {
  const portfolio = await getCollection('portfolio', (e) => e.data.lang === lang && !e.data.draft);
  const articles = await getCollection('articles', (e) => e.data.lang === lang && !e.data.draft);

  return [
    ...portfolio.map((e) => ({
      section: 'portfolio' as const,
      slug: e.data.urlSlug,
      lang: e.data.lang,
      title: e.data.title,
      date: e.data.date,
      summary: e.data.summary,
      url: portfolioHref(lang, e.data.urlSlug),
      featuredImage: e.data.featuredImage,
      tags: e.data.tags,
      categories: e.data.categories,
      authorship: e.data.authorship,
      topic: e.data.topic,
      series: e.data.series,
      authors: e.data.authors,
    })),
    ...articles.map((e) => ({
      section: 'articles' as const,
      slug: e.data.urlSlug,
      lang: e.data.lang,
      title: e.data.title,
      date: e.data.date,
      summary: e.data.summary,
      url: withLang(lang, `/articles/${e.data.urlSlug}/`),
      featuredImage: e.data.featuredImage,
      tags: e.data.tags,
      categories: e.data.categories,
      authorship: e.data.authorship,
      topic: e.data.topic,
      series: e.data.series,
      authors: e.data.authors,
    })),
  ].sort((a, b) => b.date.getTime() - a.date.getTime());
}

export async function buildSearchJson(lang: Lang): Promise<Response> {
  const portfolio = await getCollection('portfolio', (e) => e.data.lang === lang && !e.data.draft);
  const articles = await getCollection('articles', (e) => e.data.lang === lang && !e.data.draft);
  const pages = await getCollection(
    'pages',
    (p) => p.data.lang === lang && (p.data.key === 'about' || p.data.key === 'others')
  );

  const records = [
    ...portfolio.map((e) => ({
      title: e.data.title,
      section: lang === 'zh-cn' ? '作品集' : 'Portfolio',
      date: formatDateShort(e.data.date),
      permalink: portfolioHref(lang, e.data.urlSlug),
      summary: e.data.summary,
      tags: e.data.tags,
      categories: e.data.categories,
      content: stripMarkdown(e.body || ''),
    })),
    ...articles.map((e) => ({
      title: e.data.title,
      section: lang === 'zh-cn' ? '文章' : 'Articles',
      date: formatDateShort(e.data.date),
      permalink: withLang(lang, `/articles/${e.data.urlSlug}/`),
      summary: e.data.summary,
      tags: e.data.tags,
      categories: e.data.categories,
      content: stripMarkdown(e.body || ''),
    })),
    ...pages.map((p) => ({
      title: p.data.title,
      section: lang === 'zh-cn' ? '页面' : 'Pages',
      date: p.data.date ? formatDateShort(p.data.date) : '',
      permalink: withLang(lang, `/${p.data.key}/`),
      summary: p.data.description,
      tags: [],
      categories: [],
      content: stripMarkdown(p.body || ''),
    })),
    {
      title: lang === 'zh-cn' ? '旅程' : 'Journey',
      section: lang === 'zh-cn' ? '页面' : 'Pages',
      date: '',
      permalink: withLang(lang, '/journey/'),
      summary:
        lang === 'zh-cn'
          ? '从苏州到阿姆斯特丹、伦敦，再到数据产品与分析工程。'
          : 'From Suzhou to Amsterdam and London, then into data product and analytics engineering.',
      tags: [],
      categories: [],
      content: [
        journeyContent[lang].endLabel,
        ...journeyContent[lang].stops.map((stop) =>
          [stop.place, stop.meta, stop.why || ''].join(' ')
        ),
      ].join(' '),
    },
  ];

  return new Response(JSON.stringify(records, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}

export async function buildSectionRss(
  lang: Lang,
  section: 'all' | 'articles' | 'portfolio'
): Promise<Response> {
  const entries = (await getPublishedEntries(lang)).filter(
    (item) => section === 'all' || item.section === section
  );
  const feedUrl =
    section === 'all' ? withLang(lang, '/index.xml') : withLang(lang, `/${section}/index.xml`);
  const sectionLabel =
    section === 'all'
      ? SITE.name
      : section === 'portfolio'
        ? lang === 'zh-cn'
          ? `${SITE.name} · 作品集`
          : `${SITE.name} · Portfolio`
        : lang === 'zh-cn'
          ? `${SITE.name} · 文章`
          : `${SITE.name} · Articles`;
  const xml = buildRssXml({
    title: sectionLabel,
    description:
      lang === 'zh-cn'
        ? '受治理的数据模型、数据质量、埋点与评测体系。'
        : 'Governed data models, data quality, telemetry, and evaluation systems.',
    siteUrl: SITE.url,
    feedUrl,
    lang,
    items: entries,
  });

  return new Response(xml, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
}
