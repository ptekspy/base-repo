import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Label } from "./label";

describe("Label", () => {
  it("renders base classes and text", () => {
    const markup = renderToStaticMarkup(<Label htmlFor="email">Email</Label>);

    expect(markup).toContain("text-slate-700");
    expect(markup).toContain("Email");
  });

  it("supports required styling", () => {
    const markup = renderToStaticMarkup(<Label required>Required</Label>);

    expect(markup).toContain("after:text-red-600");
  });
});
