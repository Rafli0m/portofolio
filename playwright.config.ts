import { defineConfig, devices } from '@playwright/test';

const serverUrl = 'http://127.0.0.1:4319';
const chromiumExecutable = process.env.PORTFOLIO_TEST_CHROMIUM;

export default defineConfig({
  testDir: './tests/e2e',
  workers: 1,
  forbidOnly: Boolean(process.env.CI),
  use: {
    ...devices['Desktop Chrome'],
    baseURL: serverUrl,
    reducedMotion: 'reduce',
    trace: 'retain-on-failure',
    launchOptions: chromiumExecutable ? { executablePath: chromiumExecutable } : {},
  },
  webServer: {
    command: 'node tests/fixtures/start-production.mjs',
    url: serverUrl,
    timeout: 30_000,
  },
});
