import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

const { useMutationMock, resetPasswordMutationOptionsMock } = vi.hoisted(() => ({
  useMutationMock: vi.fn(() => ({
    isPending: false,
    mutateAsync: vi.fn(),
  })),
  resetPasswordMutationOptionsMock: vi.fn(() => ({
    mutationKey: ["auth", "reset-password"],
    mutationFn: vi.fn(),
  })),
}));

vi.mock("@tanstack/react-query", () => ({
  useMutation: useMutationMock,
}));

vi.mock("@stratum-index/query/auth", () => ({
  resetPasswordMutationOptions: resetPasswordMutationOptionsMock,
}));

import { ResetPasswordForm } from "./reset-password-form";

describe("ResetPasswordForm", () => {
  it("renders password fields and submit", () => {
    const markup = renderToStaticMarkup(<ResetPasswordForm token="abc123" />);

    expect(markup).toContain("reset-password-new");
    expect(markup).toContain("reset-password-confirm");
    expect(markup).toContain("Update password");
    expect(resetPasswordMutationOptionsMock).toHaveBeenCalledTimes(1);
    expect(useMutationMock).toHaveBeenCalledTimes(1);
  });
});
