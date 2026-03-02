import { beforeEach, describe, expect, it, vi } from "vitest";

const { signInEmailMock, signUpEmailMock, signOutMock } = vi.hoisted(() => ({
  signInEmailMock: vi.fn(),
  signUpEmailMock: vi.fn(),
  signOutMock: vi.fn(),
}));

vi.mock("@stratum-index/auth/client", () => ({
  signIn: {
    email: signInEmailMock,
  },
  signUp: {
    email: signUpEmailMock,
  },
  signOut: signOutMock,
}));

import {
  authMutationKeys,
  requestPasswordResetMutationOptions,
  resetPasswordMutationOptions,
  sendVerificationEmailMutationOptions,
  signInEmailMutationOptions,
  signOutMutationOptions,
  signUpEmailMutationOptions,
} from "./auth";

describe("auth query", () => {
  beforeEach(() => {
    signInEmailMock.mockReset();
    signUpEmailMock.mockReset();
    signOutMock.mockReset();

    signInEmailMock.mockResolvedValue({ data: { token: "session" }, error: null });
    signUpEmailMock.mockResolvedValue({ data: { id: "usr_1" }, error: null });
    signOutMock.mockResolvedValue({ success: true });

    vi.restoreAllMocks();
  });

  it("builds deterministic mutation keys", () => {
    expect(authMutationKeys.all).toEqual(["auth"]);
    expect(authMutationKeys.signInEmail()).toEqual(["auth", "sign-in", "email"]);
    expect(authMutationKeys.signUpEmail()).toEqual(["auth", "sign-up", "email"]);
    expect(authMutationKeys.signOut()).toEqual(["auth", "sign-out"]);
    expect(authMutationKeys.sendVerificationEmail()).toEqual([
      "auth",
      "send-verification-email",
    ]);
    expect(authMutationKeys.requestPasswordReset()).toEqual([
      "auth",
      "request-password-reset",
    ]);
    expect(authMutationKeys.resetPassword()).toEqual(["auth", "reset-password"]);
  });

  it("maps sign-in email mutation options to auth client", async () => {
    const options = signInEmailMutationOptions();

    expect(options.mutationKey).toEqual(["auth", "sign-in", "email"]);

    const payload = {
      email: "test@example.com",
      password: "password123",
    };

    await expect(options.mutationFn!(payload as never, {} as never)).resolves.toEqual({
      data: { token: "session" },
      error: null,
    });

    expect(signInEmailMock).toHaveBeenCalledWith(payload);
  });

  it("maps sign-up email mutation options to auth client", async () => {
    const options = signUpEmailMutationOptions();

    expect(options.mutationKey).toEqual(["auth", "sign-up", "email"]);

    const payload = {
      name: "Test User",
      email: "test@example.com",
      password: "password123",
    };

    await expect(options.mutationFn!(payload as never, {} as never)).resolves.toEqual({
      data: { id: "usr_1" },
      error: null,
    });

    expect(signUpEmailMock).toHaveBeenCalledWith(payload);
  });

  it("maps sign-out mutation options to auth client", async () => {
    const options = signOutMutationOptions();

    expect(options.mutationKey).toEqual(["auth", "sign-out"]);

    await expect(options.mutationFn!(undefined as never, {} as never)).resolves.toEqual({
      success: true,
    });

    expect(signOutMock).toHaveBeenCalledWith();
  });

  it("calls verification email endpoint", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify({ status: true }), {
        status: 200,
        headers: { "content-type": "application/json" },
      }),
    );

    const options = sendVerificationEmailMutationOptions();

    await expect(
      options.mutationFn!(
        { email: "verified@example.com", callbackURL: "/dashboard" } as never,
        {} as never,
      ),
    ).resolves.toEqual({ status: true });

    expect(fetchMock).toHaveBeenCalledWith(
      "/api/auth/send-verification-email",
      expect.objectContaining({ method: "POST" }),
    );
  });

  it("calls request-password-reset endpoint", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify({ status: true, message: "ok" }), {
        status: 200,
        headers: { "content-type": "application/json" },
      }),
    );

    const options = requestPasswordResetMutationOptions();

    await expect(
      options.mutationFn!(
        { email: "verified@example.com", redirectTo: "/reset-password" } as never,
        {} as never,
      ),
    ).resolves.toEqual({ status: true, message: "ok" });

    expect(fetchMock).toHaveBeenCalledWith(
      "/api/auth/request-password-reset",
      expect.objectContaining({ method: "POST" }),
    );
  });

  it("throws for failed reset-password response", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify({ message: "Invalid token" }), {
        status: 400,
        headers: { "content-type": "application/json" },
      }),
    );

    const options = resetPasswordMutationOptions();

    await expect(
      options.mutationFn!(
        { token: "invalid", newPassword: "password-1234" } as never,
        {} as never,
      ),
    ).rejects.toThrow("Invalid token");
  });
});
