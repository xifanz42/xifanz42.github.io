# xifanz42.github.io

Personal bilingual site for Xifan Zou, built with [Astro](https://astro.build) and deployed to GitHub Pages.

- English: https://xifanz42.github.io/
- Simplified Chinese: https://xifanz42.github.io/zh-cn/

The previous Hugo site is preserved on the `archive/hugo` branch.

## Commands

Run from the repository root:

| Command | Action |
| :-- | :-- |
| `npm install` | Install dependencies |
| `npm run dev` | Start local dev server at `localhost:4321` |
| `npm run build` | Build the static site to `./dist/` |
| `npm run preview` | Preview the production build locally |

## Project Structure

```text
/
├── .github/workflows/astro.yml   # Build + deploy to gh-pages on push to main
├── public/                       # Static assets (images, video, vendor libs, reports)
├── src/
│   ├── components/               # Page bodies and shared UI
│   ├── content/
│   │   ├── articles/             # <slug>.en.md / <slug>.zh-cn.md
│   │   ├── pages/                # About, index, and misc page copy
│   │   └── portfolio/            # Case-study markdown (full write-ups)
│   ├── data/journey.ts           # Journey page stops and "Why?" explanations
│   ├── layouts/SiteLayout.astro  # Head, theme, analytics, global scripts
│   ├── lib/                      # Site config, feeds, URL helpers
│   ├── pages/                    # Routes (English at /, Chinese under /zh-cn/)
│   └── styles/                   # design.css (global), leadx.css (case studies)
├── astro.config.mjs
└── package.json
```

## Content Workflow

- **Articles / portfolio**: add paired Markdown files in `src/content/<collection>/` named
  `<urlSlug>.en.md` and `<urlSlug>.zh-cn.md`. Both files must share `urlSlug` and set `lang`.
  Frontmatter is validated by the Zod schema in `src/content.config.ts`.
- **Pages**: page copy lives in `src/content/pages/` (`key` identifies the page).
- **Journey**: edit `src/data/journey.ts`.
- **Content paths**: routes are generated from frontmatter; do not edit generated output in `dist/`.

## Deployment

Pushes to `main` run `.github/workflows/astro.yml`: `npm ci` → `npm run build` → publish `dist/`
to the `gh-pages` branch, which GitHub Pages serves at `https://xifanz42.github.io`.
