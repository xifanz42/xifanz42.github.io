import { test, expect, type Page } from '@playwright/test';

const KEY_ROUTES = [
  '/',
  '/zh-cn/',
  '/portfolio/',
  '/zh-cn/portfolio/',
  '/articles/',
  '/zh-cn/articles/',
  '/articles/nl2sql-agent-eval-measurement-validity/',
  '/zh-cn/articles/nl2sql-agent-eval-measurement-validity/',
  '/work/leadx/',
  '/zh-cn/work/leadx/',
  '/work/nl2sql/',
  '/zh-cn/work/nl2sql/',
  '/journey/',
  '/zh-cn/journey/',
  '/about/',
  '/zh-cn/about/',
  '/search/',
  '/zh-cn/search/',
];

const MOBILE_ROUTES = [
  '/',
  '/zh-cn/',
  '/journey/',
  '/work/leadx/',
  '/zh-cn/work/nl2sql/',
  '/articles/nl2sql-agent-eval-measurement-validity/',
  '/portfolio/',
  '/about/',
];

/** Keep E2E hermetic: only allow requests to the local preview server. */
async function blockExternalRequests(page: Page) {
  await page.route('**/*', (route) => {
    const url = new URL(route.request().url());
    if (url.hostname === '127.0.0.1' || url.hostname === 'localhost') {
      return route.continue();
    }
    return route.abort();
  });
}

for (const route of KEY_ROUTES) {
  test(`route ${route} renders without page errors`, async ({ page }) => {
    await blockExternalRequests(page);
    const pageErrors: Error[] = [];
    page.on('pageerror', (error) => pageErrors.push(error));

    const response = await page.goto(route, { waitUntil: 'domcontentloaded' });

    expect(response?.status()).toBe(200);
    await expect(page.locator('main')).toBeVisible();
    await expect(page.locator('h1').first()).toBeVisible();
    expect(pageErrors).toEqual([]);
  });
}

test('theme toggle switches, persists across reload, and resets to dark', async ({ page }) => {
  await blockExternalRequests(page);
  await page.goto('/');

  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

  const toggle = page.locator('.topbar [data-theme-toggle]');
  await toggle.click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');

  await page.reload({ waitUntil: 'domcontentloaded' });
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');

  await page.locator('.topbar [data-theme-toggle]').click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('language switch navigates to Chinese site and persists preference', async ({ page }) => {
  await blockExternalRequests(page);
  await page.goto('/');

  await page.locator('.topbar [data-set-lang="zh-cn"]').click();

  await expect(page).toHaveURL(/\/zh-cn\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN');
  const stored = await page.evaluate(() => localStorage.getItem('xifan_preferred_language'));
  expect(stored).toBe('zh-cn');
});

test('journey Why? pill reveals explanation on hover', async ({ page }) => {
  await blockExternalRequests(page);
  await page.goto('/journey/');

  const button = page.locator('[data-why-btn]').first();
  await button.scrollIntoViewIfNeeded();
  await button.hover();

  const move = button.locator('xpath=..');
  await expect(move).toHaveClass(/is-open/);
  await expect(button).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('.jr__bubble').first()).toBeVisible();
});

test('search filters content and links to canonical work pages', async ({ page }) => {
  await blockExternalRequests(page);
  await page.goto('/search/');

  const input = page.locator('.search-input');
  await input.fill('LeadX');

  const firstResult = page.locator('.search-result').first();
  await expect(firstResult).toBeVisible();
  await expect(firstResult).toHaveAttribute('href', '/work/leadx/');
});

test('evaluation chart series toggle dims the other series', async ({ page }) => {
  await blockExternalRequests(page);
  await page.goto('/');

  const toggle = page.locator('.series-toggle').first();
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.bar-group.is-dim')).toHaveCount(6);

  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('.bar-group.is-dim')).toHaveCount(0);
});

for (const route of ['/work/leadx/', '/work/nl2sql/']) {
  test(`${route} reveals the inline paper and enhances figures`, async ({ page }) => {
    await blockExternalRequests(page);
    await page.goto(route);

    const grid = page.locator('.paper-grid');
    await expect(grid).toBeHidden();
    await page.locator('[data-open-writeup]').first().click();
    await expect(grid).toBeVisible();

    const figure = page.locator('.paper-prose .fig-zoom').first();
    await expect(figure).toBeAttached();
    await figure.click();
    await expect(page.locator('dialog.zoom')).toHaveAttribute('open', '');
    await page.locator('dialog.zoom .close').click();
    await expect(page.locator('dialog.zoom')).not.toHaveAttribute('open', '');
  });
}

test.describe('mobile viewport', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  for (const route of MOBILE_ROUTES) {
    test(`${route} has no horizontal overflow`, async ({ page }) => {
      await blockExternalRequests(page);
      await page.goto(route, { waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(150);

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth
      );
      expect(overflow).toBeLessThanOrEqual(1);
    });
  }
});
