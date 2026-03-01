import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const fallbackDatabaseUrl =
  "postgresql://postgres:postgres@localhost:5432/stratum_index?schema=public";

describe("prisma config", () => {
  const originalDatabaseUrl = process.env.DATABASE_URL;

  beforeEach(() => {
    vi.resetModules();
    process.env.DATABASE_URL = fallbackDatabaseUrl;
  });

  afterEach(() => {
    if (originalDatabaseUrl === undefined) {
      delete process.env.DATABASE_URL;
      return;
    }

    process.env.DATABASE_URL = originalDatabaseUrl;
  });

  it("defines schema and migrations paths", async () => {
    const { default: config } = await import("./prisma.config");

    expect(config.schema).toBe("./src/schema.prisma");
    expect(config.migrations.path).toBe("./src/migrations");
  });

  it("requires a datasource url from DATABASE_URL", async () => {
    const { default: config } = await import("./prisma.config");

    expect(config.datasource.url).toBe(fallbackDatabaseUrl);
  });
});
