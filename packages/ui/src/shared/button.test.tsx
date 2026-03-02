import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Button } from "./button";

describe("Button", () => {
  it("renders variant classes", () => {
    const markup = renderToStaticMarkup(
      <Button variant="secondary" size="sm">
        Secondary
      </Button>,
    );

    expect(markup).toContain("bg-secondary-100");
    expect(markup).toContain("h-9");
    expect(markup).toContain("Secondary");
  });

  it("merges className overrides using cn", () => {
    const markup = renderToStaticMarkup(
      <Button className="px-8" size="md">
        Merge
      </Button>,
    );

    expect(markup).toContain("px-8");
    expect(markup).not.toContain("px-4");
  });
});
