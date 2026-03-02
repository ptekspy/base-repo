import { beforeEach, describe, expect, it, vi } from "vitest";

const {
  listUsersMock,
  getSessionMock,
  setRoleMock,
  banUserMock,
  unbanUserMock,
  removeUserMock,
  headersMock,
} = vi.hoisted(() => ({
  listUsersMock: vi.fn(),
  getSessionMock: vi.fn(),
  setRoleMock: vi.fn(),
  banUserMock: vi.fn(),
  unbanUserMock: vi.fn(),
  removeUserMock: vi.fn(),
  headersMock: vi.fn(async () => new Headers({ cookie: "session=1" })),
}));

vi.mock("@stratum-index/auth", () => ({
  auth: {
    api: {
      listUsers: listUsersMock,
      getSession: getSessionMock,
      setRole: setRoleMock,
      banUser: banUserMock,
      unbanUser: unbanUserMock,
      removeUser: removeUserMock,
    },
  },
}));

vi.mock("next/headers", () => ({
  headers: headersMock,
}));

import {
  banInternalUser,
  getInternalUsers,
  removeInternalUser,
  setInternalUserRole,
  unbanInternalUser,
} from "./user";

describe("user api", () => {
  beforeEach(() => {
    listUsersMock.mockReset();
    getSessionMock.mockReset();
    setRoleMock.mockReset();
    banUserMock.mockReset();
    unbanUserMock.mockReset();
    removeUserMock.mockReset();
    headersMock.mockClear();

    getSessionMock.mockResolvedValue({
      user: {
        id: "admin_1",
        role: "admin",
      },
    });

    listUsersMock.mockResolvedValue({
      users: [
        {
          id: "usr_1",
          name: "Test User",
          email: "test@example.com",
          role: "admin",
          banned: false,
          createdAt: new Date("2026-03-01T10:00:00.000Z"),
        },
      ],
      total: 1,
    });

    setRoleMock.mockResolvedValue({
      user: {
        id: "usr_2",
        name: "Updated User",
        email: "updated@example.com",
        role: "admin",
        banned: false,
        createdAt: new Date("2026-03-02T10:00:00.000Z"),
      },
    });

    banUserMock.mockResolvedValue({
      user: {
        id: "usr_3",
        name: "Banned User",
        email: "banned@example.com",
        role: "user",
        banned: true,
        createdAt: new Date("2026-03-02T11:00:00.000Z"),
      },
    });

    unbanUserMock.mockResolvedValue({
      user: {
        id: "usr_4",
        name: "Unbanned User",
        email: "unbanned@example.com",
        role: "user",
        banned: false,
        createdAt: new Date("2026-03-02T12:00:00.000Z"),
      },
    });

    removeUserMock.mockResolvedValue({
      success: true,
    });
  });

  it("maps normalized pagination + search params to Better Auth listUsers", async () => {
    const result = await getInternalUsers({
      limit: 150,
      offset: -10,
      search: "  test@example.com  ",
    });

    expect(headersMock).toHaveBeenCalledTimes(1);
    expect(listUsersMock).toHaveBeenCalledTimes(1);

    expect(listUsersMock).toHaveBeenCalledWith({
      headers: expect.any(Headers),
      query: {
        limit: 100,
        offset: 0,
        searchField: "email",
        searchValue: "test@example.com",
        sortBy: "createdAt",
        sortDirection: "desc",
      },
    });

    expect(result).toEqual({
      users: [
        {
          id: "usr_1",
          name: "Test User",
          email: "test@example.com",
          role: "admin",
          banned: false,
          createdAt: "2026-03-01T10:00:00.000Z",
        },
      ],
      total: 1,
      limit: 100,
      offset: 0,
    });
  });

  it("uses defaults when pagination/search are omitted", async () => {
    await getInternalUsers();

    expect(listUsersMock).toHaveBeenCalledWith({
      headers: expect.any(Headers),
      query: {
        limit: 10,
        offset: 0,
        sortBy: "createdAt",
        sortDirection: "desc",
      },
    });
  });

  it("sets user role for admin session", async () => {
    const result = await setInternalUserRole({
      userId: " usr_2 ",
      role: "admin",
    });

    expect(setRoleMock).toHaveBeenCalledWith({
      headers: expect.any(Headers),
      body: {
        userId: "usr_2",
        role: "admin",
      },
    });

    expect(result).toEqual({
      id: "usr_2",
      name: "Updated User",
      email: "updated@example.com",
      role: "admin",
      banned: false,
      createdAt: "2026-03-02T10:00:00.000Z",
    });
  });

  it("blocks admin from removing own admin role", async () => {
    await expect(
      setInternalUserRole({
        userId: "admin_1",
        role: "user",
      }),
    ).rejects.toThrow("You cannot remove your own admin role.");
  });

  it("bans a user", async () => {
    const result = await banInternalUser({
      userId: "usr_3",
      banReason: "Abuse",
      banExpiresIn: 12.9,
    });

    expect(banUserMock).toHaveBeenCalledWith({
      headers: expect.any(Headers),
      body: {
        userId: "usr_3",
        banReason: "Abuse",
        banExpiresIn: 12,
      },
    });
    expect(result.banned).toBe(true);
  });

  it("unbans a user", async () => {
    const result = await unbanInternalUser({
      userId: "usr_4",
    });

    expect(unbanUserMock).toHaveBeenCalledWith({
      headers: expect.any(Headers),
      body: {
        userId: "usr_4",
      },
    });
    expect(result.banned).toBe(false);
  });

  it("removes a user", async () => {
    const result = await removeInternalUser({
      userId: "usr_5",
    });

    expect(removeUserMock).toHaveBeenCalledWith({
      headers: expect.any(Headers),
      body: {
        userId: "usr_5",
      },
    });
    expect(result).toEqual({ success: true });
  });

  it("throws when session is not admin", async () => {
    getSessionMock.mockResolvedValueOnce({
      user: {
        id: "usr_6",
        role: "user",
      },
    });

    await expect(
      setInternalUserRole({
        userId: "usr_7",
        role: "admin",
      }),
    ).rejects.toThrow("Admin privileges are required.");
  });
});
