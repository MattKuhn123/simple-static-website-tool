import { test, expect } from '@playwright/test';
test.describe('Baseline Smoke Test', () => {
  test('loads the homepage with semantic landmarks and active JS', async ({ page }) => {
    await page.goto('./');
    await expect(page).toHaveTitle(/Static Site Starter/);
    await expect(page.locator('header')).toBeVisible();
    await expect(page.locator('main h1')).toHaveText('Site Title');
    await expect(page.locator('footer')).toBeVisible();
    const jsReady = await page.locator('html').getAttribute('data-js-ready');
    expect(jsReady).toBe('true');
  });
});
