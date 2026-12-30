# Project Handover — xifanz42.github.io

Last updated: 2026-12-30

## Current State

- **Main branch** is the Astro site at the repository root and deploys to GitHub Pages.
- **Hugo archive:** branch `archive/hugo` keeps the complete previous Hugo site (`c1a7bd3`).
- **Stack:** Astro 7.5 static output, React only for the interactive `ProjectShowcase` island.
- **Routes:** English at `/`, Simplified Chinese under `/zh-cn/` (home, portfolio, articles,
  work case studies, journey, about, others, search, taxonomy, RSS, sitemap, search index).

## Structure

- `src/content/{articles,portfolio,pages}/*.md` — bilingual Markdown with Zod schema validation.
- `src/data/work.ts` — work route registry (`/work/<route>/` ↔ portfolio `urlSlug` + component kind).
- `src/data/copy/` — interactive bilingual case-study prose (LeadX, NL2SQL case study, article).
- `src/data/journey.ts` — Journey stops and "Why?" explanations.
- `src/components/PaperReader.astro` — shared inline full write-up reader (TOC, readbar, figure zoom).
- `src/components/{FogCanvas,EvaluationChart,SearchBox}.astro` — vanilla Astro + script islands.
- `src/styles/design.css` → `design/{base,home,inner,story,responsive,sections,theme}.css`.
- `src/styles/case-study.css` → `case-study/{leadx,paper,nl2sql}.css`.

## Commands and Quality Gates

| Command | Purpose |
| :-- | :-- |
| `npm run dev` | Local dev server |
| `npm run build` | Validate content → build → audit `dist/` |
| `npm run check` | Content validation + `astro check` |
| `npm run lint` | ESLint (Astro/TS/React) |
| `npm run format:check` | Prettier check |
| `npm run test:unit` | Vitest unit tests for `src/lib/site.ts` helpers |
| `npm run test:e2e` | Build + Playwright smoke tests (30+ checks) |
| `npm test` | Unit + E2E |

- `scripts/validate-content.mjs` (prebuild/check): filename ↔ `urlSlug`/`lang`, duplicate slugs,
  published bilingual pairing, `translationKey` consistency, work registry targets.
- `scripts/check-dist.mjs` (postbuild): internal links, empty `src`, sitemap required routes,
  search permalinks, draft leakage.
- CI: `.github/workflows/astro.yml` runs check/lint/format/unit/e2e on PRs and `main`; only
  `main` deploys the Pages artifact via OIDC (`pages: write`, `id-token: write`). Actions pinned
  to commit SHAs.

## Deployment and Security Settings

- GitHub Pages source must be **GitHub Actions** (Settings → Pages).
- Recommended repo settings: protect `main` against force pushes/deletions; enable Dependabot
  alerts/security updates and Secret scanning + Push protection; restrict the `github-pages`
  environment to `main`.

## Performance Notes (P2 done)

- `public/` reduced from ~46MB to ~8.4MB; `dist/` ~12MB.
- Demo videos compressed (LeadX 22MB → 3.0MB, NL2SQL 9.2MB → 2.0MB, H.264 CRF 25, faststart).
- Background art uses WebP + smaller JPG OG fallbacks; gallery/diagrams/report figures converted
  to WebP; duplicate project covers consolidated.
- CSS split into ordered modules; built CSS bundle is byte-identical to the previous single file.
- Vanilla islands replaced React for fog canvas, evaluation chart, search box; only
  `ProjectShowcase` remains hydrated with React.
- Fonts stylesheet hoisted from CSS `@import` to a `<head>` link (still Google Fonts).

## Known Follow-ups

1. **Dependency advisories:** `astro@7.5.x → svgo@4.1.0 → css-select/css-what/domutils` has 9
   advisories (2 high / 7 moderate) in the build-time toolchain. No upstream non-breaking fix yet
   (latest svgo still pins vulnerable ranges); wait for svgo/astro updates or evaluate `overrides`
   with full build/E2E verification. Do not run `npm audit fix --force` (downgrades Astro to v5).
2. **Fonts:** consider self-hosting/subsetting Latin + CJK fonts to remove Google Fonts requests.
3. **Legacy URLs:** `/portfolio/<slug>/` still renders the case study; consider redirecting to
   `/work/<route>/` to avoid duplicate indexable pages.
4. Optional: Dependabot config (`.github/dependabot.yml`), visual regression, accessibility checks.
