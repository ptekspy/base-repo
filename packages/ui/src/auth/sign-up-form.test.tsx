import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

const {
  useMutationMock,
  sendVerificationEmailMutationOptionsMock,
  signUpEmailMutationOptionsMock,
} = vi.hoisted(() => ({
  useMutationMock: vi.fn(() => ({
    isPending: false,
    mutateAsync: vi.fn(),
  })),
  sendVerificationEmailMutationOptionsMock: vi.fn(() => ({
    mutationKey: ["auth", "send-verification-email"],
    mutationFn: vi.fn(),
  })),
  signUpEmailMutationOptionsMock: vi.fn(() => ({
    mutationKey: ["auth", "sign-up", "email"],
    mutationFn: vi.fn(),
  })),
}));

vi.mock("@tanstack/react-query", () => ({
  useMutation: useMutationMock,
}));

vi.mock("@stratum-index/query/auth", () => ({
  sendVerificationEmailMutationOptions: sendVerificationEmailMutationOptionsMock,
  signUpEmailMutationOptions: signUpEmailMutationOptionsMock,
}));

import { SignUpForm } from "./sign-up-form";

describe("SignUpForm", () => {
  it("renders expected fields", () => {
    const markup = renderToStaticMarkup(<SignUpForm />);

    expect(markup).toContain("sign-up-name");
    expect(markup).toContain("sign-up-email");
    expect(markup).toContain("sign-up-password");
    expect(markup).toContain("Create account");
    expect(signUpEmailMutationOptionsMock).toHaveBeenCalledTimes(1);
    expect(sendVerificationEmailMutationOptionsMock).toHaveBeenCalledTimes(1);
    expect(useMutationMock).toHaveBeenCalledTimes(2);
  });
});
