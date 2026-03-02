import { NextRequest } from "next/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

const {
  clearAuthMailboxMock,
  getAuthMailboxEntriesMock,
  getLatestAuthMailboxEntryMock,
  isAuthEmailTestModeEnabledMock,
} = vi.hoisted(() => ({
  clearAuthMailboxMock: vi.fn(),
  getAuthMailboxEntriesMock: vi.fn(),
  getLatestAuthMailboxEntryMock: vi.fn(),
  isAuthEmailTestModeEnabledMock: vi.fn(),
}));

vi.mock("@stratum-index/auth/email/testMailbox", () => ({
  clearAuthMailbox: clearAuthMailboxMock,
  getAuthMailboxEntries: getAuthMailboxEntriesMock,
  getLatestAuthMailboxEntry: getLatestAuthMailboxEntryMock,
  isAuthEmailTestModeEnabled: isAuthEmailTestModeEnabledMock,
}));

import { DELETE, GET } from "./route";

describe("test mailbox route", () => {
  beforeEach(() => {
    clearAuthMailboxMock.mockReset();
    getAuthMailboxEntriesMock.mockReset();
    getLatestAuthMailboxEntryMock.mockReset();
    isAuthEmailTestModeEnabledMock.mockReset();

    process.env.E2E_AUTH_MAILBOX_KEY = "e2e-key";
  });

  it("returns unauthorized without key", async () => {
    isAuthEmailTestModeEnabledMock.mockReturnValue(true);

    const request = new NextRequest("http://localhost:3000/api/test/auth-mailbox");
    const response = await GET(request);

    expect(response.status).toBe(401);
  });

  it("returns latest entry when email and type are provided", async () => {
    isAuthEmailTestModeEnabledMock.mockReturnValue(true);
    getLatestAuthMailboxEntryMock.mockReturnValue({
      id: "entry_1",
      type: "verification",
      email: "test@example.com",
      token: "token_1",
      url: "http://localhost:3000/verify-email",
      createdAt: new Date().toISOString(),
    });

    const request = new NextRequest(
      "http://localhost:3000/api/test/auth-mailbox?type=verification&email=test@example.com",
      {
        headers: {
          "x-e2e-auth-mailbox-key": "e2e-key",
        },
      },
    );

    const response = await GET(request);
    const payload = await response.json();

    expect(response.status).toBe(200);
    expect(getLatestAuthMailboxEntryMock).toHaveBeenCalledWith({
      email: "test@example.com",
      type: "verification",
    });
    expect(payload.entry.token).toBe("token_1");
  });

  it("clears mailbox entries on delete", async () => {
    isAuthEmailTestModeEnabledMock.mockReturnValue(true);

    const request = new NextRequest("http://localhost:3000/api/test/auth-mailbox", {
      method: "DELETE",
      headers: {
        "x-e2e-auth-mailbox-key": "e2e-key",
      },
    });

    const response = await DELETE(request);

    expect(response.status).toBe(200);
    expect(clearAuthMailboxMock).toHaveBeenCalledTimes(1);
  });
});
