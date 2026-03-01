import { describe, expect, it } from "vitest";

import { nodeConfig } from "./node.js";

describe("nodeConfig", () => {
  it("uses the node test environment", () => {
    expect(nodeConfig.test.environment).toBe("node");
  });
});
