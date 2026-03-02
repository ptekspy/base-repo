"use client";

import { useMemo, useState, type FormEvent } from "react";
import { useQuery } from "@tanstack/react-query";

import { getInternalUsersQueryOptions } from "@stratum-index/query/user";

import { Button } from "../shared/button";
import { Input } from "../shared/input";
import { Pagination } from "../shared/pagination";

export interface UsersTableProps {
  initialSearch?: string;
  initialLimit?: number;
  initialOffset?: number;
}

const formatDate = (value: string): string => {
  if (!value) {
    return "-";
  }

  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return "-";
  }

  return parsed.toISOString().replace("T", " ").slice(0, 19) + " UTC";
};

const roleTone = (role: string | null): string => {
  if (role === "admin") {
    return "border-info-300 bg-info-50 text-info-700 dark:border-info-600 dark:bg-info-100/20 dark:text-info-500";
  }

  return "border-border bg-surface-2 text-muted";
};

const bannedTone = (isBanned: boolean): string => {
  if (isBanned) {
    return "border-error-300 bg-error-50 text-error-600 dark:border-error-600 dark:bg-error-100/20 dark:text-error-500";
  }

  return "border-success-300 bg-success-50 text-success-700 dark:border-success-600 dark:bg-success-100/20 dark:text-success-500";
};

export const UsersTable = ({
  initialSearch = "",
  initialLimit = 10,
  initialOffset = 0,
}: UsersTableProps) => {
  const [searchValue, setSearchValue] = useState(initialSearch);
  const [appliedSearch, setAppliedSearch] = useState(initialSearch);
  const [offset, setOffset] = useState(initialOffset);

  const queryInput = useMemo(
    () => ({
      search: appliedSearch,
      limit: initialLimit,
      offset,
    }),
    [appliedSearch, initialLimit, offset],
  );

  const usersQuery = useQuery(getInternalUsersQueryOptions(queryInput));

  const users = usersQuery.data?.users ?? [];
  const total = usersQuery.data?.total ?? 0;
  const limit = usersQuery.data?.limit ?? initialLimit;
  const hasUsers = users.length > 0;

  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setOffset(0);
    setAppliedSearch(searchValue.trim());
  };

  return (
    <section className="space-y-6">
      <div className="rounded-lg border border-border bg-surface p-4 shadow-soft sm:p-5">
        <form className="flex flex-col gap-3 lg:flex-row lg:items-end" onSubmit={handleSearchSubmit}>
          <div className="w-full max-w-xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
              User Search
            </p>
            <Input
              value={searchValue}
              onChange={(event) => setSearchValue(event.target.value)}
              placeholder="Search by email"
              aria-label="Search users by email"
              data-testid="internal-users-search"
            />
          </div>

          <div className="flex items-center gap-2">
            <Button type="submit" variant="secondary" size="md">
              Search
            </Button>

            <Button
              type="button"
              variant="ghost"
              size="md"
              onClick={() => {
                setSearchValue("");
                setAppliedSearch("");
                setOffset(0);
              }}
            >
              Clear
            </Button>
          </div>
        </form>
      </div>

      <div className="overflow-hidden rounded-lg border border-border bg-surface shadow-soft">
        <table className="min-w-full text-left text-sm" data-testid="internal-users-table">
          <thead className="bg-surface-2">
            <tr className="text-xs uppercase tracking-[0.1em] text-muted">
              <th className="px-4 py-3 font-semibold">ID</th>
              <th className="px-4 py-3 font-semibold">Name</th>
              <th className="px-4 py-3 font-semibold">Email</th>
              <th className="px-4 py-3 font-semibold">Role</th>
              <th className="px-4 py-3 font-semibold">Banned</th>
              <th className="px-4 py-3 font-semibold">Created</th>
            </tr>
          </thead>

          <tbody>
            {usersQuery.isLoading ? (
              <tr>
                <td className="px-4 py-8 text-muted" colSpan={6}>
                  Loading users...
                </td>
              </tr>
            ) : null}

            {usersQuery.isError ? (
              <tr>
                <td className="px-4 py-8 text-error-600 dark:text-error-500" colSpan={6}>
                  Unable to load users.
                </td>
              </tr>
            ) : null}

            {!usersQuery.isLoading && !usersQuery.isError && !hasUsers ? (
              <tr>
                <td className="px-4 py-8 text-muted" colSpan={6}>
                  No users found.
                </td>
              </tr>
            ) : null}

            {!usersQuery.isLoading &&
              !usersQuery.isError &&
              hasUsers &&
              users.map((user) => (
                <tr key={user.id} className="border-t border-border text-foreground transition-colors hover:bg-surface-2">
                  <td className="max-w-[15rem] truncate px-4 py-3 font-mono text-xs text-muted">
                    {user.id}
                  </td>
                  <td className="px-4 py-3 font-semibold">{user.name}</td>
                  <td className="px-4 py-3 text-muted">{user.email}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.1em] ${roleTone(user.role)}`}
                    >
                      {user.role ?? "user"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.1em] ${bannedTone(user.banned)}`}
                    >
                      {user.banned ? "yes" : "no"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-muted">{formatDate(user.createdAt)}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      <Pagination
        total={total}
        limit={limit}
        offset={offset}
        isPending={usersQuery.isFetching}
        onPrevious={() => setOffset((currentOffset) => Math.max(0, currentOffset - limit))}
        onNext={() => {
          if (offset + limit < total) {
            setOffset((currentOffset) => currentOffset + limit);
          }
        }}
      />
    </section>
  );
};
