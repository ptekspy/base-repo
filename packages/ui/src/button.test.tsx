import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Button } from "./button";

describe("Button", () => {
  it("renders a button element with its content", () => {
    const html = renderToStaticMarkup(<Button appName="web">Launch</Button>);

    expect(html).toContain("<button");
    expect(html).toContain("Launch");
  });
});
