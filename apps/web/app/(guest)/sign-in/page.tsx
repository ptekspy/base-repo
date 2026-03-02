import { auth } from "@stratum-index/auth";
import { SignInForm } from "@stratum-index/ui/auth/sign-in-form";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function SignInPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (session) {
    redirect("/dashboard");
  }

  return (
    <main className="relative mx-auto flex min-h-[calc(100vh-6rem)] w-full max-w-6xl items-center px-6 pb-22 pt-4">
      <div className="grid w-full gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="hidden rounded-lg border border-border bg-linear-to-br from-surface to-secondary-50 p-8 shadow-strong lg:block dark:from-surface dark:to-secondary-100/20">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
            Welcome back
          </p>
          <h1 className="max-w-md text-4xl font-semibold leading-tight text-foreground">
            Sign in to manage your workspace and internal tools.
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
            Access dashboard insights, maintain your account, and continue where you left off.
          </p>
        </section>

        <section className="rounded-lg border border-border bg-surface p-6 shadow-strong sm:p-8">
          <div className="mb-7 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
              Account access
            </p>
            <h2 className="text-3xl font-semibold text-foreground">Sign in</h2>
            <p className="text-sm leading-relaxed text-muted">
              Use your email and password to access your dashboard.
            </p>
          </div>

          <SignInForm />

          <p className="mt-5 text-sm text-muted">
            Don&apos;t have an account?{" "}
            <a className="font-semibold text-primary transition-opacity hover:opacity-85" href="/sign-up">
              Create one
            </a>
          </p>
        </section>
      </div>
    </main>
  );
}
