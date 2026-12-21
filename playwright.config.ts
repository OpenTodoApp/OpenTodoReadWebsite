import { defineConfig } from '@playwright/test';

// The browser checks visit the built site through scripts/serve.mjs, which sends nginx.conf's
// Content-Security-Policy. Build first: npm run build && npm run test:browser.
export default defineConfig({
  testDir: 'tests',
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: 'http://127.0.0.1:4322',
    trace: 'off',
    ...(process.env.CHROMIUM ? { launchOptions: { executablePath: process.env.CHROMIUM } } : {}),
  },
  webServer: { command: 'node scripts/serve.mjs 4322', url: 'http://127.0.0.1:4322', reuseExistingServer: !process.env.CI },
});
