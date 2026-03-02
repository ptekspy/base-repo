import { expect, test } from "@playwright/test";

test("mobile navbar opens and closes on navigation", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const toggle = page.getByTestId("mobile-nav-toggle");
  const panel = page.getByTestId("mobile-nav-panel");

  await expect(panel).toBeHidden();
  await toggle.click();
  await expect(panel).toBeVisible();

  await panel.getByRole("link", { name: "Pricing" }).click();
  await expect(page).toHaveURL(/\/pricing$/);
  await expect(panel).toBeHidden();
});
