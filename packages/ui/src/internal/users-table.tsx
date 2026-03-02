"use client";

import { useMemo, useState, type FormEvent } from "react";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import {
  banInternalUserMutationOptions,
  getInternalUsersQueryOptions,
  removeInternalUserMutationOptions,
  setInternalUserRoleMutationOptions,
  unbanInternalUserMutationOptions,
  userQueryKeys,
} from "@stratum-index/query/user";

import { Button } from "../shared/button";
import { Input } from "../shared/input";
import { Pagination } from "../shared/pagination";

export interface UsersTableProps {
  initialSearch?: string;
  initialLimit?: number;
  initialOffset?: number;
  currentUserId?: string;
}

interface ActionState {
  userId: string;
  label: string;
}

interface ActionMessage {
  tone: "success" | "error";
  text: string;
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

const parseErrorMessage = (error: unknown): string => {
  if (error instanceof Error) {
    return error.message;
  }

  return "Action failed. Please try again.";
};

export const UsersTable = ({
  initialSearch = "",
  initialLimit = 10,
  initialOffset = 0,
  currentUserId,
}: UsersTableProps) => {
  const queryClient = useQueryClient();
  const [searchValue, setSearchValue] = useState(initialSearch);
  const [appliedSearch, setAppliedSearch] = useState(initialSearch);
  const [offset, setOffset] = useState(initialOffset);
  const [actionState, setActionState] = useState<ActionState | null>(null);
  const [actionMessage, setActionMessage] = useState<ActionMessage | null>(
    null,
  );

  const queryInput = useMemo(
    () => ({
      search: appliedSearch,
      limit: initialLimit,
      offset,
    }),
    [appliedSearch, initialLimit, offset],
  );

  const usersQuery = useQuery(getInternalUsersQueryOptions(queryInput));
  const setRoleMutation = useMutation(setInternalUserRoleMutationOptions());
  const banMutation = useMutation(banInternalUserMutationOptions());
  const unbanMutation = useMutation(unbanInternalUserMutationOptions());
  const removeMutation = useMutation(removeInternalUserMutationOptions());

  const users = usersQuery.data?.users ?? [];
  const total = usersQuery.data?.total ?? 0;
  const limit = usersQuery.data?.limit ?? initialLimit;
  const hasUsers = users.length > 0;

  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setOffset(0);
    setAppliedSearch(searchValue.trim());
  };

  const runUserAction = async (input: {
    userId: string;
    label: string;
    successMessage: string;
    run: () => Promise<unknown>;
  }) => {
    setActionMessage(null);
    setActionState({
      userId: input.userId,
      label: input.label,
    });

    try {
      await input.run();
      await queryClient.invalidateQueries({
        queryKey: userQueryKeys.all,
      });
      setActionMessage({
        tone: "success",
        text: input.successMessage,
      });
    } catch (error) {
      setActionMessage({
        tone: "error",
        text: parseErrorMessage(error),
      });
    } finally {
      setActionState(null);
    }
  };

