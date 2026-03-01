import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Code } from "./code";

describe("Code", () => {
  it("renders children inside a code element", () => {
    const html = renderToStaticMarkup(<Code className="token">pnpm test</Code>);

    expect(html).toContain("<code");
    expect(html).toContain("pnpm test");
  });
});
