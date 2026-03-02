import { expect, test, type APIRequestContext } from "@playwright/test";

import { signInWithEmailSession } from "./utils/auth-session";
import { cleanupE2EUsers } from "./utils/db-cleanup";
import { acceptCookieConsent } from "./utils/cookie-consent";
import { E2E_ADMIN_EMAIL, E2E_ADMIN_PASSWORD } from "./utils/env";

const ensureAdminUser = async (request: APIRequestContext): Promise<void> => {
  const response = await request.get("/api/admin/create-admin");
  if (!response.ok()) {
    const body = await response.text();
    throw new Error(`Unable to create admin user: ${response.status()} ${body}`);
  }
};

test.afterEach(async ({ request }) => {
  await cleanupE2EUsers({
    request,
    emails: [E2E_ADMIN_EMAIL],
  });
});

test("admin user can access internal routes and sees internal nav entry", async ({
  page,
  request,
  baseURL,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await ensureAdminUser(request);

  await signInWithEmailSession({
    request,
    context: page.context(),
    baseURL: baseURL ?? "http://127.0.0.1:3000",
    email: E2E_ADMIN_EMAIL,
    password: E2E_ADMIN_PASSWORD,
  });

  await page.goto("/dashboard");
  await acceptCookieConsent(page);

  const mobileNavToggle = page.getByTestId("mobile-nav-toggle");
  if (await mobileNavToggle.isVisible()) {
    await mobileNavToggle.click();
    await expect(
      page.getByTestId("mobile-nav-panel").getByRole("link", { name: "Internal" }),
    ).toBeVisible();
  } else {
    await page.getByTestId("user-menu-toggle").click();
    await expect(page.getByRole("menu").getByRole("menuitem", { name: "Internal" })).toBeVisible();
  }

  await page.goto("/internal");
  await expect(page).toHaveURL(/\/internal$/);
  await expect(page.getByTestId("internal-page")).toBeVisible();

  await page.goto("/internal/users");
  await expect(page).toHaveURL(/\/internal\/users$/);
  await expect(page.getByTestId("internal-users-table")).toBeVisible();
});

test("sidebar collapsed state persists across reload on dashboard", async ({
  page,
  request,
  baseURL,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await ensureAdminUser(request);

  await signInWithEmailSession({
    request,
    context: page.context(),
    baseURL: baseURL ?? "http://127.0.0.1:3000",
    email: E2E_ADMIN_EMAIL,
    password: E2E_ADMIN_PASSWORD,
  });

  await page.goto("/dashboard");
  await acceptCookieConsent(page);

  const sidebar = page.getByTestId("sidebar-desktop");
  await expect(sidebar).toHaveAttribute("data-collapsed", "false");

  await page.getByTestId("sidebar-collapse-toggle").evaluate((button) => {
    (button as HTMLButtonElement).click();
  });
  await expect(sidebar).toHaveAttribute("data-collapsed", "true");

  await page.reload();
  await expect(page.getByTestId("sidebar-desktop")).toHaveAttribute(
    "data-collapsed",
    "true",
  );
});
