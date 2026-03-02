import { beforeEach, describe, expect, it, vi } from "vitest";

const { listUsersMock, headersMock } = vi.hoisted(() => ({
  listUsersMock: vi.fn(),
  headersMock: vi.fn(async () => new Headers({ cookie: "session=1" })),
}));

vi.mock("@stratum-index/auth", () => ({
  auth: {
    api: {
      listUsers: listUsersMock,
    },
  },
}));

vi.mock("next/headers", () => ({
  headers: headersMock,
}));

import { getInternalUsers } from "./user";

describe("user api", () => {
  beforeEach(() => {
    listUsersMock.mockReset();
    headersMock.mockClear();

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
});
