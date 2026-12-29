import { getPublishedEntries } from '../lib/feeds';
import { SITE } from '../lib/site';

export async function GET() {
  const enEntries = await getPublishedEntries('en');
  const zhEntries = await getPublishedEntries('zh-cn');

  const staticPaths = [
    '/',
    '/zh-cn/',
    '/portfolio/',
    '/zh-cn/portfolio/',
    '/articles/',
    '/zh-cn/articles/',
    '/about/',
    '/zh-cn/about/',
    '/journey/',
    '/zh-cn/journey/',
    '/others/',
    '/zh-cn/others/',
    '/search/',
    '/zh-cn/search/',
  ];

  const urls = [
    ...staticPaths.map((p) => ({ loc: `${SITE.url}${p}`, lastmod: '' })),
    ...[...enEntries, ...zhEntries].map((e) => ({
      loc: `${SITE.url}${e.url}`,
      lastmod: e.date.toISOString().slice(0, 10),
    })),
  ];

  const body = `<?xml version="1.0" encoding="utf-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) =>
      `  <url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`
  )
  .join('\n')}
</urlset>
`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
