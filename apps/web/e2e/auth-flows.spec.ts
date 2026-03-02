import { expect, test, type APIRequestContext, type Page } from "@playwright/test";

import { buildE2EEmail, defaultPassword } from "./utils/data";
import { cleanupE2EUsers } from "./utils/db-cleanup";
import { acceptCookieConsent } from "./utils/cookie-consent";
import { clearMailbox, getLatestMailboxEntry } from "./utils/mailbox";

const signOutViaGlobalNav = async (page: Page): Promise<void> => {
  if (await page.getByTestId("user-menu-toggle").isVisible()) {
    await page.getByTestId("user-menu-toggle").click();
    await page.getByTestId("nav-sign-out").click();
  } else {
    await page.getByTestId("mobile-nav-toggle").click();
    await page.getByTestId("mobile-nav-sign-out").click();
  }

  await expect(page).toHaveURL(/\/sign-in$/);
};

const createAndVerifyUser = async (input: {
  page: Page;
  request: APIRequestContext;
  email: string;
  password: string;
}): Promise<void> => {
  await clearMailbox(input.request);

  await input.page.goto("/sign-up");
  await acceptCookieConsent(input.page);
  await input.page.getByTestId("sign-up-name").fill("E2E User");
  await input.page.getByTestId("sign-up-email").fill(input.email);
  await input.page.getByTestId("sign-up-password").fill(input.password);
  await input.page.getByTestId("sign-up-submit").click();

  await expect(
    input.page.getByText("Account created. Check your inbox for a verification email before signing in."),
  ).toBeVisible();

  const verification = await getLatestMailboxEntry({
    request: input.request,
    type: "verification",
    email: input.email,
  });

  await input.page.goto(verification.url);
  await expect(input.page.getByTestId("verify-email-page")).toContainText(
    /email verified/i,
  );
};

test("sign up, verify email, and access dashboard", async ({ page, request }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  const email = buildE2EEmail("signup");

  try {
    await createAndVerifyUser({
      page,
      request,
      email,
      password: defaultPassword,
    });

    await page.getByRole("link", { name: /dashboard/i }).click();
    await expect(page).toHaveURL(/\/dashboard$/);
    await expect(page.getByTestId("dashboard-page")).toBeVisible();
  } finally {
    await cleanupE2EUsers({ request, emails: [email] });
  }
});

test("forgot password, reset password, and sign in with new password", async ({
  page,
  request,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  const email = buildE2EEmail("reset");
  const newPassword = "Updated!23456";

  try {
    await createAndVerifyUser({
      page,
      request,
      email,
      password: defaultPassword,
    });

    await page.getByRole("link", { name: /dashboard/i }).click();
    await expect(page).toHaveURL(/\/dashboard$/);

    await signOutViaGlobalNav(page);
    await clearMailbox(request);

    await page.goto("/forgot-password");
    await page.getByTestId("forgot-password-email").fill(email);
    await page.getByTestId("forgot-password-submit").click();
    await expect(
      page.getByText("If this email exists in our system, check your email for the reset link"),
    ).toBeVisible();

    const resetEntry = await getLatestMailboxEntry({
      request,
      type: "reset-password",
      email,
    });

    await page.goto(resetEntry.url);
    await page.getByTestId("reset-password-new").fill(newPassword);
    await page.getByTestId("reset-password-confirm").fill(newPassword);
    await page.getByTestId("reset-password-submit").click();
    await expect(page.getByText("Password updated. You can now sign in.")).toBeVisible();

    await page.goto("/sign-in");
    await page.getByTestId("sign-in-email").fill(email);
    await page.getByTestId("sign-in-password").fill(newPassword);
    await page.getByTestId("sign-in-submit").click();

    await expect(page).toHaveURL(/\/dashboard$/);
    await expect(page.getByTestId("dashboard-page")).toBeVisible();
  } finally {
    await cleanupE2EUsers({ request, emails: [email] });
  }
});
