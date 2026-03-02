"use server";

import { auth } from "@stratum-index/auth";
import { headers } from "next/headers";

export interface InternalUserRecord {
  id: string;
  name: string;
  email: string;
  role: string | null;
  banned: boolean;
  createdAt: string;
}

export interface GetInternalUsersInput {
  limit?: number;
  offset?: number;
  search?: string;
}

export interface GetInternalUsersResult {
  users: InternalUserRecord[];
  total: number;
  limit: number;
  offset: number;
}

const DEFAULT_LIMIT = 10;
const MAX_LIMIT = 100;

const normalizeLimit = (limit?: number): number => {
  if (typeof limit !== "number" || Number.isNaN(limit)) {
    return DEFAULT_LIMIT;
  }

  if (limit < 1) {
    return 1;
  }

  return Math.min(Math.floor(limit), MAX_LIMIT);
};

const normalizeOffset = (offset?: number): number => {
  if (typeof offset !== "number" || Number.isNaN(offset)) {
    return 0;
  }

  return Math.max(0, Math.floor(offset));
};

const normalizeSearch = (search?: string): string | undefined => {
  if (!search) {
    return undefined;
  }

  const trimmedSearch = search.trim();
  return trimmedSearch.length > 0 ? trimmedSearch : undefined;
};

const normalizeDate = (value: Date | string | null | undefined): string => {
  if (!value) {
    return "";
  }

  if (value instanceof Date) {
    return value.toISOString();
  }

  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return "";
  }

  return parsed.toISOString();
};

// GET
export const getInternalUsers = async (
  input: GetInternalUsersInput = {},
): Promise<GetInternalUsersResult> => {
  const normalizedLimit = normalizeLimit(input.limit);
  const normalizedOffset = normalizeOffset(input.offset);
  const normalizedSearch = normalizeSearch(input.search);

  const result = await auth.api.listUsers({
    headers: await headers(),
    query: {
      limit: normalizedLimit,
      offset: normalizedOffset,
      sortBy: "createdAt",
      sortDirection: "desc",
      ...(normalizedSearch
        ? {
            searchField: "email",
            searchValue: normalizedSearch,
          }
        : {}),
    },
  });

  const users = result.users.map((user) => ({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role ?? null,
    banned: Boolean(user.banned),
    createdAt: normalizeDate(user.createdAt),
  }));

  return {
    users,
    total: result.total,
    limit: normalizedLimit,
    offset: normalizedOffset,
  };
};
