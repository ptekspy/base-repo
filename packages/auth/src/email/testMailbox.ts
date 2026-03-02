export type AuthMailboxType = "verification" | "reset-password";

export interface AuthMailboxEntry {
  readonly id: string;
  readonly type: AuthMailboxType;
  readonly email: string;
  readonly token: string;
  readonly url: string;
  readonly createdAt: string;
}

const mailboxEntries: AuthMailboxEntry[] = [];

const createEntryId = (): string =>
  `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;

export const isAuthEmailTestModeEnabled = (): boolean =>
  process.env.AUTH_EMAIL_TEST_MODE === "true";

export const pushAuthMailboxEntry = (
  entry: Omit<AuthMailboxEntry, "id" | "createdAt">,
): AuthMailboxEntry => {
  const nextEntry: AuthMailboxEntry = {
    ...entry,
    id: createEntryId(),
    createdAt: new Date().toISOString(),
  };

  mailboxEntries.unshift(nextEntry);

  if (mailboxEntries.length > 100) {
    mailboxEntries.length = 100;
  }

  return nextEntry;
};

export const getLatestAuthMailboxEntry = (input: {
  email: string;
  type: AuthMailboxType;
}): AuthMailboxEntry | null => {
  const normalizedEmail = input.email.trim().toLowerCase();

  for (const entry of mailboxEntries) {
    if (entry.type !== input.type) {
      continue;
    }

    if (entry.email.trim().toLowerCase() === normalizedEmail) {
      return entry;
    }
  }

  return null;
};

export const clearAuthMailbox = (): void => {
  mailboxEntries.length = 0;
};

export const getAuthMailboxEntries = (): readonly AuthMailboxEntry[] => mailboxEntries;
