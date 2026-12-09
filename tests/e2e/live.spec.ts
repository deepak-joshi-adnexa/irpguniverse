import { expect, test } from '@playwright/test';
for (const url of ['/', '/games/elden-ring/', '/news/', '/legal/privacy/', '/legal/contact/']) {
  test('@smoke ' + url, async ({ page }) => {
    const response = await page.goto(url);
    expect(response?.status()).toBe(200);
    await expect(page.locator('h1').first()).toBeVisible();
  });
}
