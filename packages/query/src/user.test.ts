import { beforeEach, describe, expect, it, vi } from "vitest";

const {
  getInternalUsersMock,
  setInternalUserRoleMock,
  banInternalUserMock,
  unbanInternalUserMock,
  removeInternalUserMock,
} = vi.hoisted(() => ({
  getInternalUsersMock: vi.fn(),
  setInternalUserRoleMock: vi.fn(),
  banInternalUserMock: vi.fn(),
  unbanInternalUserMock: vi.fn(),
  removeInternalUserMock: vi.fn(),
}));

vi.mock("@stratum-index/api/user", () => ({
  getInternalUsers: getInternalUsersMock,
  setInternalUserRole: setInternalUserRoleMock,
  banInternalUser: banInternalUserMock,
  unbanInternalUser: unbanInternalUserMock,
  removeInternalUser: removeInternalUserMock,
}));

import {
  banInternalUserMutationOptions,
  getInternalUsersQueryOptions,
  removeInternalUserMutationOptions,
  setInternalUserRoleMutationOptions,
  unbanInternalUserMutationOptions,
  userMutationKeys,
  userQueryKeys,
} from "./user";

describe("user query", () => {
  beforeEach(() => {
    getInternalUsersMock.mockReset();
    setInternalUserRoleMock.mockReset();
    banInternalUserMock.mockReset();
    unbanInternalUserMock.mockReset();
    removeInternalUserMock.mockReset();
    getInternalUsersMock.mockResolvedValue({
      users: [],
      total: 0,
      limit: 10,
      offset: 0,
    });
    setInternalUserRoleMock.mockResolvedValue({});
    banInternalUserMock.mockResolvedValue({});
    unbanInternalUserMock.mockResolvedValue({});
    removeInternalUserMock.mockResolvedValue({ success: true });
  });

  it("builds deterministic keys", () => {
    expect(userQueryKeys.all).toEqual(["user"]);
    expect(userQueryKeys.list({ limit: 10, offset: 0, search: "" })).toEqual([
      "user",
      "list",
      { limit: 10, offset: 0, search: "" },
    ]);
    expect(userMutationKeys.setRole()).toEqual(["user", "mutation", "set-role"]);
    expect(userMutationKeys.ban()).toEqual(["user", "mutation", "ban"]);
    expect(userMutationKeys.unban()).toEqual(["user", "mutation", "unban"]);
    expect(userMutationKeys.remove()).toEqual(["user", "mutation", "remove"]);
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

  it("maps set role mutation to api package", async () => {
    const options = setInternalUserRoleMutationOptions();
    await (options.mutationFn as (input: {
      userId: string;
      role: "admin" | "user";
    }) => Promise<unknown>)({
      userId: "usr_1",
      role: "admin",
    });

    expect(options.mutationKey).toEqual(["user", "mutation", "set-role"]);
    expect(setInternalUserRoleMock).toHaveBeenCalledWith({
      userId: "usr_1",
      role: "admin",
    });
  });

  it("maps ban mutation to api package", async () => {
    const options = banInternalUserMutationOptions();
    await (options.mutationFn as (input: {
      userId: string;
      banReason: string;
    }) => Promise<unknown>)({
      userId: "usr_2",
      banReason: "abuse",
    });

    expect(options.mutationKey).toEqual(["user", "mutation", "ban"]);
    expect(banInternalUserMock).toHaveBeenCalledWith({
      userId: "usr_2",
      banReason: "abuse",
    });
  });

  it("maps unban mutation to api package", async () => {
    const options = unbanInternalUserMutationOptions();
    await (options.mutationFn as (input: { userId: string }) => Promise<unknown>)({
      userId: "usr_3",
    });

    expect(options.mutationKey).toEqual(["user", "mutation", "unban"]);
    expect(unbanInternalUserMock).toHaveBeenCalledWith({
      userId: "usr_3",
    });
  });

  it("maps remove mutation to api package", async () => {
    const options = removeInternalUserMutationOptions();
    await (options.mutationFn as (input: { userId: string }) => Promise<unknown>)({
      userId: "usr_4",
    });

    expect(options.mutationKey).toEqual(["user", "mutation", "remove"]);
    expect(removeInternalUserMock).toHaveBeenCalledWith({
      userId: "usr_4",
    });
  });
});
