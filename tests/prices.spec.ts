// Playwright + Axe tests for the /prices page
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('/prices page accessibility and interactions', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/prices');
  });

  test('should have no serious a11y violations', async ({ page }) => {
    const axe = new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']);
    const results = await axe.analyze();
    const serious = results.violations.filter((v) => ['serious', 'critical'].includes(v.impact || ''));
    expect(serious, JSON.stringify(serious, null, 2)).toEqual([]);
  });

  test('keyboard traversal from header to table works', async ({ page }) => {
    // Tab to skip link
    await page.keyboard.press('Tab');
    const skip = page.locator('.skip-link');
    await expect(skip).toBeVisible();
    await page.keyboard.press('Enter');
    // Now focus should be on main heading of prices page
    await page.keyboard.press('Tab'); // Prices heading
    await page.keyboard.press('Tab'); // search input
    const search = page.locator('input[placeholder="Search by name or symbol"]');
    await expect(search).toBeFocused();
    // Tab through timeframe chips and filters to table
    await page.keyboard.press('Tab'); // timeframe chip 24h
    await page.keyboard.press('Tab'); // timeframe chip 7d
    await page.keyboard.press('Tab'); // timeframe chip 30d
    await page.keyboard.press('Tab'); // All filter
    await page.keyboard.press('Tab'); // Gainers
    await page.keyboard.press('Tab'); // Losers
    // next tab should go into table header
    await page.keyboard.press('Tab');
    await expect(page.locator('table thead th').first()).toBeFocused();
  });

  test('sorting toggles aria-sort', async ({ page }) => {
    // Wait for table to load
    await page.waitForSelector('table');
    const priceHeader = page.getByRole('columnheader', { name: /Price/i });
    await priceHeader.click();
    await expect(priceHeader).toHaveAttribute('aria-sort', /ascending|descending/);
    // Click again to cycle direction
    await priceHeader.click();
    const sortAttr = await priceHeader.getAttribute('aria-sort');
    expect(sortAttr === 'ascending' || sortAttr === 'descending').toBeTruthy();
  });

  test('watchlist toggles update aria-pressed', async ({ page }) => {
    await page.waitForSelector('[data-testid="watchlist-toggle"],button');
    // find first watchlist button inside table
    const firstToggle = page.locator('table tbody tr button[aria-pressed]').first();
    const before = await firstToggle.getAttribute('aria-pressed');
    await firstToggle.press('Space');
    const after = await firstToggle.getAttribute('aria-pressed');
    expect(before).not.toEqual(after);
  });
});