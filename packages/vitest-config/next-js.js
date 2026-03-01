import { reactConfig } from "./react.js";

export const nextJsConfig = {
  ...reactConfig,
  test: {
    ...reactConfig.test,
    include: [
      "app/**/*.test.ts",
      "app/**/*.test.tsx",
      "src/**/*.test.ts",
      "src/**/*.test.tsx",
      "*.test.ts",
      "*.test.tsx",
    ],
  },
};
