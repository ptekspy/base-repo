import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

const { useMutationMock, requestPasswordResetMutationOptionsMock } = vi.hoisted(() => ({
  useMutationMock: vi.fn(() => ({
    isPending: false,
    mutateAsync: vi.fn(),
  })),
  requestPasswordResetMutationOptionsMock: vi.fn(() => ({
    mutationKey: ["auth", "request-password-reset"],
    mutationFn: vi.fn(),
  })),
}));

vi.mock("@tanstack/react-query", () => ({
  useMutation: useMutationMock,
}));

vi.mock("@stratum-index/query/auth", () => ({
  requestPasswordResetMutationOptions: requestPasswordResetMutationOptionsMock,
}));

import { ForgotPasswordForm } from "./forgot-password-form";

describe("ForgotPasswordForm", () => {
  it("renders email input and submit", () => {
    const markup = renderToStaticMarkup(<ForgotPasswordForm />);

    expect(markup).toContain("forgot-password-email");
    expect(markup).toContain("Send reset link");
    expect(requestPasswordResetMutationOptionsMock).toHaveBeenCalledTimes(1);
    expect(useMutationMock).toHaveBeenCalledTimes(1);
  });
});
