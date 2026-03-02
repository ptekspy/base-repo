import { defineConfig, devices } from "@playwright/test";

const baseURL = process.env.PLAYWRIGHT_BASE_URL ?? "http://127.0.0.1:3000";

export default defineConfig({
  testDir: "./e2e",
  timeout: 60_000,
  expect: {
    timeout: 10_000,
  },
  retries: process.env.CI ? 1 : 0,
  fullyParallel: false,
  reporter: process.env.CI ? "dot" : "list",
  use: {
    baseURL,
    trace: "retain-on-failure",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
  webServer: {
    command: "pnpm dev",
    url: baseURL,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
    env: {
      ...process.env,
      BETTER_AUTH_URL: baseURL,
      AUTH_EMAIL_TEST_MODE: "true",
      E2E_AUTH_MAILBOX_KEY: process.env.E2E_AUTH_MAILBOX_KEY ?? "e2e-mailbox-key",
      ALLOW_ADMIN_CREATION: process.env.ALLOW_ADMIN_CREATION ?? "true",
      ADMIN_EMAIL: process.env.ADMIN_EMAIL ?? "admin.e2e@example.test",
      ADMIN_PASSWORD: process.env.ADMIN_PASSWORD ?? "password12345",
      ADMIN_NAME: process.env.ADMIN_NAME ?? "E2E Admin",
      STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY ?? "sk_test_placeholder",
    },
  },
});
