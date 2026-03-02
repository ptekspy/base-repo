import { expect, test } from "@playwright/test";

const publicRoutes = [
  "/",
  "/features",
  "/pricing",
  "/privacy-policy",
  "/terms-and-conditions",
  "/cookie-policy",
  "/contact",
] as const;

for (const route of publicRoutes) {
  test(`loads ${route}`, async ({ page }) => {
    const response = await page.goto(route);
    expect(response?.ok()).toBeTruthy();
  });
}

test("redirects logged-out visitors from /dashboard to /sign-in", async ({ page }) => {
  await page.goto("/dashboard");
  await expect(page).toHaveURL(/\/sign-in$/);
});
