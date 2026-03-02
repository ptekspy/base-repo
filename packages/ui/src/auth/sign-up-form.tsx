"use client";

import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";

import { signUpEmailMutationOptions } from "@stratum-index/query/auth";

import { Button } from "../shared/button";
import { Input } from "../shared/input";
import { Label } from "../shared/label";

const DEFAULT_SIGN_UP_ERROR = "Unable to create your account right now.";

const getMutationErrorMessage = (value: unknown): string | null => {
  if (!value || typeof value !== "object") {
    return null;
  }

  if ("error" in value) {
    const error = (value as { error?: { message?: string | null } | null }).error;
    if (error?.message) {
      return error.message;
    }
  }

  return null;
};

export const SignUpForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const signUpMutation = useMutation(signUpEmailMutationOptions());

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);

    try {
      const result = await signUpMutation.mutateAsync({
        name,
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
      setErrorMessage(message ?? DEFAULT_SIGN_UP_ERROR);
    }
  };

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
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
        />
      </div>

      {errorMessage ? (
        <p className="rounded-md border border-error-300 bg-error-50 px-3 py-2 text-sm font-medium text-error-600 dark:border-error-600 dark:bg-error-100/20 dark:text-error-500">
          {errorMessage}
        </p>
      ) : null}

      <Button className="w-full" size="lg" type="submit" disabled={signUpMutation.isPending}>
        {signUpMutation.isPending ? "Creating account..." : "Create account"}
      </Button>
    </form>
  );
};
