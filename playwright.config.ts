import type { PlaywrightTestConfig } from '@playwright/test';

const config: PlaywrightTestConfig = {
  timeout: 30 * 1000,
  use: {
    viewport: { width: 1280, height: 720 },
    baseURL: 'http://localhost:3000',
    ignoreHTTPSErrors: true,
    video: 'retain-on-failure',
  },
  webServer: {
    command: process.env.CI ? 'npm run build && npm start' : 'npm run dev',
    port: 3000,
    reuseExistingServer: !process.env.CI,
  },
  testDir: './tests',
};

export default config;