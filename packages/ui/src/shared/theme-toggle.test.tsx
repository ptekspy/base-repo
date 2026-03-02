import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { ThemeToggle } from "./theme-toggle";

describe("ThemeToggle", () => {
  it("renders toggle label and accessibility attrs", () => {
    const markup = renderToStaticMarkup(<ThemeToggle />);

    expect(markup).toContain("Toggle color theme");
    expect(markup).toContain("theme-toggle");
  });
});
