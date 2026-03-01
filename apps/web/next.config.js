import nextEnv from "@next/env";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const { loadEnvConfig } = nextEnv;

const appDirectory = dirname(fileURLToPath(import.meta.url));
const repositoryRoot = resolve(appDirectory, "../..");

loadEnvConfig(repositoryRoot);

/** @type {import("next").NextConfig} */
const nextConfig = {};

export default nextConfig;
