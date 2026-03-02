import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { GlobalNav } from "./global-nav";

describe("GlobalNav", () => {
  it("renders site name and key links", () => {
    const markup = renderToStaticMarkup(<GlobalNav siteName="Starter Site" />);

    expect(markup).toContain("Starter Site");
    expect(markup).toContain("/sign-in");
    expect(markup).toContain("/sign-up");
    expect(markup).toContain("/internal/users");
  });
});
