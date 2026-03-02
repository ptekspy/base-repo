"use client";

import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";

import {
  sendVerificationEmailMutationOptions,
  signUpEmailMutationOptions,
} from "@stratum-index/query/auth";

import { Button } from "../shared/button";
import { Input } from "../shared/input";
import { Label } from "../shared/label";

const DEFAULT_SIGN_UP_ERROR = "Unable to create your account right now.";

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

export const SignUpForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const signUpMutation = useMutation(signUpEmailMutationOptions());
  const sendVerificationMutation = useMutation(sendVerificationEmailMutationOptions());

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);
    setStatusMessage(null);

    try {
      const result = await signUpMutation.mutateAsync({
        name,
        email,
        password,
        callbackURL: "/verify-email",
      });

      const mutationErrorMessage = getMutationErrorMessage(result);
      if (mutationErrorMessage) {
        setErrorMessage(mutationErrorMessage);
        return;
      }

      setStatusMessage(
        "Account created. Check your inbox for a verification email before signing in.",
      );
    } catch (error) {
      const message = error instanceof Error ? error.message : null;
      setErrorMessage(message ?? DEFAULT_SIGN_UP_ERROR);
    }
  };

  const handleResendVerification = async () => {
    setErrorMessage(null);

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
    <form className="space-y-5" onSubmit={handleSubmit} data-testid="sign-up-form">
      <div className="space-y-2.5">
        <Label htmlFor="sign-up-name" required>
          Name
        </Label>
        <Input
          id="sign-up-name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Your name"
          autoComplete="name"
          required
          data-testid="sign-up-name"
        />
      </div>

      <div className="space-y-2.5">
        <Label htmlFor="sign-up-email" required>
          Email
        </Label>
        <Input
          id="sign-up-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
          autoComplete="email"
          required
          data-testid="sign-up-email"
        />
      </div>

      <div className="space-y-2.5">
        <Label htmlFor="sign-up-password" required>
          Password
        </Label>
        <Input
          id="sign-up-password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="At least 8 characters"
          autoComplete="new-password"
          minLength={8}
          required
          data-testid="sign-up-password"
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

      {statusMessage && email.trim().length > 0 ? (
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
        data-testid="sign-up-submit"
        disabled={signUpMutation.isPending}
      >
        {signUpMutation.isPending ? "Creating account..." : "Create account"}
      </Button>
    </form>
  );
};
