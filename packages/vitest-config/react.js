import { nodeConfig } from "./node.js";

export const reactConfig = {
  ...nodeConfig,
  test: {
    ...nodeConfig.test,
    environment: "jsdom",
  },
};