  return (
    <section className="space-y-6">
      <div className="rounded-lg border border-border bg-surface p-4 shadow-soft md:p-5">
        <form
          className="flex flex-col gap-3 lg:flex-row lg:items-end"
          onSubmit={handleSearchSubmit}
        >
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

        {actionMessage ? (
          <p
            className={`mt-4 text-sm ${
              actionMessage.tone === "success"
                ? "text-success-700 dark:text-success-500"
                : "text-error-700 dark:text-error-500"
            }`}
            data-testid="internal-users-action-feedback"
          >
            {actionMessage.text}
          </p>
        ) : null}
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
              <th className="px-4 py-3 font-semibold">Actions</th>
            </tr>
          </thead>

          <tbody>
            {usersQuery.isLoading ? (
              <tr>
                <td className="px-4 py-8 text-muted" colSpan={7}>
                  Loading users...
                </td>
              </tr>
            ) : null}

            {usersQuery.isError ? (
              <tr>
                <td className="px-4 py-8 text-error-600 dark:text-error-500" colSpan={7}>
                  Unable to load users.
                </td>
              </tr>
            ) : null}

            {!usersQuery.isLoading && !usersQuery.isError && !hasUsers ? (
              <tr>
                <td className="px-4 py-8 text-muted" colSpan={7}>
                  No users found.
                </td>
              </tr>
            ) : null}

            {!usersQuery.isLoading &&
              !usersQuery.isError &&
              hasUsers &&
              users.map((user) => {
                const isSelf = currentUserId === user.id;
                const isRowPending = actionState?.userId === user.id;
                const isAdmin = user.role === "admin";

                return (
                  <tr
                    key={user.id}
                    className="border-t border-border text-foreground transition-colors hover:bg-surface-2"
                  >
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
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-2">
                        <Button
                          size="sm"
                          variant="secondary"
                          disabled={isRowPending || (isSelf && isAdmin)}
                          data-testid={`internal-users-action-role-${user.id}`}
                          onClick={() => {
                            const nextRole = isAdmin ? "user" : "admin";
                            const actionLabel = nextRole === "admin" ? "promoting" : "demoting";

                            if (
                              nextRole === "user" &&
                              !window.confirm(`Demote ${user.email} to user role?`)
                            ) {
                              return;
                            }

                            void runUserAction({
                              userId: user.id,
                              label: actionLabel,
                              successMessage:
                                nextRole === "admin"
                                  ? `${user.email} is now an admin.`
                                  : `${user.email} is now a standard user.`,
                              run: () =>
                                setRoleMutation.mutateAsync({
                                  userId: user.id,
                                  role: nextRole,
                                }),
                            });
                          }}
                        >
                          {isRowPending && actionState?.label === "promoting"
                            ? "Promoting..."
                            : null}
                          {isRowPending && actionState?.label === "demoting"
                            ? "Demoting..."
                            : null}
                          {!isRowPending
                            ? isAdmin
                              ? "Demote"
                              : "Promote"
                            : null}
                        </Button>

                        {user.banned ? (
                          <Button
                            size="sm"
                            variant="ghost"
                            disabled={isRowPending}
                            data-testid={`internal-users-action-unban-${user.id}`}
                            onClick={() => {
                              void runUserAction({
                                userId: user.id,
                                label: "unbanning",
                                successMessage: `${user.email} has been unbanned.`,
                                run: () =>
                                  unbanMutation.mutateAsync({
                                    userId: user.id,
                                  }),
                              });
                            }}
                          >
                            {isRowPending && actionState?.label === "unbanning"
                              ? "Unbanning..."
                              : "Unban"}
                          </Button>
                        ) : (
                          <Button
                            size="sm"
                            variant="ghost"
                            disabled={isRowPending || isSelf}
                            data-testid={`internal-users-action-ban-${user.id}`}
                            onClick={() => {
                              if (
                                !window.confirm(`Ban ${user.email}? This blocks account access.`)
                              ) {
                                return;
                              }

                              void runUserAction({
                                userId: user.id,
                                label: "banning",
                                successMessage: `${user.email} has been banned.`,
                                run: () =>
                                  banMutation.mutateAsync({
                                    userId: user.id,
                                    banReason: "Banned from internal users table.",
                                  }),
                              });
                            }}
                          >
                            {isRowPending && actionState?.label === "banning"
                              ? "Banning..."
                              : "Ban"}
                          </Button>
                        )}

                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-error-700 hover:text-error-700 dark:text-error-500 dark:hover:text-error-500"
                          disabled={isRowPending || isSelf}
                          data-testid={`internal-users-action-remove-${user.id}`}
                          onClick={() => {
                            if (
                              !window.confirm(
                                `Delete ${user.email}? This permanently removes the account.`,
                              )
                            ) {
                              return;
                            }

                            void runUserAction({
                              userId: user.id,
                              label: "removing",
                              successMessage: `${user.email} was removed.`,
                              run: async () => {
                                const result = await removeMutation.mutateAsync({
                                  userId: user.id,
                                });

                                if (!result.success) {
                                  throw new Error("User removal failed.");
                                }
                              },
                            });
                          }}
                        >
                          {isRowPending && actionState?.label === "removing"
                            ? "Removing..."
                            : "Remove"}
                        </Button>
                      </div>

                      {isSelf ? (
                        <p className="mt-2 text-xs text-muted">Current signed-in admin</p>
                      ) : null}
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>

      <Pagination
        total={total}
        limit={limit}
        offset={offset}
        isPending={usersQuery.isFetching}
        onPrevious={() =>
          setOffset((currentOffset) => Math.max(0, currentOffset - limit))
        }
        onNext={() => {
          if (offset + limit < total) {
            setOffset((currentOffset) => currentOffset + limit);
          }
        }}
      />
    </section>
  );
};
