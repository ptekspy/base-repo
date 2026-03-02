import { auth } from "@stratum-index/auth";
import { headers } from "next/headers";

interface VerifyEmailPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

type VerifyState =
  | { status: "idle-success"; message: string }
  | { status: "error"; message: string }
  | { status: "success"; message: string };

const getSingleParam = (value: string | string[] | undefined): string | null => {
  if (!value) {
    return null;
  }

  if (Array.isArray(value)) {
    return value[0] ?? null;
  }

  return value;
};

const parseErrorMessage = (error: unknown): string => {
  if (error instanceof Error) {
    return error.message;
  }

  return "Unable to verify email.";
};

export default async function VerifyEmailPage({ searchParams }: VerifyEmailPageProps) {
  const params = await searchParams;

  const token = getSingleParam(params.token);
  const errorParam = getSingleParam(params.error);

  let verifyState: VerifyState;

  if (errorParam) {
    verifyState = {
      status: "error",
      message: `Verification failed: ${errorParam}`,
    };
  } else if (!token) {
    verifyState = {
      status: "idle-success",
      message: "Email verified successfully.",
    };
  } else {
    try {
      await auth.api.verifyEmail({
        headers: await headers(),
        query: {
          token,
        },
      });

      verifyState = {
        status: "success",
        message: "Email verified successfully.",
      };
    } catch (error) {
      const message = parseErrorMessage(error);
      const normalized = message.toLowerCase();

      if (normalized.includes("already") && normalized.includes("verified")) {
        verifyState = {
          status: "success",
          message: "Email is already verified.",
        };
      } else {
        verifyState = {
          status: "error",
          message,
        };
      }
    }
  }

  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const ctaHref = session ? "/dashboard" : "/sign-in";
  const ctaLabel = session ? "Continue to dashboard" : "Go to sign in";

  return (
    <main className="mx-auto flex min-h-[calc(100vh-12rem)] w-full max-w-3xl items-center px-4 pb-16 pt-10 md:px-6">
      <section className="w-full rounded-lg border border-border bg-surface p-6 shadow-strong md:p-8" data-testid="verify-email-page">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Email verification</p>
        <h1 className="mt-3 text-3xl font-semibold text-foreground">Verify email</h1>

        <p
          className={`mt-5 rounded-md border px-3 py-2 text-sm font-medium ${
            verifyState.status === "success" || verifyState.status === "idle-success"
              ? "border-success-300 bg-success-50 text-success-700 dark:border-success-600 dark:bg-success-100/20 dark:text-success-500"
              : "border-error-300 bg-error-50 text-error-600 dark:border-error-600 dark:bg-error-100/20 dark:text-error-500"
          }`}
        >
          {verifyState.message}
        </p>

        <a
          href={ctaHref}
          className="mt-6 inline-flex rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-600"
        >
          {ctaLabel}
        </a>
      </section>
    </main>
  );
}
