import type { Page } from "@playwright/test";

export const acceptCookieConsent = async (page: Page): Promise<void> => {
  const acceptButton = page.getByTestId("cookie-consent-accept");
  const buttonCount = await acceptButton.count();

  if (buttonCount === 0) {
    return;
  }

  if (!(await acceptButton.first().isVisible())) {
    return;
  }

  await acceptButton.first().click();
  await page.getByTestId("cookie-consent-gate").waitFor({ state: "hidden" });
};
