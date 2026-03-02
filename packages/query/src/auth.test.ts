import { beforeEach, describe, expect, it, vi } from "vitest";

const { signInEmailMock, signUpEmailMock } = vi.hoisted(() => ({
  signInEmailMock: vi.fn(),
  signUpEmailMock: vi.fn(),
}));

vi.mock("@stratum-index/auth/client", () => ({
  signIn: {
    email: signInEmailMock,
  },
  signUp: {
    email: signUpEmailMock,
  },
}));

import {
  authMutationKeys,
  signInEmailMutationOptions,
  signUpEmailMutationOptions,
} from "./auth";

describe("auth query", () => {
  beforeEach(() => {
    signInEmailMock.mockReset();
    signUpEmailMock.mockReset();

    signInEmailMock.mockResolvedValue({ data: { token: "session" }, error: null });
    signUpEmailMock.mockResolvedValue({ data: { id: "usr_1" }, error: null });
  });

  it("builds deterministic mutation keys", () => {
    expect(authMutationKeys.all).toEqual(["auth"]);
    expect(authMutationKeys.signInEmail()).toEqual(["auth", "sign-in", "email"]);
    expect(authMutationKeys.signUpEmail()).toEqual(["auth", "sign-up", "email"]);
  });

  it("maps sign-in email mutation options to auth client", async () => {
    const options = signInEmailMutationOptions();

    expect(options.mutationKey).toEqual(["auth", "sign-in", "email"]);
    expect(options.mutationFn).toBeDefined();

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
    expect(options.mutationFn).toBeDefined();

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
});
