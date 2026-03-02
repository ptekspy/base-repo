import { describe, expect, it } from "vitest";

import {
  clearAuthMailbox,
  getAuthMailboxEntries,
  getLatestAuthMailboxEntry,
  isAuthEmailTestModeEnabled,
  pushAuthMailboxEntry,
} from "./testMailbox";

describe("test mailbox", () => {
  it("detects email test mode from env", () => {
    process.env.AUTH_EMAIL_TEST_MODE = "true";
    expect(isAuthEmailTestModeEnabled()).toBe(true);

    process.env.AUTH_EMAIL_TEST_MODE = "false";
    expect(isAuthEmailTestModeEnabled()).toBe(false);
  });

  it("stores and resolves latest entry by email and type", () => {
    clearAuthMailbox();

    pushAuthMailboxEntry({
      email: "user@example.com",
      type: "verification",
      token: "first",
      url: "http://localhost:3000/verify-email?token=first",
    });

    pushAuthMailboxEntry({
      email: "user@example.com",
      type: "verification",
      token: "second",
      url: "http://localhost:3000/verify-email?token=second",
    });

    pushAuthMailboxEntry({
      email: "user@example.com",
      type: "reset-password",
      token: "reset",
      url: "http://localhost:3000/reset-password?token=reset",
    });

    expect(getAuthMailboxEntries().length).toBe(3);

    const verificationEntry = getLatestAuthMailboxEntry({
      email: "user@example.com",
      type: "verification",
    });

    const resetEntry = getLatestAuthMailboxEntry({
      email: "user@example.com",
      type: "reset-password",
    });

    expect(verificationEntry?.token).toBe("second");
    expect(resetEntry?.token).toBe("reset");
  });
});
