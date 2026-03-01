import { describe, expect, it } from "vitest";

import { nextJsConfig } from "./next-js.js";

describe("nextJsConfig", () => {
  it("includes app test files", () => {
    expect(nextJsConfig.test.include).toContain("app/**/*.test.tsx");
  });
});
