"use client";

import { useMemo, useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";

import { resetPasswordMutationOptions } from "@stratum-index/query/auth";

import { Button } from "../shared/button";
import { Input } from "../shared/input";
import { Label } from "../shared/label";

interface ResetPasswordFormProps {
  token: string | null;
}

export const ResetPasswordForm = ({ token }: ResetPasswordFormProps) => {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const resetPasswordMutation = useMutation(resetPasswordMutationOptions());

  const tokenErrorMessage = useMemo(() => {
    if (token && token.trim().length > 0) {
      return null;
    }

    return "Missing or invalid reset token.";
  }, [token]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);
    setStatusMessage(null);

    if (tokenErrorMessage) {
      setErrorMessage(tokenErrorMessage);
      return;
    }

    if (newPassword !== confirmPassword) {
      setErrorMessage("Passwords do not match.");
      return;
    }

    try {
      await resetPasswordMutation.mutateAsync({
        token: token!,
        newPassword,
      });

      setStatusMessage("Password updated. You can now sign in.");
      setNewPassword("");
      setConfirmPassword("");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to reset password.";
      setErrorMessage(message);
    }
  };

  return (
    <form className="space-y-5" onSubmit={handleSubmit} data-testid="reset-password-form">
      <div className="space-y-2.5">
        <Label htmlFor="reset-password-new" required>
          New password
        </Label>
        <Input
          id="reset-password-new"
          type="password"
          value={newPassword}
          onChange={(event) => setNewPassword(event.target.value)}
          placeholder="At least 8 characters"
          autoComplete="new-password"
          minLength={8}
          required
          data-testid="reset-password-new"
        />
      </div>

      <div className="space-y-2.5">
        <Label htmlFor="reset-password-confirm" required>
          Confirm password
        </Label>
        <Input
          id="reset-password-confirm"
          type="password"
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
          placeholder="Repeat new password"
          autoComplete="new-password"
          minLength={8}
          required
          data-testid="reset-password-confirm"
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
        data-testid="reset-password-submit"
        disabled={resetPasswordMutation.isPending}
      >
        {resetPasswordMutation.isPending ? "Updating password..." : "Update password"}
      </Button>
    </form>
  );
};
