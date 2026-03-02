import { beforeEach, describe, expect, it, vi } from "vitest";

const { getInternalUsersMock } = vi.hoisted(() => ({
  getInternalUsersMock: vi.fn(),
}));

vi.mock("@stratum-index/api/user", () => ({
  getInternalUsers: getInternalUsersMock,
}));

import { getInternalUsersQueryOptions, userQueryKeys } from "./user";

describe("user query", () => {
  beforeEach(() => {
    getInternalUsersMock.mockReset();
    getInternalUsersMock.mockResolvedValue({
      users: [],
      total: 0,
      limit: 10,
      offset: 0,
    });
  });

  it("builds deterministic keys", () => {
    expect(userQueryKeys.all).toEqual(["user"]);
    expect(userQueryKeys.list({ limit: 10, offset: 0, search: "" })).toEqual([
      "user",
      "list",
      { limit: 10, offset: 0, search: "" },
    ]);
  });

  it("normalizes query params and maps queryFn to api package", async () => {
    const options = getInternalUsersQueryOptions({
      limit: 25,
      offset: 50,
      search: "  admin@example.com  ",
    });

    expect(options.queryKey).toEqual([
      "user",
      "list",
      { limit: 25, offset: 50, search: "admin@example.com" },
    ]);

    const data = await options.queryFn!({
      client: undefined as never,
      queryKey: options.queryKey,
      meta: undefined,
      signal: new AbortController().signal,
    });

    expect(getInternalUsersMock).toHaveBeenCalledWith({
      limit: 25,
      offset: 50,
      search: "admin@example.com",
    });
    expect(data).toEqual({
      users: [],
      total: 0,
      limit: 10,
      offset: 0,
    });
  });

  it("uses defaults when params are omitted", async () => {
    const options = getInternalUsersQueryOptions();

    await options.queryFn!({
      client: undefined as never,
      queryKey: options.queryKey,
      meta: undefined,
      signal: new AbortController().signal,
    });

    expect(options.queryKey).toEqual([
      "user",
      "list",
      { limit: 10, offset: 0, search: "" },
    ]);
    expect(getInternalUsersMock).toHaveBeenCalledWith({
      limit: 10,
      offset: 0,
      search: "",
    });
  });
});
