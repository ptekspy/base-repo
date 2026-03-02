import { NextRequest, NextResponse } from "next/server";

import {
  clearAuthMailbox,
  getAuthMailboxEntries,
  getLatestAuthMailboxEntry,
  isAuthEmailTestModeEnabled,
  type AuthMailboxType,
} from "@stratum-index/auth/email/testMailbox";

const isAuthorized = (request: NextRequest): boolean => {
  const configuredKey = process.env.E2E_AUTH_MAILBOX_KEY;
  const requestKey = request.headers.get("x-e2e-auth-mailbox-key");

  if (!configuredKey || !requestKey) {
    return false;
  }

  return configuredKey === requestKey;
};

const parseMailboxType = (value: string | null): AuthMailboxType | null => {
  if (value === "verification" || value === "reset-password") {
    return value;
  }

  return null;
};

const ensureEnabled = (): NextResponse | null => {
  if (!isAuthEmailTestModeEnabled()) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return null;
};

export const GET = async (request: NextRequest) => {
  const disabledResponse = ensureEnabled();
  if (disabledResponse) {
    return disabledResponse;
  }

  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const type = parseMailboxType(request.nextUrl.searchParams.get("type"));
  const email = request.nextUrl.searchParams.get("email");

  if (type && email) {
    return NextResponse.json({
      entry: getLatestAuthMailboxEntry({
        email,
        type,
      }),
    });
  }

  return NextResponse.json({
    entries: getAuthMailboxEntries(),
  });
};

export const DELETE = async (request: NextRequest) => {
  const disabledResponse = ensureEnabled();
  if (disabledResponse) {
    return disabledResponse;
  }

  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  clearAuthMailbox();
  return NextResponse.json({ status: true });
};
