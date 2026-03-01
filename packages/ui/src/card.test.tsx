import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Card } from "./card";

describe("Card", () => {
  it("renders title and body content", () => {
    const html = renderToStaticMarkup(
      <Card href="https://example.com" title="Docs">
        Learn more
      </Card>,
    );

    expect(html).toContain("Docs");
    expect(html).toContain("Learn more");
  });
});
