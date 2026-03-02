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

export interface SetInternalUserRoleInput {
  userId: string;
  role: "admin" | "user";
}

export interface BanInternalUserInput {
  userId: string;
  banReason?: string;
  banExpiresIn?: number;
}

export interface UnbanInternalUserInput {
  userId: string;
}

export interface RemoveInternalUserInput {
  userId: string;
}

export interface RemoveInternalUserResult {
  success: boolean;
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

const mapUserToInternalRecord = (user: {
  id: string;
  name: string;
  email: string;
  role?: string | null;
  banned?: boolean | null;
  createdAt?: Date | string | null;
}): InternalUserRecord => ({
  id: user.id,
  name: user.name,
  email: user.email,
  role: user.role ?? null,
  banned: Boolean(user.banned),
  createdAt: normalizeDate(user.createdAt),
});

const ensureUserId = (userId: string): string => {
  const normalizedUserId = userId.trim();
  if (!normalizedUserId) {
    throw new Error("User ID is required.");
  }

  return normalizedUserId;
};

const parseRole = (value: unknown): string | null => {
  if (typeof value !== "string") {
    return null;
  }

  return value;
};

const requireAdminSession = async (): Promise<{
  requestHeaders: Headers;
  sessionUserId: string;
}> => {
  const requestHeaders = await headers();
  const session = await auth.api.getSession({
    headers: requestHeaders,
  });

  if (!session) {
    throw new Error("Authentication required.");
  }

  const sessionUserRole = parseRole((session.user as { role?: unknown }).role);
  if (sessionUserRole !== "admin") {
    throw new Error("Admin privileges are required.");
  }

  const sessionUserId = (session.user as { id?: unknown }).id;
  if (typeof sessionUserId !== "string" || sessionUserId.length === 0) {
    throw new Error("Invalid session user.");
  }

  return {
    requestHeaders,
    sessionUserId,
  };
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

  const users = result.users.map((user) => mapUserToInternalRecord(user));

  return {
    users,
    total: result.total,
    limit: normalizedLimit,
    offset: normalizedOffset,
  };
};

// POST
export const setInternalUserRole = async (
  input: SetInternalUserRoleInput,
): Promise<InternalUserRecord> => {
  const normalizedUserId = ensureUserId(input.userId);

  if (input.role !== "admin" && input.role !== "user") {
    throw new Error("Invalid role.");
  }

  const { requestHeaders, sessionUserId } = await requireAdminSession();

  if (normalizedUserId === sessionUserId && input.role === "user") {
    throw new Error("You cannot remove your own admin role.");
  }

  const result = await auth.api.setRole({
    headers: requestHeaders,
    body: {
      userId: normalizedUserId,
      role: input.role,
    },
  });

  return mapUserToInternalRecord(result.user);
};

// POST
export const banInternalUser = async (
  input: BanInternalUserInput,
): Promise<InternalUserRecord> => {
  const normalizedUserId = ensureUserId(input.userId);
  const { requestHeaders, sessionUserId } = await requireAdminSession();

  if (normalizedUserId === sessionUserId) {
    throw new Error("You cannot ban your own account.");
  }

  const normalizedBanExpiresIn =
    typeof input.banExpiresIn === "number" && Number.isFinite(input.banExpiresIn)
      ? Math.max(1, Math.floor(input.banExpiresIn))
      : undefined;

  const result = await auth.api.banUser({
    headers: requestHeaders,
    body: {
      userId: normalizedUserId,
      ...(input.banReason
        ? {
            banReason: input.banReason,
          }
        : {}),
      ...(typeof normalizedBanExpiresIn === "number"
        ? {
            banExpiresIn: normalizedBanExpiresIn,
          }
        : {}),
    },
  });

  return mapUserToInternalRecord(result.user);
};

// POST
export const unbanInternalUser = async (
  input: UnbanInternalUserInput,
): Promise<InternalUserRecord> => {
  const normalizedUserId = ensureUserId(input.userId);
  const { requestHeaders } = await requireAdminSession();

  const result = await auth.api.unbanUser({
    headers: requestHeaders,
    body: {
      userId: normalizedUserId,
    },
  });

  return mapUserToInternalRecord(result.user);
};

// POST
export const removeInternalUser = async (
  input: RemoveInternalUserInput,
): Promise<RemoveInternalUserResult> => {
  const normalizedUserId = ensureUserId(input.userId);
  const { requestHeaders, sessionUserId } = await requireAdminSession();

  if (normalizedUserId === sessionUserId) {
    throw new Error("You cannot remove your own account.");
  }

  const result = await auth.api.removeUser({
    headers: requestHeaders,
    body: {
      userId: normalizedUserId,
    },
  });

  return {
    success: Boolean(result.success),
  };
};
