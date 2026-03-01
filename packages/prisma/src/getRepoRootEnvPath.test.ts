import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

import { getRepoRootEnvPath } from "./getRepoRootEnvPath";

describe("getRepoRootEnvPath", () => {
  it("returns the repository .env file path", () => {
    expect(getRepoRootEnvPath()).toBe(resolve(process.cwd(), "../../.env"));
  });
});
