import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('NL and EN impression routes render their own event-category cards', async ({ page }) => {
  for (const [route, heading, disclosure] of [
    ['/nl/impressies', 'Een indruk van feesten met Mister DJ', 'AI-gegenereerde sfeerbeelden'],
    ['/en/impressies', 'A glimpse of events with Mister DJ', 'AI-generated illustrations'],
  ]) {
    const response = await page.goto(route, { waitUntil: 'networkidle' });
    expect(response?.status()).toBe(200);
    await expect(page.getByRole('heading', { level: 1, name: heading })).toBeVisible();
    await expect(page.getByText(disclosure)).toBeVisible();
    await expect(page.locator('.sv-case-card')).toHaveCount(3);

    const brokenImages = await page.locator('.sv-case-card img').evaluateAll((images) =>
      images.filter((image) => !(image instanceof HTMLImageElement) || image.naturalWidth === 0).length
    );
    expect(brokenImages).toBe(0);
  }
});

test('impressions navigation and cards work at mobile, tablet and desktop widths', async ({ page }) => {
  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const response = await page.goto('/nl/impressies', { waitUntil: 'networkidle' });
    expect(response?.status()).toBe(200);
    expect(await page.locator('body').evaluate((body) => body.scrollWidth <= window.innerWidth)).toBe(true);
    await expect(page.getByRole('link', { name: 'Muziek voor jullie bruiloft' })).toHaveAttribute(
      'href',
      '/nl/diensten/bruiloft-dj'
    );
    const axe = await new AxeBuilder({ page }).analyze();
    expect(axe.violations.filter((violation) => ['critical', 'serious'].includes(violation.impact ?? ''))).toEqual([]);
  }
});
