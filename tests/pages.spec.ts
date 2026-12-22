import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// Every page, at 360 and 1280 px, in light and dark: no serious or critical axe violation (WCAG 2.2 AA),
// no horizontal scroll, no error in the console (which includes anything the CSP refuses).
<<<<<<< HEAD
const pages = ['/', '/run/', '/run/install/', '/agents/', '/ecosystem/', '/features/', '/learn/', '/learn/a-morning-in-five/', '/learn/find-what-you-read/', '/learn/follow-one-street/', '/docs/', '/docs/agents-without-a-key/', '/docs/claude/', '/docs/guide/', '/docs/guide/routes/', '/docs/api/', '/docs/api/your-five/', '/docs/api/mail/', '/docs/api/schemas/', '/blog/', '/blog/an-early-look/', '/blog/read-is-in-beta/', '/blog/opentodo-stays-a-task-manager/', '/support/', '/404.html'];
=======
const pages = ['/', '/run/', '/run/install/', '/agents/', '/ecosystem/', '/features/', '/learn/', '/learn/a-morning-in-five/', '/learn/a-decision-that-takes-months/', '/learn/find-what-you-read/', '/learn/follow-one-street/', '/docs/', '/docs/agents-without-a-key/', '/docs/claude/', '/docs/guide/', '/docs/guide/routes/', '/docs/api/', '/docs/api/your-five/', '/docs/api/mail/', '/docs/api/schemas/', '/blog/', '/blog/an-early-look/', '/blog/read-is-in-beta/', '/support/', '/404.html'];
>>>>>>> origin/main
for (const scheme of ['light', 'dark'] as const) {
  for (const width of [360, 1280]) {
    test.describe(`${scheme} ${width}px`, () => {
      test.use({ colorScheme: scheme, viewport: { width, height: 800 } });
      for (const path of pages) {
        test(path, async ({ page }) => {
          const errors: string[] = [];
          page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
          page.on('pageerror', (e) => errors.push(e.message));
          // The analytics script is answered here: a check is not a visit, and needs no network.
          await page.route('https://analytics.pixari.dev/**', (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: '' }));
          await page.goto(path);
          await page.emulateMedia({ reducedMotion: 'reduce' });
          const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
          const bad = axe.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
          expect(bad.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([]);
          const scroll = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
          expect(scroll, 'horizontal scroll').toBeLessThanOrEqual(0);
          expect(errors).toEqual([]);
        });
      }
    });
  }
}

test('the menu opens without JavaScript', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 360, height: 800 } });
  const page = await ctx.newPage();
  await page.route('https://analytics.pixari.dev/**', (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: '' }));
  await page.goto('/');
  await page.locator('.nav-menu summary').click();
  await expect(page.locator('.menu-panel a', { hasText: 'Run it' })).toBeVisible();
  await ctx.close();
});
