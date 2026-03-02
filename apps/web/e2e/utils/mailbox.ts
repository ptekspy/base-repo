import type { APIRequestContext } from "@playwright/test";

import { E2E_AUTH_MAILBOX_KEY } from "./env";

type MailboxType = "verification" | "reset-password";

interface AuthMailboxEntry {
  readonly id: string;
  readonly type: MailboxType;
  readonly email: string;
  readonly token: string;
  readonly url: string;
  readonly createdAt: string;
}

const mailboxHeaders = {
  "x-e2e-auth-mailbox-key": E2E_AUTH_MAILBOX_KEY,
};

export const clearMailbox = async (request: APIRequestContext): Promise<void> => {
  const response = await request.delete("/api/test/auth-mailbox", {
    headers: mailboxHeaders,
  });

  if (!response.ok()) {
    throw new Error(`Failed to clear mailbox: ${response.status()} ${response.statusText()}`);
  }
};

export const getLatestMailboxEntry = async (input: {
  request: APIRequestContext;
  type: MailboxType;
  email: string;
  timeoutMs?: number;
}): Promise<AuthMailboxEntry> => {
  const startedAt = Date.now();
  const timeoutMs = input.timeoutMs ?? 15_000;

  while (Date.now() - startedAt < timeoutMs) {
    const response = await input.request.get(
      `/api/test/auth-mailbox?type=${encodeURIComponent(input.type)}&email=${encodeURIComponent(input.email)}`,
      {
        headers: mailboxHeaders,
      },
    );

    if (!response.ok()) {
      throw new Error(`Failed to read mailbox: ${response.status()} ${response.statusText()}`);
    }

    const payload = (await response.json()) as { entry: AuthMailboxEntry | null };
    if (payload.entry) {
      return payload.entry;
    }

    await new Promise((resolve) => setTimeout(resolve, 250));
  }

  throw new Error(`No mailbox entry found for ${input.email} (${input.type}) within ${timeoutMs}ms.`);
};
