import { describe, expect, it } from "vitest";

import { reactConfig } from "./react.js";

describe("reactConfig", () => {
  it("uses the jsdom test environment", () => {
    expect(reactConfig.test.environment).toBe("jsdom");
  });
});
