const { defineConfig, devices } = require('@playwright/test');

const baseURL = process.env.BASE_URL;
if (!baseURL) {
  throw new Error('Set BASE_URL, for example BASE_URL=http://127.0.0.1:8133 npx playwright test');
}

module.exports = defineConfig({
  testDir: './e2e',
  timeout: 60000,
  expect: { timeout: 20000 },
  fullyParallel: false,
  workers: 1,
  retries: 0,
  reporter: 'list',
  use: {
    baseURL,
    trace: 'off',
    screenshot: 'off',
    video: 'off',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
