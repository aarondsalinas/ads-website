import { expect, test } from '@playwright/test';

test.describe('press carousel', () => {
  test('lists each publication once, links out in a new tab, and inerts the loop copy', async ({
    page,
  }) => {
    await page.goto('/');
    const section = page.locator('section[aria-labelledby="featured-in-heading"]');
    await expect(section.getByRole('heading', { name: 'As featured in' })).toBeVisible();

    const copies = section.locator('.marquee-copy');
    await expect(copies).toHaveCount(2);
    await expect(copies.nth(1)).toHaveAttribute('aria-hidden', 'true');
    await expect(copies.nth(1)).toHaveAttribute('inert', '');

    const links = copies.nth(0).locator('a');
    const labels = await links.evaluateAll((as) => as.map((a) => a.getAttribute('aria-label')));
    const outlets = labels.map((l) => l?.split(':')[0]);
    expect(new Set(outlets).size).toBe(outlets.length);
    for (const link of await links.all()) {
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAttribute('rel', /noopener/);
    }
    await expect(section.getByRole('link', { name: /View all press/ })).toHaveAttribute(
      'href',
      '/press',
    );
  });

  test('pauses on keyboard focus', async ({ page }) => {
    await page.goto('/');
    const track = page.locator('.marquee-track');
    await page.locator('.marquee-copy').first().locator('a').first().focus();
    await expect(track).toHaveCSS('animation-play-state', 'paused');
  });

  test('is static with reduced motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await expect(page.locator('.marquee-track')).toHaveCSS('animation-name', 'none');
    await expect(page.locator('.marquee-copy').nth(1)).toBeHidden();
  });
});

test.describe('press page', () => {
  test('never renders unverified records', async ({ page }) => {
    await page.goto('/press');
    // Express-News records are inaccessible to verification (press.yaml).
    await expect(page.locator('a[href*="expressnews.com"]')).toHaveCount(0);
  });

  test('filters by type and year, and sorts oldest first', async ({ page }) => {
    await page.goto('/press');
    const rows = page.locator('[data-press-list] > li');
    const total = await rows.count();
    const status = page.locator('[data-press-count]');
    await expect(status).toHaveText(`Showing all ${total} items`);

    await page.getByLabel('Coverage type').selectOption('project');
    const visible = page.locator('[data-press-list] > li:not([hidden])');
    const projectCount = await visible.count();
    expect(projectCount).toBeGreaterThan(0);
    expect(projectCount).toBeLessThan(total);
    for (const row of await visible.all())
      await expect(row).toHaveAttribute('data-type', 'project');
    await expect(status).toHaveText(`Showing ${projectCount} of ${total} items`);

    await page.getByRole('button', { name: 'Clear filters' }).click();
    await expect(status).toHaveText(`Showing all ${total} items`);

    await page.getByLabel('Sort').selectOption('oldest');
    const years = await rows.evaluateAll((lis) =>
      lis
        .map((li) => li.getAttribute('data-year'))
        .filter(Boolean)
        .map(Number),
    );
    expect(years).toEqual([...years].sort((a, b) => a - b));

    const firstYear = String(years[0]);
    await page.getByLabel('Year').selectOption(firstYear);
    for (const row of await visible.all())
      await expect(row).toHaveAttribute('data-year', firstYear);
  });

  test('shows the full archive without JavaScript', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto('/press');
    await expect(page.locator('[data-press-filters]')).toBeHidden();
    await expect(page.locator('[data-press-list] > li:not([hidden])')).not.toHaveCount(0);
    await context.close();
  });
});
