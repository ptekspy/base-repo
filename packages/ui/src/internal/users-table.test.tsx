import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

const {
  getInternalUsersQueryOptionsMock,
  useQueryMock,
  useMutationMock,
  useQueryClientMock,
} = vi.hoisted(() => ({
  getInternalUsersQueryOptionsMock: vi.fn((input: unknown) => ({
    queryKey: ["user", "list", input],
    queryFn: vi.fn(),
  })),
  useQueryMock: vi.fn(() => ({
    data: {
      users: [
        {
          id: "usr_1",
          name: "Admin User",
          email: "admin@example.com",
          role: "admin",
          banned: false,
          createdAt: "2026-03-01T10:00:00.000Z",
        },
      ],
      total: 1,
      limit: 10,
      offset: 0,
    },
    isLoading: false,
    isError: false,
    isFetching: false,
  })),
  useMutationMock: vi.fn(() => ({
    mutateAsync: vi.fn(),
    isPending: false,
  })),
  useQueryClientMock: vi.fn(() => ({
    invalidateQueries: vi.fn(),
  })),
}));

vi.mock("@stratum-index/query/user", () => ({
  getInternalUsersQueryOptions: getInternalUsersQueryOptionsMock,
  setInternalUserRoleMutationOptions: vi.fn(() => ({})),
  banInternalUserMutationOptions: vi.fn(() => ({})),
  unbanInternalUserMutationOptions: vi.fn(() => ({})),
  removeInternalUserMutationOptions: vi.fn(() => ({})),
  userQueryKeys: {
    all: ["user"],
  },
}));

vi.mock("@tanstack/react-query", () => ({
  useQuery: useQueryMock,
  useMutation: useMutationMock,
  useQueryClient: useQueryClientMock,
}));

import { UsersTable } from "./users-table";

describe("UsersTable", () => {
  it("renders rows from query data", () => {
    const markup = renderToStaticMarkup(<UsersTable currentUserId="usr_1" />);

    expect(markup).toContain("Search by email");
    expect(markup).toContain("Admin User");
    expect(markup).toContain("admin@example.com");
    expect(markup).toContain("Demote");
    expect(markup).toContain("Ban");
    expect(markup).toContain("Remove");
    expect(markup).toContain("Current signed-in admin");
    expect(markup).toContain("Page 1 of 1");
    expect(getInternalUsersQueryOptionsMock).toHaveBeenCalledTimes(1);
    expect(useQueryMock).toHaveBeenCalledTimes(1);
    expect(useMutationMock).toHaveBeenCalledTimes(4);
    expect(useQueryClientMock).toHaveBeenCalledTimes(1);
  });
});
