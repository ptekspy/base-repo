import { describe, expect, it } from "vitest";

import { nextJsConfig } from "./next.js";

describe("next eslint config", () => {
  it("exports a non-empty config array", () => {
    expect(Array.isArray(nextJsConfig)).toBe(true);
    expect(nextJsConfig.length).toBeGreaterThan(0);
  });
});
