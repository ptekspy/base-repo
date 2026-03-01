import { describe, expect, it } from "vitest";

import { config } from "./react-internal.js";

describe("react internal eslint config", () => {
  it("exports a non-empty config array", () => {
    expect(Array.isArray(config)).toBe(true);
    expect(config.length).toBeGreaterThan(0);
  });
});
