import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const ROUTES = [
  '/',
  '/about',
  '/consulting',
  '/work',
  '/studio',
  '/education',
  '/contact',
  '/press',
];

for (const route of ROUTES) {
  test.describe(`route ${route}`, () => {
    test('renders with landmarks and a single h1', async ({ page }) => {
      const response = await page.goto(route);
      expect(response?.status()).toBe(200);
      await expect(page.locator('main#main')).toBeVisible();
      // One primary landmark (collapsed behind the menu button on mobile).
      await expect(page.locator('nav[aria-label="Primary"]')).toHaveCount(1);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page).toHaveTitle(/Aaron Daniel Salinas/);
    });

    test('has no WCAG 2.2 AA violations', async ({ page }) => {
      await page.goto(route);
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      expect(results.violations).toEqual([]);
    });
  });
}

test('unknown routes return the 404 page', async ({ page }) => {
  const response = await page.goto('/does-not-exist');
  expect(response?.status()).toBe(404);
  await expect(page.locator('h1')).toContainText('doesn’t exist');
});

test('skip link moves focus to main content', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Skip to content' });
  await expect(skip).toBeFocused();
  await skip.press('Enter');
  await expect(page).toHaveURL(/#main$/);
});

test('footer links to the résumé PDF', async ({ page }) => {
  await page.goto('/');
  const footer = page.getByRole('navigation', { name: 'Footer' });
  await expect(footer.getByRole('link', { name: 'Résumé' })).toHaveAttribute('href', '/resume.pdf');
});

test.describe('primary navigation', () => {
  test('desktop shows the nav inline and hides the menu button', async ({ page, isMobile }) => {
    test.skip(isMobile, 'desktop only');
    await page.goto('/');
    await expect(page.getByRole('button', { name: 'Menu' })).toBeHidden();
    await expect(
      page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Consulting' }),
    ).toBeVisible();
  });

  test('mobile menu opens, closes with Escape and restores focus', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'mobile only');
    await page.goto('/');
    const nav = page.getByRole('navigation', { name: 'Primary' });
    const toggle = page.getByRole('button', { name: 'Menu' });

    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(nav.getByRole('link', { name: /Consulting/ })).toBeHidden();

    await toggle.click();
    await expect(page.locator('[data-menu-toggle]')).toHaveAttribute('aria-expanded', 'true');
    await expect(nav.getByRole('link', { name: /Consulting/ })).toBeVisible();
    await expect(nav.getByRole('link', { name: /Résumé/ })).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(toggle).toBeFocused();
  });

  test('open mobile menu has no accessibility violations', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'mobile only');
    await page.goto('/');
    await page.getByRole('button', { name: 'Menu' }).click();
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(results.violations).toEqual([]);
  });
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('the nav stays visible and the menu button stays hidden', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('[data-menu-toggle]')).toBeHidden();
    await expect(
      page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Consulting' }),
    ).toBeVisible();
  });
});
