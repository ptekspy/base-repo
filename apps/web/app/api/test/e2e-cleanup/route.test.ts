import { NextRequest } from "next/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

const {
  userFindManyMock,
  userDeleteManyMock,
  verificationDeleteManyMock,
  subscriptionDeleteManyMock,
} = vi.hoisted(() => ({
  userFindManyMock: vi.fn(),
  userDeleteManyMock: vi.fn(),
  verificationDeleteManyMock: vi.fn(),
  subscriptionDeleteManyMock: vi.fn(),
}));

vi.mock("@stratum-index/prisma/server", () => ({
  prisma: {
    user: {
      findMany: userFindManyMock,
      deleteMany: userDeleteManyMock,
    },
    verification: {
      deleteMany: verificationDeleteManyMock,
    },
    subscription: {
      deleteMany: subscriptionDeleteManyMock,
    },
  },
}));

import { POST } from "./route";

describe("test e2e cleanup route", () => {
  beforeEach(() => {
    userFindManyMock.mockReset();
    userDeleteManyMock.mockReset();
    verificationDeleteManyMock.mockReset();
    subscriptionDeleteManyMock.mockReset();

    process.env.E2E_AUTH_MAILBOX_KEY = "e2e-key";
  });

  it("returns unauthorized without key", async () => {
    const request = new NextRequest("http://localhost:3000/api/test/e2e-cleanup", {
      method: "POST",
      body: JSON.stringify({ emails: ["user@example.test"] }),
    });

    const response = await POST(request);
    expect(response.status).toBe(401);
  });

  it("returns bad request for invalid payload", async () => {
    const request = new NextRequest("http://localhost:3000/api/test/e2e-cleanup", {
      method: "POST",
      headers: {
        "x-e2e-auth-mailbox-key": "e2e-key",
      },
      body: JSON.stringify({ emails: "user@example.test" }),
    });

    const response = await POST(request);
    expect(response.status).toBe(400);
  });

  it("normalizes emails and deletes only e2e-safe records", async () => {
    userFindManyMock.mockResolvedValue([]);
    userDeleteManyMock.mockResolvedValue({ count: 0 });
    verificationDeleteManyMock.mockResolvedValue({ count: 0 });

    const request = new NextRequest("http://localhost:3000/api/test/e2e-cleanup", {
      method: "POST",
      headers: {
        "x-e2e-auth-mailbox-key": "e2e-key",
      },
      body: JSON.stringify({
        emails: [
          "  USER@example.test  ",
          "user@example.test",
          "someone@example.com",
          "invalid",
        ],
      }),
    });

    const response = await POST(request);
    const payload = await response.json();

    expect(response.status).toBe(200);
    expect(userFindManyMock).toHaveBeenCalledWith({
      where: { email: { in: ["user@example.test"] } },
      select: {
        id: true,
        stripeCustomerId: true,
      },
    });
    expect(subscriptionDeleteManyMock).not.toHaveBeenCalled();
    expect(verificationDeleteManyMock).toHaveBeenCalledWith({
      where: { identifier: { in: ["user@example.test"] } },
    });
    expect(userDeleteManyMock).toHaveBeenCalledWith({
      where: { email: { in: ["user@example.test"] } },
    });
    expect(payload.deleted).toEqual({
      users: 0,
      verifications: 0,
      subscriptions: 0,
    });
  });

  it("deletes linked subscriptions by user id and stripe customer id", async () => {
    userFindManyMock.mockResolvedValue([
      { id: "user_1", stripeCustomerId: "cus_1" },
      { id: "user_2", stripeCustomerId: null },
    ]);
    subscriptionDeleteManyMock.mockResolvedValue({ count: 2 });
    verificationDeleteManyMock.mockResolvedValue({ count: 3 });
    userDeleteManyMock.mockResolvedValue({ count: 2 });

    const request = new NextRequest("http://localhost:3000/api/test/e2e-cleanup", {
      method: "POST",
      headers: {
        "x-e2e-auth-mailbox-key": "e2e-key",
      },
      body: JSON.stringify({
        emails: ["first@example.test", "second@example.test"],
      }),
    });

    const response = await POST(request);
    const payload = await response.json();

    expect(response.status).toBe(200);
    expect(subscriptionDeleteManyMock).toHaveBeenCalledWith({
      where: {
        OR: [
          { referenceId: { in: ["user_1", "user_2"] } },
          { stripeCustomerId: { in: ["cus_1"] } },
        ],
      },
    });
    expect(payload.deleted).toEqual({
      users: 2,
      verifications: 3,
      subscriptions: 2,
    });
  });
});
