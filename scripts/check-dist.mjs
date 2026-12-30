import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';

const DIST = resolve('dist');
const SITE_URL = 'https://xifanz42.github.io';
const errors = [];

const REQUIRED_SITEMAP_PATHS = [
  '/',
  '/zh-cn/',
  '/portfolio/',
  '/zh-cn/portfolio/',
  '/articles/',
  '/zh-cn/articles/',
  '/journey/',
  '/zh-cn/journey/',
  '/work/leadx/',
  '/zh-cn/work/leadx/',
  '/work/nl2sql/',
  '/zh-cn/work/nl2sql/',
  '/articles/nl2sql-agent-eval-measurement-validity/',
  '/zh-cn/articles/nl2sql-agent-eval-measurement-validity/',
  '/about/',
  '/zh-cn/about/',
  '/search/',
  '/zh-cn/search/',
];

if (!existsSync(DIST)) {
  console.error('dist/ not found — run npm run build first');
  process.exit(1);
}

function walk(dir) {
  const files = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walk(full));
    else files.push(full);
  }
  return files;
}

function htmlPathForUrlPath(urlPath) {
  let clean = urlPath.split('#')[0].split('?')[0];
  try {
    clean = decodeURIComponent(clean);
  } catch {
    // Keep the raw path; existence check below will report malformed URLs.
  }
  if (clean.endsWith('/')) return join(DIST, clean, 'index.html');
  return join(DIST, clean);
}

function urlPathExists(urlPath) {
  const candidates = [htmlPathForUrlPath(urlPath)];
  // Percent-encoded hrefs (e.g. CJK taxonomy terms) may be written decoded or encoded in dist.
  try {
    const decodedPath = decodeURIComponent(urlPath);
    if (decodedPath !== urlPath) candidates.push(htmlPathForUrlPath(decodedPath));
  } catch {
    // Malformed percent-encoding is reported by the caller as broken.
  }
  try {
    const encodedPath = encodeURI(urlPath);
    if (encodedPath !== urlPath) candidates.push(htmlPathForUrlPath(encodedPath));
  } catch {
    // Ignore encoding failures; the raw candidate is still checked.
  }
  return candidates.some((candidate) => existsSync(candidate));
}

function toInternalPath(rawValue) {
  let value = rawValue.trim();
  if (!value) return null;
  if (/^(?:mailto:|tel:|javascript:|data:|blob:)/i.test(value)) return null;
  if (value.startsWith(SITE_URL)) {
    value = value.slice(SITE_URL.length) || '/';
  } else if (/^(?:https?:)?\/\//i.test(value)) {
    return null;
  }
  if (!value.startsWith('/')) return null;
  return value.split('#')[0].split('?')[0] || '/';
}

const files = walk(DIST);
const htmlFiles = files.filter((file) => file.endsWith('.html'));
const htmlText = files
  .filter((file) => /\.(?:html|json|xml)$/.test(file))
  .map((file) => ({ file, text: readFileSync(file, 'utf8') }));

let linkCount = 0;
const seenBroken = new Set();

for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  const page = relative(DIST, file).split(sep).join('/');

  if (/\bsrc=["']\s*["']/.test(html)) {
    errors.push(`${page}: contains an empty src attribute`);
  }

  for (const match of html.matchAll(/\b(?:href|src)\s*=\s*["']([^"']*)["']/g)) {
    const internalPath = toInternalPath(match[1]);
    if (internalPath === null) continue;
    linkCount += 1;
    if (!urlPathExists(internalPath)) {
      const key = `${page} -> ${match[1]}`;
      if (!seenBroken.has(key)) {
        seenBroken.add(key);
        errors.push(`${page}: broken internal link "${match[1]}"`);
      }
    }
  }
}

// Sitemap: every URL must resolve, and canonical routes must be present.
const sitemap = readFileSync(join(DIST, 'sitemap.xml'), 'utf8');
const sitemapPaths = new Set();
for (const match of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const url = match[1].trim();
  if (!url.startsWith(SITE_URL)) {
    errors.push(`sitemap.xml: unexpected URL origin "${url}"`);
    continue;
  }
  const path = url.slice(SITE_URL.length) || '/';
  sitemapPaths.add(path);
  if (!urlPathExists(path)) {
    errors.push(`sitemap.xml: URL does not resolve to a built file "${url}"`);
  }
}
for (const required of REQUIRED_SITEMAP_PATHS) {
  if (!sitemapPaths.has(required)) {
    errors.push(`sitemap.xml: missing required route "${required}"`);
  }
}

// Search indexes: every permalink must resolve and canonical work URLs must be used.
for (const [jsonFile, lang] of [
  ['index.json', 'en'],
  ['zh-cn/index.json', 'zh-cn'],
]) {
  const records = JSON.parse(readFileSync(join(DIST, jsonFile), 'utf8'));
  const permalinks = new Set(records.map((record) => record.permalink));
  for (const link of permalinks) {
    if (!urlPathExists(link)) {
      errors.push(`${jsonFile}: permalink does not resolve "${link}"`);
    }
  }
  const prefix = lang === 'zh-cn' ? '/zh-cn' : '';
  for (const expected of [
    `${prefix}/work/leadx/`,
    `${prefix}/work/nl2sql/`,
    `${prefix}/journey/`,
  ]) {
    if (!permalinks.has(expected)) {
      errors.push(`${jsonFile}: missing expected permalink "${expected}"`);
    }
  }
}

// Drafts must not leak into any built HTML/JSON/XML file.
const contentDir = join('src', 'content');
const draftSlugs = [];
for (const collection of ['articles', 'portfolio']) {
  const dir = join(contentDir, collection);
  if (!existsSync(dir)) continue;
  for (const name of readdirSync(dir).filter((file) => file.endsWith('.md'))) {
    const raw = readFileSync(join(dir, name), 'utf8');
    if (/^draft:\s*true\s*$/m.test(raw)) {
      const slugMatch = raw.match(/^urlSlug:\s*["']?([^"'\n]+)["']?\s*$/m);
      if (slugMatch) draftSlugs.push(slugMatch[1].trim());
    }
  }
}
for (const slug of draftSlugs) {
  for (const { file, text } of htmlText) {
    if (text.includes(slug)) {
      errors.push(`draft "${slug}" leaked into ${relative(DIST, file)}`);
    }
  }
}

if (errors.length > 0) {
  console.error('Built-output check failed:');
  for (const error of errors) console.error(`  - ${error}`);
  process.exit(1);
}

console.log(
  `Built-output check passed: ${htmlFiles.length} HTML pages, ${linkCount} internal links, ${sitemapPaths.size} sitemap URLs, ${draftSlugs.length} drafts not leaked`
);
