import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { describe, expect, it } from "vitest";

const loadJson = (fileName: string) => {
  const filePath = resolve(process.cwd(), fileName);

  return JSON.parse(readFileSync(filePath, "utf8")) as {
    compilerOptions?: Record<string, unknown>;
  };
};

describe("typescript configs", () => {
  it("base config enables strict mode", () => {
    const baseConfig = loadJson("base.json");

    expect(baseConfig.compilerOptions?.strict).toBe(true);
  });

  it("react library config sets react-jsx", () => {
    const reactLibraryConfig = loadJson("react-library.json");

    expect(reactLibraryConfig.compilerOptions?.jsx).toBe("react-jsx");
  });

  it("nextjs config uses bundler module resolution", () => {
    const nextJsConfig = loadJson("nextjs.json");

    expect(nextJsConfig.compilerOptions?.moduleResolution).toBe("Bundler");
  });
});
