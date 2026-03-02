import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Input } from "./input";

describe("Input", () => {
  it("renders base input styles", () => {
    const markup = renderToStaticMarkup(<Input placeholder="Email" />);

    expect(markup).toContain("border-slate-300");
    expect(markup).toContain("placeholder=\"Email\"");
  });

  it("supports size variants", () => {
    const markup = renderToStaticMarkup(<Input inputSize="lg" />);

    expect(markup).toContain("h-11");
  });
});
