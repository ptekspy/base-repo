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

  return parsed.toLocaleString();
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
      <form className="flex flex-col gap-3 sm:flex-row" onSubmit={handleSearchSubmit}>
        <Input
          value={searchValue}
          onChange={(event) => setSearchValue(event.target.value)}
          placeholder="Search by email"
          aria-label="Search users by email"
          className="sm:max-w-sm"
        />

        <div className="flex gap-2">
          <Button type="submit" variant="secondary">
            Search
          </Button>

          <Button
            type="button"
            variant="ghost"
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

      <div className="overflow-x-auto rounded-lg border border-slate-200">
        <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-4 py-3 font-semibold text-slate-700">ID</th>
              <th className="px-4 py-3 font-semibold text-slate-700">Name</th>
              <th className="px-4 py-3 font-semibold text-slate-700">Email</th>
              <th className="px-4 py-3 font-semibold text-slate-700">Role</th>
              <th className="px-4 py-3 font-semibold text-slate-700">Banned</th>
              <th className="px-4 py-3 font-semibold text-slate-700">Created</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 bg-white">
            {usersQuery.isLoading ? (
              <tr>
                <td className="px-4 py-6 text-slate-600" colSpan={6}>
                  Loading users...
                </td>
              </tr>
            ) : null}

            {usersQuery.isError ? (
              <tr>
                <td className="px-4 py-6 text-red-700" colSpan={6}>
                  Unable to load users.
                </td>
              </tr>
            ) : null}

            {!usersQuery.isLoading && !usersQuery.isError && !hasUsers ? (
              <tr>
                <td className="px-4 py-6 text-slate-600" colSpan={6}>
                  No users found.
                </td>
              </tr>
            ) : null}

            {!usersQuery.isLoading &&
              !usersQuery.isError &&
              hasUsers &&
              users.map((user) => (
                <tr key={user.id}>
                  <td className="px-4 py-3 font-mono text-xs text-slate-600">{user.id}</td>
                  <td className="px-4 py-3 text-slate-900">{user.name}</td>
                  <td className="px-4 py-3 text-slate-700">{user.email}</td>
                  <td className="px-4 py-3 text-slate-700">{user.role ?? "user"}</td>
                  <td className="px-4 py-3 text-slate-700">{user.banned ? "Yes" : "No"}</td>
                  <td className="px-4 py-3 text-slate-700">{formatDate(user.createdAt)}</td>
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
