# xifanz42.github.io

Personal bilingual site for Xifan Zou, built with [Astro](https://astro.build) and deployed to GitHub Pages.

- English: https://xifanz42.github.io/
- Simplified Chinese: https://xifanz42.github.io/zh-cn/

The previous Hugo site is preserved on the `archive/hugo` branch.

## Commands

Run from the repository root:

| Command                | Action                                                    |
| :--------------------- | :-------------------------------------------------------- |
| `npm install`          | Install dependencies                                      |
| `npm run dev`          | Start local dev server at `localhost:4321`                |
| `npm run build`        | Validate content, build `dist/`, then check links/sitemap |
| `npm run preview`      | Preview the production build locally                      |
| `npm run check`        | Content validation + Astro / TypeScript diagnostics       |
| `npm run lint`         | ESLint (JS/TS/Astro/React)                                |
| `npm run format`       | Format with Prettier                                      |
| `npm run format:check` | Verify formatting without writing                         |
| `npm run test:unit`    | Vitest unit tests for site helpers                        |
| `npm run test:e2e`     | Build and run Playwright smoke tests                      |
| `npm test`             | Run unit tests then Playwright smoke tests                |

## Project Structure

```text
/
├── .github/workflows/astro.yml   # CI checks + deploy to GitHub Pages (OIDC)
├── public/                       # Static assets (images, video, vendor libs, reports)
├── scripts/
│   ├── validate-content.mjs      # Bilingual pairing + work registry checks
│   └── check-dist.mjs            # Built-output internal link, sitemap, draft audits
├── src/
│   ├── components/               # Page bodies and shared UI
│   ├── content/
│   │   ├── articles/             # <slug>.en.md / <slug>.zh-cn.md
│   │   ├── pages/                # About, index, and misc page copy
│   │   └── portfolio/            # Case-study markdown (full write-ups)
│   ├── data/
│   │   ├── copy/                 # Bilingual interactive case-study copy
│   │   ├── journey.ts            # Journey page stops and "Why?" explanations
│   │   └── work.ts               # Work route registry (/work/<route>/)
│   ├── layouts/SiteLayout.astro  # Head, theme, analytics, global scripts
│   ├── lib/                      # Site config, feeds, URL helpers
│   ├── pages/                    # Routes (English at /, Chinese under /zh-cn/)
│   └── styles/                   # design.css + design/*, case-study.css + case-study/*
├── tests/
│   ├── e2e/                      # Playwright smoke tests
│   └── unit/                     # Vitest unit tests
├── astro.config.mjs
└── package.json
```

## Content Workflow

- **Articles / portfolio**: add paired Markdown files in `src/content/<collection>/` named
  `<urlSlug>.en.md` and `<urlSlug>.zh-cn.md`. Both files must share `urlSlug` and set `lang`.
  Frontmatter is validated by the Zod schema in `src/content.config.ts`, and published entries
  must have a published counterpart in the other language (`scripts/validate-content.mjs`).
- **Case studies**: work pages are data-driven from `src/data/work.ts`; add an entry there to
  expose a portfolio slug under `/work/<route>/`. Interactive bilingual prose lives in
  `src/data/copy/`.
- **Pages**: page copy lives in `src/content/pages/` (`key` identifies the page).
- **Journey**: edit `src/data/journey.ts`.
- **Content paths**: routes are generated from frontmatter; do not edit generated output in `dist/`.

## Deployment

GitHub Pages must be configured once: Settings → Pages → Build and deployment → **Source:
GitHub Actions**.

Pushes and pull requests run `.github/workflows/astro.yml`: `npm ci` → `npm run check` →
`npm run lint` → `npm run format:check` → `npm run test:unit` → `npm run test:e2e` (which builds
`dist/` and runs the content/dist audits). Only pushes to `main` upload the Pages artifact and
deploy it through `actions/deploy-pages` using OIDC (`pages: write`, `id-token: write`) — no branch
write token is needed.
