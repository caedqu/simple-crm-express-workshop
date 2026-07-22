import { defineConfig, devices } from '@playwright/test';

const isCI = !!process.env.CI;

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 2 : 0,
  workers: isCI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:8080',
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
  },
  webServer: [
    {
      command: 'npm start',
      cwd: 'Customer-Management-ExpressJS-Backend',
      url: 'http://localhost:3000/customers',
      reuseExistingServer: !isCI,
      timeout: 120_000,
    },
    {
      command: 'npx --yes serve -l 8080',
      cwd: 'Customer-Management-Native-Frontend',
      url: 'http://localhost:8080',
      reuseExistingServer: !isCI,
      timeout: 120_000,
    },
  ],
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
