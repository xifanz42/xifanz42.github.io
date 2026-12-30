import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const COLLECTIONS = ['articles', 'portfolio'];
const LANGS = ['en', 'zh-cn'];
const errors = [];

function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return null;

  const data = {};
  for (const line of match[1].split(/\r?\n/)) {
    const field = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (!field) continue;
    const [, key, rawValue] = field;
    const value = rawValue.trim();
    if (value === 'true') data[key] = true;
    else if (value === 'false') data[key] = false;
    else if (value.startsWith('"') && value.endsWith('"')) data[key] = JSON.parse(value);
    else if (value.startsWith("'") && value.endsWith("'")) {
      data[key] = value.slice(1, -1).replace(/''/g, "'");
    } else data[key] = value;
  }
  return data;
}

function loadCollection(collection) {
  const dir = join('src', 'content', collection);
  if (!existsSync(dir)) {
    errors.push(`missing content directory: ${dir}`);
    return [];
  }

  const entries = [];
  for (const file of readdirSync(dir)
    .filter((name) => name.endsWith('.md'))
    .sort()) {
    const path = join(dir, file);
    const data = parseFrontmatter(readFileSync(path, 'utf8'));
    if (!data) {
      errors.push(`${path}: missing frontmatter block`);
      continue;
    }
    if (!data.urlSlug || typeof data.urlSlug !== 'string') {
      errors.push(`${path}: missing urlSlug`);
      continue;
    }
    if (!LANGS.includes(data.lang)) {
      errors.push(`${path}: invalid lang "${data.lang}"`);
      continue;
    }
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(data.urlSlug)) {
      errors.push(`${path}: urlSlug "${data.urlSlug}" must be lowercase kebab-case`);
    }
    const expectedName = `${data.urlSlug}.${data.lang}.md`;
    if (file !== expectedName) {
      errors.push(`${path}: filename should be "${expectedName}" to match urlSlug + lang`);
    }
    entries.push({ file, path, data, collection });
  }
  return entries;
}

const entriesByCollection = Object.fromEntries(
  COLLECTIONS.map((collection) => [collection, loadCollection(collection)])
);

let pairs = 0;
let drafts = 0;

for (const collection of COLLECTIONS) {
  const entries = entriesByCollection[collection];
  const byLang = Object.fromEntries(LANGS.map((lang) => [lang, new Map()]));

  for (const entry of entries) {
    const langMap = byLang[entry.data.lang];
    if (langMap.has(entry.data.urlSlug)) {
      errors.push(
        `${entry.path}: duplicate urlSlug "${entry.data.urlSlug}" for ${entry.data.lang} (also ${langMap.get(entry.data.urlSlug).path})`
      );
    } else {
      langMap.set(entry.data.urlSlug, entry);
    }
  }

  const allSlugs = new Set(entries.map((entry) => entry.data.urlSlug));
  for (const slug of allSlugs) {
    const present = LANGS.map((lang) => byLang[lang].get(slug)).filter(Boolean);
    for (const entry of present) {
      if (entry.data.draft === true) {
        drafts += 1;
        continue;
      }
      const otherLang = LANGS.find((lang) => lang !== entry.data.lang);
      const paired = byLang[otherLang].get(slug);
      if (!paired) {
        errors.push(
          `${entry.path}: published ${entry.data.lang} entry "${slug}" has no ${otherLang} pair`
        );
      } else if (paired.data.draft === true) {
        errors.push(
          `${entry.path}: published ${entry.data.lang} entry "${slug}" pairs with draft ${otherLang} entry ${paired.path}`
        );
      }
    }

    if (present.length === LANGS.length) {
      pairs += 1;
      const keys = present.map((entry) => entry.data.translationKey).filter(Boolean);
      if (keys.length === 2 && keys[0] !== keys[1]) {
        errors.push(
          `translationKey mismatch for "${collection}/${slug}": ${present
            .map((entry) => `${entry.data.lang}=${entry.data.translationKey}`)
            .join(', ')}`
        );
      }
    }
  }
}

// Work registry routes must point at published portfolio entries in both languages.
const workSource = readFileSync(join('src', 'data', 'work.ts'), 'utf8');
const workSlugs = [...workSource.matchAll(/contentSlug:\s*'([^']+)'/g)].map((match) => match[1]);
const portfolioEntries = entriesByCollection.portfolio;
for (const slug of workSlugs) {
  for (const lang of LANGS) {
    const entry = portfolioEntries.find(
      (candidate) => candidate.data.urlSlug === slug && candidate.data.lang === lang
    );
    if (!entry) {
      errors.push(`src/data/work.ts: contentSlug "${slug}" has no ${lang} portfolio entry`);
    } else if (entry.data.draft === true) {
      errors.push(`src/data/work.ts: contentSlug "${slug}" ${lang} entry is a draft`);
    }
  }
}

if (errors.length > 0) {
  console.error('Content validation failed:');
  for (const error of errors) console.error(`  - ${error}`);
  process.exit(1);
}

const total = COLLECTIONS.reduce((sum, key) => sum + entriesByCollection[key].length, 0);
console.log(
  `Content validation passed: ${total} entries, ${pairs} bilingual pairs, ${drafts} drafts`
);
