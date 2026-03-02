import { config as loadEnvironment } from "dotenv";
import { defineConfig, env } from "prisma/config";

import { getRepoRootEnvPath } from "./src/getRepoRootEnvPath";

loadEnvironment({ path: getRepoRootEnvPath() });

export default defineConfig({
  schema: "./src/",
  migrations: {
    path: "./src/migrations",
  },
  datasource: {
    url: env("DATABASE_URL"),
  },
});
