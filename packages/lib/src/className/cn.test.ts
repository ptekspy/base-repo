import { describe, expect, it } from "vitest";

import { cn } from "./cn";

describe("cn", () => {
  it("merges class names and resolves tailwind conflicts", () => {
    expect(cn("px-2", undefined, "px-4", "text-sm")).toBe("px-4 text-sm");
  });
});
