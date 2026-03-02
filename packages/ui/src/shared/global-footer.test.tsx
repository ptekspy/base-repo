import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { GlobalFooter } from "./global-footer";

describe("GlobalFooter", () => {
  it("renders footer sections and legal links", () => {
    const markup = renderToStaticMarkup(<GlobalFooter />);

    expect(markup).toContain("Product");
    expect(markup).toContain("Company");
    expect(markup).toContain("Legal");
    expect(markup).toContain("/privacy-policy");
    expect(markup).toContain("/terms-and-conditions");
    expect(markup).toContain("/cookie-policy");
  });
});
