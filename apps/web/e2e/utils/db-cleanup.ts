import type { APIRequestContext } from "@playwright/test";

import { E2E_AUTH_MAILBOX_KEY } from "./env";

const cleanupHeaders = {
  "x-e2e-auth-mailbox-key": E2E_AUTH_MAILBOX_KEY,
};

const normalizeE2EEmails = (emails: readonly string[]): string[] => {
  const normalized = new Set<string>();

  for (const email of emails) {
    const nextEmail = email.trim().toLowerCase();
    if (!nextEmail.endsWith("@example.test")) {
      continue;
    }

    normalized.add(nextEmail);
  }

  return [...normalized];
};

export const cleanupE2EUsers = async (input: {
  request: APIRequestContext;
  emails: readonly string[];
}): Promise<void> => {
  const emails = normalizeE2EEmails(input.emails);
  if (emails.length === 0) {
    return;
  }

  const response = await input.request.post("/api/test/e2e-cleanup", {
    headers: cleanupHeaders,
    data: { emails },
  });

  if (!response.ok()) {
    throw new Error(
      `Failed to cleanup e2e users: ${response.status()} ${response.statusText()} ${await response.text()}`,
    );
  }
};
