import { Resend } from "resend";

import {
  isAuthEmailTestModeEnabled,
  pushAuthMailboxEntry,
  type AuthMailboxType,
} from "./testMailbox";

const EMAIL_CONFIG_ERROR =
  "Missing required email configuration. Set RESEND_API_KEY and AUTH_EMAIL_FROM or enable AUTH_EMAIL_TEST_MODE=true.";

interface AuthEmailPayload {
  email: string;
  name: string | null;
  url: string;
  token: string;
}

let resendClient: Resend | null = null;

const getEmailConfig = (): {
  apiKey: string;
  from: string;
  replyTo?: string;
} => {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.AUTH_EMAIL_FROM;
  const replyTo = process.env.AUTH_EMAIL_REPLY_TO;

  if (!apiKey || !from) {
    throw new Error(EMAIL_CONFIG_ERROR);
  }

  return {
    apiKey,
    from,
    ...(replyTo ? { replyTo } : {}),
  };
};

const getResendClient = (): {
  client: Resend;
  from: string;
  replyTo?: string;
} => {
  const { apiKey, from, replyTo } = getEmailConfig();

  if (!resendClient) {
    resendClient = new Resend(apiKey);
  }

  return {
    client: resendClient,
    from,
    ...(replyTo ? { replyTo } : {}),
  };
};

export const validateAuthEmailTransportConfig = (): void => {
  if (isAuthEmailTestModeEnabled()) {
    return;
  }

  getEmailConfig();
};

const sendOrCapture = async (input: {
  type: AuthMailboxType;
  payload: AuthEmailPayload;
  subject: string;
  headline: string;
  helperText: string;
}): Promise<void> => {
  const { payload, type, subject, headline, helperText } = input;

  if (isAuthEmailTestModeEnabled()) {
    pushAuthMailboxEntry({
      type,
      email: payload.email,
      token: payload.token,
      url: payload.url,
    });
    return;
  }

  const { client, from, replyTo } = getResendClient();

  const greetingName = payload.name?.trim() ? payload.name.trim() : "there";

  await client.emails.send({
    from,
    to: payload.email,
    ...(replyTo ? { replyTo } : {}),
    subject,
    text: `${headline}\n\nHi ${greetingName},\n\n${helperText}\n${payload.url}\n\nIf you did not request this, you can ignore this email.`,
    html: [
      `<p>${headline}</p>`,
      `<p>Hi ${greetingName},</p>`,
      `<p>${helperText}</p>`,
      `<p><a href="${payload.url}">Open link</a></p>`,
      `<p>If you did not request this, you can ignore this email.</p>`,
    ].join(""),
  });
};

export const sendVerificationAuthEmail = async (
  payload: AuthEmailPayload,
): Promise<void> => {
  await sendOrCapture({
    type: "verification",
    payload,
    subject: "Verify your email",
    headline: "Verify your email address",
    helperText: "Use the following link to verify your account:",
  });
};

export const sendResetPasswordAuthEmail = async (
  payload: AuthEmailPayload,
): Promise<void> => {
  await sendOrCapture({
    type: "reset-password",
    payload,
    subject: "Reset your password",
    headline: "Reset your password",
    helperText: "Use the following link to set a new password:",
  });
};

export const resetResendClientForTesting = (): void => {
  resendClient = null;
};
