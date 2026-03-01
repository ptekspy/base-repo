import { describe, expect, it } from "vitest";

import { isEven } from "./isEven";

describe("isEven", () => {
  it("returns true for even values", () => {
    expect(isEven(8)).toBe(true);
  });

  it("returns false for odd values", () => {
    expect(isEven(9)).toBe(false);
  });
});
