import { auth } from "@stratum-index/auth";
import { SignUpForm } from "@stratum-index/ui/auth/sign-up-form";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function SignUpPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (session) {
    redirect("/dashboard");
  }

  return (
    <main className="relative mx-auto flex min-h-[calc(100vh-6rem)] w-full max-w-6xl items-center px-6 pb-22 pt-4">
      <div className="grid w-full gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <section className="rounded-lg border border-border bg-surface p-6 shadow-strong sm:p-8">
          <div className="mb-7 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
              New account
            </p>
            <h1 className="text-3xl font-semibold text-foreground">Create account</h1>
            <p className="text-sm leading-relaxed text-muted">
              Set up your account and start using the platform.
            </p>
          </div>

          <SignUpForm />

          <p className="mt-5 text-sm text-muted">
            Already have an account?{" "}
            <a className="font-semibold text-primary transition-opacity hover:opacity-85" href="/sign-in">
              Sign in
            </a>
          </p>
        </section>

        <section className="hidden rounded-lg border border-border bg-linear-to-br from-surface to-info-50 p-8 shadow-strong lg:block dark:from-surface dark:to-info-100/20">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
            Get started
          </p>
          <h2 className="max-w-md text-4xl font-semibold leading-tight text-foreground">
            Build with a secure account from day one.
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
            Register once, then access protected routes, admin tools, and your personalized workspace.
          </p>
        </section>
      </div>
    </main>
  );
}
