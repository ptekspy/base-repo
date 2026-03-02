import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { CookieConsentGate } from "./cookie-consent-gate";

describe("CookieConsentGate", () => {
  it("renders consent dialog copy when consent is missing", () => {
    const markup = renderToStaticMarkup(
      <CookieConsentGate
        initialAccepted={false}
        copy={{
          title: "Cookie Consent Required",
          description: "You must accept cookies to continue.",
          actionLabel: "Accept cookies",
          policyLabel: "Review cookie policy",
          policyHref: "/cookie-policy",
        }}
      />,
    );

    expect(markup).toContain("cookie-consent-gate");
    expect(markup).toContain("cookie-consent-accept");
    expect(markup).toContain("Cookie Consent Required");
    expect(markup).toContain("/cookie-policy");
  });
});
