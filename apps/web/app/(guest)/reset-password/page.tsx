import { auth } from "@stratum-index/auth";
import { ResetPasswordForm } from "@stratum-index/ui/auth/reset-password-form";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

interface ResetPasswordPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

const getSingleParam = (value: string | string[] | undefined): string | null => {
  if (!value) {
    return null;
  }

  if (Array.isArray(value)) {
    return value[0] ?? null;
  }

  return value;
};

export default async function ResetPasswordPage({ searchParams }: ResetPasswordPageProps) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (session) {
    redirect("/dashboard");
  }

  const params = await searchParams;
  const token = getSingleParam(params.token);

  return (
    <main className="mx-auto flex min-h-[calc(100vh-12rem)] w-full max-w-3xl items-center px-4 pb-16 pt-10 sm:px-6">
      <section className="w-full rounded-lg border border-border bg-surface p-6 shadow-strong sm:p-8">
        <div className="mb-7 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Recovery</p>
          <h1 className="text-3xl font-semibold text-foreground">Reset password</h1>
          <p className="text-sm leading-relaxed text-muted">
            Choose a new password for your account.
          </p>
        </div>

        <ResetPasswordForm token={token} />

        <p className="mt-5 text-sm text-muted">
          Need to sign in instead?{" "}
          <a className="font-semibold text-primary transition-opacity hover:opacity-85" href="/sign-in">
            Go to sign in
          </a>
        </p>
      </section>
    </main>
  );
}
