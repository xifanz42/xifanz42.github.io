# Astro Migration Handover Summary

> **Update (2026-12-29):** The Astro site has moved from `web/` to the repository root, and the Hugo site is archived on branch `archive/hugo`. See `README.md` for the current structure and commands.

**Date:** 2026-12-25  
**Branch:** `codex/astro-page-migration` (based on `e7dc652`)  
**Scope:** Local Hugo → Astro transplant inside `web/` (visual parity with `https://xifanzou.pomelo.app/xifan/?s=hdr` + full content/taxonomy/search/feed migration). Deployment & CI remain untouched pending user review.

---

## 1. What Was Completed

### Cleanup & Repo Hygiene
- Removed nested `web/.git/` so the root repository owns all commits for `web/`.
- Removed stale compiled Hugo/Blowfish HTML & assets from `web/public/` (`articles/`, `portfolio/`, `others/`, `tags/`, `categories/`, `authors/`, `authorship/`, `topic/`, `series/`, `zh-cn/`, `css/`, `js/`, `lib/tw-elements`, `lib/typeit`, `lib/zoom`, `404.html`, `index.json`, `index.xml`, `sitemap.xml`).
- Excluded all stale test/probe pages (`zz-test`, `zz-acc-probe`, `zz-math-probe`, `zz-raw-probe`).
- Excluded draft article `rag-retrieval-algorithms-data-management` from published output (preserved in `web/src/content/articles/rag-retrieval-algorithms-data-management.zh-cn.md` with `draft: true`).
- Replaced `web/public/robots.txt` (previously `Disallow: /` with `http://localhost:1413/sitemap.xml`) with production `Allow: /` + `https://xifanz42.github.io/sitemap.xml`.
- Vendored KaTeX CSS, fonts, and JS locally at `web/public/vendor/katex/` (zero CDN dependency for math rendering).
- Copied page-bundle covers & gallery images from `content/` into `web/public/media/`.
- Preserved `.github/workflows/hugo.yml` and all root Hugo files untouched.

### Architecture (`web/`)
- **Framework:** Astro `7.5.x` + `@astrojs/react` + React `19.x`, static output (`trailingSlash: 'always'`, `build.format: 'directory'`).
- **Config:** `web/astro.config.mjs`, `web/src/content.config.ts` (collections: `portfolio`, `articles`, `pages`; uses `urlSlug` to avoid Astro glob-loader duplicate-slug warnings across bilingual pairs).
- **Shared utilities:** `web/src/lib/site.ts`, `web/src/lib/feeds.ts`.
- **Layout & global assets:** `web/src/layouts/SiteLayout.astro`
  - GA4 (`G-YQ9KK9WLNC`) & Microsoft Clarity (`yk3e1tw4zc`) — injected only in production builds (`import.meta.env.PROD`).
  - Google Search Console verification meta (`vv6XQcPp1r31BKdT4Gt2_LHDXm-eSv6JnqmJNn7ozUA`).
  - Canonical, `hreflang` (`en`, `zh-CN`, `x-default`), Open Graph, Twitter cards, RSS link, favicons, and manifest.
  - Browser language auto-redirect on homepage + manual `EN / 中文` switcher persisted in `localStorage` (`xifan_preferred_language`). Supports `?noredirect` query param to bypass redirect.
  - Local KaTeX renderer reading verbatim `data-math` attributes (no delimiter unescaping by Markdown).
  - Carousel controls & image lightbox (without empty `src=""`).
- **Design system:** `web/src/styles/design.css`
  - Three-part frosted-glass topbar (wordmark / pill nav / search + language toggle + CTA).
  - Squircle corners (`@supports (corner-shape: squircle)` with fallback radii).
  - Fixed painted artwork stack (`.bgs` at `z-index: 0`, `.haze-canvas` at `z-index: 1`, `main` at `z-index: 2`, `body { background: transparent }`).
  - Dark frosted glass for hero/work/writing/inner pages (`--glass: rgba(16, 38, 46, 0.32)`, inner `.stage` / `.chart-panel`: `rgba(255, 255, 255, 0.08)` matching reference without dark double-stacking); light frosted glass for about/contact/footer (`--glass-light: rgba(250, 252, 250, 0.54)`).
  - Enlarged section chips (`.chip`: `13.5px`, `padding: 9px 17px`) and card kickers (`.kicker`: `13.2px`).
  - Centered serif hero display title (`Xifan Zou`, `clamp(68px, 12.2vw, 176px)`) floating cleanly over the open sky above the headline on desktop and mobile.
  - Typography: `Crimson Pro`, `Inter`, `Geist Mono`, `Noto Sans SC` via Google Fonts.
- **Interactive components:**
  - `web/src/components/FogCanvas.jsx` — drifting mist veil + pointer-clearing haze canvas (`prefers-reduced-motion` aware).
  - `web/src/components/ProjectShowcase.jsx` — NL2SQL Agent (4-turn clarification chat + SQL block) & LeadX (animated SVG entity graph + 4 counters) + bilingual `<dialog class="sheet">` modal with `Next →` navigation.
  - `web/src/components/EvaluationChart.jsx` — 2-column chart card with clickable series isolation (`direct`, `direct+rag`, `harness`).
  - `web/src/components/SearchBox.jsx` — client-side bilingual search over `index.json` / `zh-cn/index.json`.

