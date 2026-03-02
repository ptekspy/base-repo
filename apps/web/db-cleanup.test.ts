import { describe, expect, it, vi } from "vitest";

import { cleanupE2EUsers } from "./e2e/utils/db-cleanup";

interface MockResponse {
  ok: () => boolean;
  status: () => number;
  statusText: () => string;
  text: () => Promise<string>;
}

const createResponse = (input: {
  ok: boolean;
  status?: number;
  statusText?: string;
  body?: string;
}): MockResponse => ({
  ok: () => input.ok,
  status: () => input.status ?? 200,
  statusText: () => input.statusText ?? "OK",
  text: async () => input.body ?? "",
});

describe("cleanupE2EUsers", () => {
  it("posts normalized e2e emails to cleanup endpoint", async () => {
    const postMock = vi.fn().mockResolvedValue(createResponse({ ok: true }));

    await cleanupE2EUsers({
      request: { post: postMock } as never,
      emails: ["  User@example.test ", "user@example.test", "admin@example.com"],
    });

    expect(postMock).toHaveBeenCalledWith("/api/test/e2e-cleanup", {
      headers: {
        "x-e2e-auth-mailbox-key": process.env.E2E_AUTH_MAILBOX_KEY ?? "e2e-mailbox-key",
      },
      data: { emails: ["user@example.test"] },
    });
  });

  it("skips request when no safe e2e emails are provided", async () => {
    const postMock = vi.fn();

    await cleanupE2EUsers({
      request: { post: postMock } as never,
      emails: ["person@example.com", "admin@stratum.local"],
    });

    expect(postMock).not.toHaveBeenCalled();
  });

  it("throws when cleanup endpoint fails", async () => {
    const postMock = vi
      .fn()
      .mockResolvedValue(createResponse({ ok: false, status: 500, statusText: "Internal Error" }));

    await expect(
      cleanupE2EUsers({
        request: { post: postMock } as never,
        emails: ["user@example.test"],
      }),
    ).rejects.toThrow("Failed to cleanup e2e users: 500 Internal Error");
  });
});
