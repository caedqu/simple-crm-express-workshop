import { defineConfig, devices } from '@playwright/test';
import path from 'path';

const FRONTEND_PORT = 4173;
const API_PORT = 3000;
const FRONTEND_URL = `http://localhost:${FRONTEND_PORT}`;
const API_URL = `http://localhost:${API_PORT}`;

const backendDir = path.join(__dirname, 'Customer-Management-ExpressJS-Backend');

export default defineConfig({
  testDir: './e2e',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  reporter: 'html',
  use: {
    baseURL: FRONTEND_URL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  webServer: [
    {
      command: 'npm start',
      cwd: backendDir,
      url: API_URL,
      reuseExistingServer: !process.env.CI,
      env: {
        ...process.env,
        PORT: String(API_PORT),
        DB_PATH: path.join(backendDir, 'data', 'crm.e2e.db'),
        RUN_SEED: 'false',
      },
    },
    {
      command: `npx --yes serve Customer-Management-Native-Frontend -l ${FRONTEND_PORT}`,
      url: FRONTEND_URL,
      reuseExistingServer: !process.env.CI,
    },
  ],
});
