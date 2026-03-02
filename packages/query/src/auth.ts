import { signIn, signOut, signUp } from "@stratum-index/auth/client";
import { mutationOptions } from "@tanstack/react-query";

const baseAuthMutationKey = ["auth"] as const;

export const authMutationKeys = {
  all: baseAuthMutationKey,
  signInEmail: () => [...baseAuthMutationKey, "sign-in", "email"] as const,
  signUpEmail: () => [...baseAuthMutationKey, "sign-up", "email"] as const,
  signOut: () => [...baseAuthMutationKey, "sign-out"] as const,
  sendVerificationEmail: () => [...baseAuthMutationKey, "send-verification-email"] as const,
  requestPasswordReset: () => [...baseAuthMutationKey, "request-password-reset"] as const,
  resetPassword: () => [...baseAuthMutationKey, "reset-password"] as const,
};

export type SignInEmailInput = Parameters<(typeof signIn)["email"]>[0];
export type SignUpEmailInput = Parameters<(typeof signUp)["email"]>[0];

export interface SendVerificationEmailInput {
  email: string;
  callbackURL?: string;
}

export interface RequestPasswordResetInput {
  email: string;
  redirectTo?: string;
}

export interface ResetPasswordInput {
  token: string;
  newPassword: string;
}

const extractErrorMessage = (payload: unknown): string => {
  if (!payload || typeof payload !== "object") {
    return "Auth request failed.";
  }

  if (
    "message" in payload &&
    typeof (payload as { message?: unknown }).message === "string"
  ) {
    return (payload as { message: string }).message;
  }

  if (
    "error" in payload &&
    typeof (payload as { error?: { message?: unknown } }).error?.message ===
      "string"
  ) {
    return (payload as { error: { message: string } }).error.message;
  }

  return "Auth request failed.";
};

const postAuthEndpoint = async <TResponse>(
  path: string,
  body: Record<string, unknown>,
): Promise<TResponse> => {
  const response = await fetch(`/api/auth${path}`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(body),
  });

  const payload = (await response.json().catch(() => null)) as unknown;

  if (!response.ok) {
    throw new Error(extractErrorMessage(payload));
  }

  return payload as TResponse;
};

// POST
export const signInEmailMutationOptions = () =>
  mutationOptions({
    mutationKey: authMutationKeys.signInEmail(),
    mutationFn: (input: SignInEmailInput) => signIn.email(input),
  });

// POST
export const signUpEmailMutationOptions = () =>
  mutationOptions({
    mutationKey: authMutationKeys.signUpEmail(),
    mutationFn: (input: SignUpEmailInput) => signUp.email(input),
  });

// POST
export const signOutMutationOptions = () =>
  mutationOptions({
    mutationKey: authMutationKeys.signOut(),
    mutationFn: () => signOut(),
  });

// POST
export const sendVerificationEmailMutationOptions = () =>
  mutationOptions({
    mutationKey: authMutationKeys.sendVerificationEmail(),
    mutationFn: (input: SendVerificationEmailInput) =>
      postAuthEndpoint<{ status: boolean }>("/send-verification-email", {
        email: input.email,
        ...(input.callbackURL ? { callbackURL: input.callbackURL } : {}),
      }),
  });

// POST
export const requestPasswordResetMutationOptions = () =>
  mutationOptions({
    mutationKey: authMutationKeys.requestPasswordReset(),
    mutationFn: (input: RequestPasswordResetInput) =>
      postAuthEndpoint<{ status: boolean; message: string }>(
        "/request-password-reset",
        {
          email: input.email,
          ...(input.redirectTo ? { redirectTo: input.redirectTo } : {}),
        },
      ),
  });

// POST
export const resetPasswordMutationOptions = () =>
  mutationOptions({
    mutationKey: authMutationKeys.resetPassword(),
    mutationFn: (input: ResetPasswordInput) =>
      postAuthEndpoint<{ status: boolean }>("/reset-password", {
        token: input.token,
        newPassword: input.newPassword,
      }),
  });
