import { resolve } from "node:path";

export const getRepoRootEnvPath = (): string => resolve(process.cwd(), "../../.env");
