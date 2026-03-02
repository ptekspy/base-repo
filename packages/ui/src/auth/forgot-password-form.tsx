"use client";

import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";

import { requestPasswordResetMutationOptions } from "@stratum-index/query/auth";

import { Button } from "../shared/button";
import { Input } from "../shared/input";
import { Label } from "../shared/label";

export const ForgotPasswordForm = () => {
  const [email, setEmail] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const requestResetMutation = useMutation(requestPasswordResetMutationOptions());

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);
    setStatusMessage(null);

    try {
      const result = await requestResetMutation.mutateAsync({
        email,
        redirectTo: "/reset-password",
      });

      setStatusMessage(result.message);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to send reset email.";
      setErrorMessage(message);
    }
  };

  return (
    <form className="space-y-5" onSubmit={handleSubmit} data-testid="forgot-password-form">
      <div className="space-y-2.5">
        <Label htmlFor="forgot-password-email" required>
          Email
        </Label>
        <Input
          id="forgot-password-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
          autoComplete="email"
          required
          data-testid="forgot-password-email"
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

      <Button
        className="w-full"
        size="lg"
        type="submit"
        data-testid="forgot-password-submit"
        disabled={requestResetMutation.isPending}
      >
        {requestResetMutation.isPending ? "Sending reset link..." : "Send reset link"}
      </Button>
    </form>
  );
};
