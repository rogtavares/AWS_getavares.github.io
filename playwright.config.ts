import { defineConfig, devices } from '@playwright/test';

// PW_CHANNEL permite usar um navegador já instalado (ex.: PW_CHANNEL=msedge),
// sem precisar baixar o Chromium do Playwright.
const channel = process.env.PW_CHANNEL || undefined;

export default defineConfig({
  testDir: 'tests',
  timeout: 30000,
  expect: {
    timeout: 5000
  },
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:8000',
    trace: 'on-first-retry'
  },
  // Sobe o servidor estático do projeto sozinho (ou reaproveita um já aberto na porta 8000)
  webServer: {
    command: 'node scripts/serve.js',
    url: 'http://localhost:8000',
    reuseExistingServer: true
  },
  projects: [
    {
      name: 'Desktop Chrome',
      use: { ...devices['Desktop Chrome'], channel },
    },
    {
      name: 'Celular',
      use: { ...devices['Pixel 7'], channel },
    },
    {
      name: 'Desktop Firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'Desktop Safari',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});
