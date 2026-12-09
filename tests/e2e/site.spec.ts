import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import pages from '../../src/content/templates.json';

const samples = ['/', '/games/', '/games/elden-ring/', '/games/elden-ring/stage/1/',
  '/games/elden-ring/boss/', '/games/elden-ring/build/', '/games/elden-ring/endings/',
  '/news/', '/legal/privacy/', '/legal/contact/', '/search/'];

for (const url of samples) {
  test('serves ' + url, async ({ page }) => {
    const response = await page.goto(url);
    expect(response?.status()).toBe(200);
    await expect(page.locator('h1').first()).toBeVisible();
  });
}
test('redirects every legacy mockup URL', async ({ request }) => {
  for (const route of pages) {
    const response = await request.get(route.original, { maxRedirects: 0 });
    expect(response.status(), route.original).toBe(301);
    expect(new URL(response.headers().location, 'https://irpguniverse.com').pathname).toBe(route.route);
  }
});
test('rejects invalid contact, newsletter and Ask input', async ({ request }) => {
  for (const endpoint of ['contact', 'newsletter', 'ask']) {
    const response = await request.post('/api/' + endpoint, { data: {} });
    expect(response.status()).toBe(400);
  }
});
for (const url of samples) {
  test('@a11y ' + url, async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('irpg-consent', '{"analytics":false,"ads":false}'));
    await page.goto(url);
    const result = await new AxeBuilder({ page }).analyze();
    expect(result.violations.filter(item => item.impact === 'serious' || item.impact === 'critical')).toEqual([]);
  });
}
