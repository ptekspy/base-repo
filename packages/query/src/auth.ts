import { signIn, signUp } from "@stratum-index/auth/client";
import { mutationOptions } from "@tanstack/react-query";

const baseAuthMutationKey = ["auth"] as const;

export const authMutationKeys = {
  all: baseAuthMutationKey,
  signInEmail: () => [...baseAuthMutationKey, "sign-in", "email"] as const,
  signUpEmail: () => [...baseAuthMutationKey, "sign-up", "email"] as const,
};

export type SignInEmailInput = Parameters<(typeof signIn)["email"]>[0];
export type SignUpEmailInput = Parameters<(typeof signUp)["email"]>[0];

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
