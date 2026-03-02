import { auth } from "@stratum-index/auth";
import { ForgotPasswordForm } from "@stratum-index/ui/auth/forgot-password-form";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function ForgotPasswordPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (session) {
    redirect("/dashboard");
  }

  return (
    <main className="mx-auto flex min-h-[calc(100vh-12rem)] w-full max-w-3xl items-center px-4 pb-16 pt-10 md:px-6">
      <section className="w-full rounded-lg border border-border bg-surface p-6 shadow-strong md:p-8">
        <div className="mb-7 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Recovery</p>
          <h1 className="text-3xl font-semibold text-foreground">Forgot password</h1>
          <p className="text-sm leading-relaxed text-muted">
            Enter your account email to receive a password reset link.
          </p>
        </div>

        <ForgotPasswordForm />

        <p className="mt-5 text-sm text-muted">
          Remembered your password?{" "}
          <a className="font-semibold text-primary transition-opacity hover:opacity-85" href="/sign-in">
            Back to sign in
          </a>
        </p>
      </section>
    </main>
  );
}
