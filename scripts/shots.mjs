// Screenshots of the built site for a pull request: every page at 390 and 1280 px, light and dark,
// into shots/. Run after `npm run build` with `npm run serve` in another terminal.
import { chromium } from '@playwright/test';
import fs from 'node:fs';

const base = process.env.SITE_URL ?? 'http://127.0.0.1:4321';
const pages = { home: '/', run: '/run/', install: '/run/install/', agents: '/agents/', features: '/features/', learn: '/learn/', 'learn-case': '/learn/a-morning-in-five/', docs: '/docs/agents-without-a-key/', claude: '/docs/claude/', guide: '/docs/guide/', 'guide-page': '/docs/guide/routes/', api: '/docs/api/your-five/', support: '/support/', contact: '/contact/', privacy: '/privacy/', impressum: '/impressum/', 'it-home': '/it/', 'it-features': '/it/features/', 'it-run': '/it/run/', 'it-support': '/it/support/', 'it-contact': '/it/contact/', 'it-privacy': '/it/privacy/', 'it-impressum': '/it/impressum/', 'it-guide': '/it/docs/guide/' };
fs.mkdirSync('shots', { recursive: true });
const browser = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
for (const width of [390, 1280]) {
  for (const scheme of ['light', 'dark']) {
    const page = await browser.newPage({ viewport: { width, height: width < 500 ? 844 : 800 }, colorScheme: scheme, deviceScaleFactor: 1 });
    await page.route('https://analytics.pixari.dev/**', (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: '' }));
    for (const [name, path] of Object.entries(pages)) {
      await page.goto(base + path, { waitUntil: 'networkidle' });
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } scrollTo(0, 0); });
      await page.waitForLoadState('networkidle');
      await page.screenshot({ path: `shots/${name}-${width}-${scheme}.png`, fullPage: true });
    }
    await page.close();
  }
}
await browser.close();
