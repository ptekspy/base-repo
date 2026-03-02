import { expect, test } from "@playwright/test";

test("cookie consent gate blocks content until accepted and persists after reload", async ({
  page,
}) => {
  await page.goto("/");

  const gate = page.getByTestId("cookie-consent-gate");
  await expect(gate).toBeVisible();

  await page.getByTestId("cookie-consent-accept").click();
  await expect(gate).toBeHidden();

  await page.reload();
  await expect(gate).toBeHidden();
});