### Content & Routes (`60` built pages)
All routes generated natively in Astro for both English (`/`) and Simplified Chinese (`/zh-cn/`):
- Homepages: `/`, `/zh-cn/`
- Portfolio: `/portfolio/`, `/portfolio/leadx-case-study/`, `/portfolio/nl2sql-dify-case-study/` (+ `/zh-cn/...`)
- Articles: `/articles/`, `/articles/nl2sql-agent-eval-measurement-validity/` (+ `/zh-cn/...`)
- Standalone pages: `/about/`, `/others/`, `/search/` (+ `/zh-cn/...`)
- Taxonomies: `/tags/`, `/categories/`, `/authorship/`, `/topic/`, `/series/`, `/authors/` and all term pages (+ `/zh-cn/...`)
- Feeds & SEO: `/index.json`, `/zh-cn/index.json`, `/index.xml`, `/zh-cn/index.xml`, `/articles/index.xml`, `/portfolio/index.xml` (+ `/zh-cn/...`), `/sitemap.xml`, `/404.html`
- Hugo shortcodes (`keywordList`, `lead`, `badge`, `carousel`, `feature-grid`, `stats`, `figure`, `github`, `accordion`, `alert`, `katex`) fully converted — **0 remaining shortcodes**.

---

## 2. Verification Results

### Static Build & Audit
- Build command: `ASTRO_TELEMETRY_DISABLED=1 npm --prefix web run build` → **60 pages built cleanly (~1.1s), 0 errors, 0 warnings**.
- Broken internal links / assets: **0**.
- Draft / `zz-*` stale leaks in HTML, JSON, RSS, or sitemap: **0**.
- Leftover Hugo shortcodes: **0**.
- Empty `src=""` attributes in built HTML: **0**.
- KaTeX `data-math` attributes: **24 EN / 24 ZH** (`20` inline + `4` display each).

### Browser Visual & Interactive QA (`http://127.0.0.1:4322`)
- **Homepage EN & ZH:** Painted artwork visible behind glass cards on hero, `#work`, `#writing`, and `#about`. Scroll-spy smoothly switches crisp white active pill (`Work` → `Writing` → `About`). Project cards, modals (`Next: LeadX →`), chart series isolation (`direct+rag`), and language switch all verified.
- **Article Detail (`/articles/nl2sql-agent-eval-measurement-validity/`):** `24` `.katex` nodes, `4` `.katex-display` nodes, `0` raw LaTeX tokens, §3.2.1 EX table header and equations render cleanly, TL;DR accordion, repo card, and all 7 PNG figures render.
- **Portfolio Detail (`/portfolio/leadx-case-study/`):** Video poster, carousel controls, 5-card feature grid, architecture diagram, stats, and TOC render. (All 4 content `<img>` tags have valid `src`; `loading="lazy"` defers off-screen loads until viewed.)
- **Search (`/search/`):** Filtering for `LeadX` returned `2 results of 5` (`/portfolio/leadx-case-study/` and `/about/`).
- **Mobile (`390×844`):** Zero horizontal overflow; topbar cleanly collapses wordmark and `Say hi`.

---

## 3. Known Minor Notes
1. **iCloud/macOS empty `" 2"` folders in `web/dist/`:** Because this repo lives under `~/Documents/`, macOS/iCloud occasionally drops empty duplicate dirs (e.g., `zh-cn/articles 2`, `zh-cn/tags 2`, `zh-cn/topic 2`). Safe to ignore or run `rm -rf web/dist` before a fresh build (`dist/` should remain gitignored).
2. **Font substitution:** Reference site uses `Berlin Grotesk` for sans-serif; current Astro build uses `Inter` + `Noto Sans SC` alongside `Crimson Pro` and `Geist Mono`. If a licensed `Berlin Grotesk` webfont file is supplied later, drop it into `web/public/fonts/` and update `--sans` in `web/src/styles/design.css`.
3. **Uncommitted changes:** Root `.gitignore` has `.vscode/` uncommented (pre-existing from before this session) and `web/` is currently untracked.

---

## 4. Local Commands & Next Steps

### Preview Locally
```bash
# Running preview server (from earlier session):
# http://127.0.0.1:4322/?noredirect
# http://127.0.0.1:4322/zh-cn/?noredirect

# Restart or rebuild from repo root:
ASTRO_TELEMETRY_DISABLED=1 npm --prefix web run build
ASTRO_TELEMETRY_DISABLED=1 npm --prefix web run preview -- --host 127.0.0.1 --port 4322
```

### Recommended Next Steps (After User Visual Review)
1. **Visual polish pass (if requested):** Adjust spacing, glass opacity, mobile nav density, font pairing, or inner-page styling based on user review feedback.
2. **Commit Astro migration on branch:** Review `.gitignore` diff and commit `web/` (verifying `web/dist/` and `web/node_modules/` are ignored by `web/.gitignore`).
3. **Switch GitHub Pages deployment (when approved):**
   - Replace or add `.github/workflows/astro.yml` running `npm ci` + `npm run build` in `web/` and deploying `web/dist` to `gh-pages`.
   - Disable/remove `.github/workflows/hugo.yml` once Astro production deploy is verified.
   - Optionally move Astro from `web/` to repo root later if retiring Hugo completely.
4. **Future content workflow:** Author new posts directly in `web/src/content/articles/` and `web/src/content/portfolio/` (using `urlSlug` and standard Markdown/HTML, no Hugo shortcodes). Flip `draft: false` on `rag-retrieval-algorithms-data-management.zh-cn.md` when ready to publish.
