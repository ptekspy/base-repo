"use client";

import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";

import {
  sendVerificationEmailMutationOptions,
  signInEmailMutationOptions,
} from "@stratum-index/query/auth";

import { Button } from "../shared/button";
import { Input } from "../shared/input";
import { Label } from "../shared/label";

const DEFAULT_SIGN_IN_ERROR = "Unable to sign in with those credentials.";

const getMutationErrorMessage = (value: unknown): string | null => {
  if (!value || typeof value !== "object") {
    return null;
  }

  if (
    "error" in value &&
    (value as { error?: { message?: string | null } | null }).error?.message
  ) {
    return (value as { error: { message: string } }).error.message;
  }

  return null;
};

export const SignInForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const signInMutation = useMutation(signInEmailMutationOptions());
  const sendVerificationMutation = useMutation(sendVerificationEmailMutationOptions());

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);
    setStatusMessage(null);

    try {
      const result = await signInMutation.mutateAsync({
        email,
        password,
        callbackURL: "/dashboard",
      });

      const mutationErrorMessage = getMutationErrorMessage(result);
      if (mutationErrorMessage) {
        setErrorMessage(mutationErrorMessage);
        return;
      }

      window.location.assign("/dashboard");
    } catch (error) {
      const message = error instanceof Error ? error.message : null;
      setErrorMessage(message ?? DEFAULT_SIGN_IN_ERROR);
    }
  };

  const canResendVerification =
    email.trim().length > 0 &&
    Boolean(
      errorMessage &&
        (errorMessage.toLowerCase().includes("verify") ||
          errorMessage.includes("EMAIL_NOT_VERIFIED")),
    );

  const handleResendVerification = async () => {
    setErrorMessage(null);
    setStatusMessage(null);

    try {
      await sendVerificationMutation.mutateAsync({
        email: email.trim(),
        callbackURL: "/verify-email",
      });

      setStatusMessage("Verification email sent. Check your inbox.");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to send verification email.";
      setErrorMessage(message);
    }
  };

  return (
    <form className="space-y-5" onSubmit={handleSubmit} data-testid="sign-in-form">
      <div className="space-y-2.5">
        <Label htmlFor="sign-in-email" required>
          Email
        </Label>
        <Input
          id="sign-in-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
          autoComplete="email"
          required
          data-testid="sign-in-email"
        />
      </div>

      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <Label htmlFor="sign-in-password" required>
            Password
          </Label>
          <a
            href="/forgot-password"
            className="text-xs font-medium uppercase tracking-[0.1em] text-info-600 transition-colors hover:text-info-500"
          >
            Forgot password?
          </a>
        </div>
        <Input
          id="sign-in-password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="••••••••"
          autoComplete="current-password"
          required
          data-testid="sign-in-password"
        />
      </div>

      {errorMessage ? (
        <p className="rounded-md border border-error-300 bg-error-50 px-3 py-2 text-sm font-medium text-error-600 dark:border-error-600 dark:bg-error-100/20 dark:text-error-500">
          {errorMessage}
        </p>
      ) : null}

      {statusMessage ? (
        <p className="rounded-md border border-success-300 bg-success-50 px-3 py-2 text-sm font-medium text-success-700 dark:border-success-600 dark:bg-success-100/20 dark:text-success-500">
          {statusMessage}
        </p>
      ) : null}

      {canResendVerification ? (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={handleResendVerification}
          disabled={sendVerificationMutation.isPending}
        >
          {sendVerificationMutation.isPending ? "Sending verification..." : "Resend verification email"}
        </Button>
      ) : null}

      <Button
        className="w-full"
        size="lg"
        type="submit"
        data-testid="sign-in-submit"
        disabled={signInMutation.isPending}
      >
        {signInMutation.isPending ? "Signing in..." : "Sign in"}
      </Button>
    </form>
  );
};
