import { defineConfig } from '@playwright/test';
const remote = process.env.LIVE_SITE_URL;
const baseURL = remote || 'http://localhost:4321';
export default defineConfig({
  testDir: './tests/e2e',
  use: { baseURL, launchOptions: { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE } },
  webServer: remote ? undefined : {
    command: 'npm run start', url: baseURL, reuseExistingServer: !process.env.CI,
    env: { HOST: '127.0.0.1', PORT: '4321' },
  },
});

