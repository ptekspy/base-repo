import { beforeEach, describe, expect, it, vi } from "vitest";

const { sendEmailMock, resendConstructorMock } = vi.hoisted(() => ({
  sendEmailMock: vi.fn().mockResolvedValue({ data: { id: "email_1" }, error: null }),
  resendConstructorMock: vi.fn(),
}));

vi.mock("resend", () => ({
  Resend: class {
    emails = {
      send: sendEmailMock,
    };

    constructor(apiKey: string) {
      resendConstructorMock(apiKey);
    }
  },
}));

import { clearAuthMailbox, getLatestAuthMailboxEntry } from "./testMailbox";
import {
  resetResendClientForTesting,
  sendResetPasswordAuthEmail,
  sendVerificationAuthEmail,
  validateAuthEmailTransportConfig,
} from "./sendAuthEmail";

describe("send auth email", () => {
  beforeEach(() => {
    clearAuthMailbox();
    resetResendClientForTesting();

    delete process.env.RESEND_API_KEY;
    delete process.env.AUTH_EMAIL_FROM;
    delete process.env.AUTH_EMAIL_REPLY_TO;
    delete process.env.AUTH_EMAIL_TEST_MODE;

    sendEmailMock.mockClear();
    resendConstructorMock.mockClear();
  });

  it("throws outside test mode when resend config is missing", () => {
    process.env.AUTH_EMAIL_TEST_MODE = "false";

    expect(() => validateAuthEmailTransportConfig()).toThrow(
      "Missing required email configuration",
    );
  });

  it("allows missing resend config in test mode", () => {
    process.env.AUTH_EMAIL_TEST_MODE = "true";

    expect(() => validateAuthEmailTransportConfig()).not.toThrow();
  });

  it("captures verification emails in test mode", async () => {
    process.env.AUTH_EMAIL_TEST_MODE = "true";

    await sendVerificationAuthEmail({
      email: "new-user@example.com",
      name: "New User",
      token: "verify-token",
      url: "http://localhost:3000/verify-email?token=verify-token",
    });

    const entry = getLatestAuthMailboxEntry({
      email: "new-user@example.com",
      type: "verification",
    });

    expect(entry?.token).toBe("verify-token");
    expect(sendEmailMock).not.toHaveBeenCalled();
    expect(resendConstructorMock).not.toHaveBeenCalled();
  });

  it("sends reset emails through resend outside test mode", async () => {
    process.env.AUTH_EMAIL_TEST_MODE = "false";
    process.env.RESEND_API_KEY = "re_test_key";
    process.env.AUTH_EMAIL_FROM = "no-reply@example.com";
    process.env.AUTH_EMAIL_REPLY_TO = "support@example.com";

    await sendResetPasswordAuthEmail({
      email: "member@example.com",
      name: "Member",
      token: "reset-token",
      url: "http://localhost:3000/reset-password?token=reset-token",
    });

    expect(resendConstructorMock).toHaveBeenCalledWith("re_test_key");
    expect(sendEmailMock).toHaveBeenCalledTimes(1);

    expect(sendEmailMock).toHaveBeenCalledWith(
      expect.objectContaining({
        from: "no-reply@example.com",
        to: "member@example.com",
        replyTo: "support@example.com",
        subject: "Reset your password",
      }),
    );
  });
});
