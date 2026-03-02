import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

const {
  useMutationMock,
  sendVerificationEmailMutationOptionsMock,
  signInEmailMutationOptionsMock,
} = vi.hoisted(() => ({
  useMutationMock: vi.fn(() => ({
    isPending: false,
    mutateAsync: vi.fn(),
  })),
  sendVerificationEmailMutationOptionsMock: vi.fn(() => ({
    mutationKey: ["auth", "send-verification-email"],
    mutationFn: vi.fn(),
  })),
  signInEmailMutationOptionsMock: vi.fn(() => ({
    mutationKey: ["auth", "sign-in", "email"],
    mutationFn: vi.fn(),
  })),
}));

vi.mock("@tanstack/react-query", () => ({
  useMutation: useMutationMock,
}));

vi.mock("@stratum-index/query/auth", () => ({
  sendVerificationEmailMutationOptions: sendVerificationEmailMutationOptionsMock,
  signInEmailMutationOptions: signInEmailMutationOptionsMock,
}));

import { SignInForm } from "./sign-in-form";

describe("SignInForm", () => {
  it("renders expected fields", () => {
    const markup = renderToStaticMarkup(<SignInForm />);

    expect(markup).toContain("sign-in-email");
    expect(markup).toContain("sign-in-password");
    expect(markup).toContain("Sign in");
    expect(signInEmailMutationOptionsMock).toHaveBeenCalledTimes(1);
    expect(sendVerificationEmailMutationOptionsMock).toHaveBeenCalledTimes(1);
    expect(useMutationMock).toHaveBeenCalledTimes(2);
  });
});
