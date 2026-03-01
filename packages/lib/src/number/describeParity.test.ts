import { describe, expect, it } from "vitest";

import { describeParity } from "./describeParity";

describe("describeParity", () => {
  it("returns an even message", () => {
    expect(describeParity(10)).toBe("10 is even");
  });

  it("returns an odd message", () => {
    expect(describeParity(11)).toBe("11 is odd");
  });
});
