import { auth } from "@stratum-index/auth";
import { siteBrand } from "@stratum-index/utils/site/brand";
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
    <main className="mx-auto flex min-h-[calc(100vh-12rem)] w-full max-w-6xl items-center px-4 pb-16 pt-10 sm:px-6">
      <div className="grid w-full gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <section className="rounded-lg border border-border bg-surface p-6 shadow-strong sm:p-8">
          <div className="mb-7 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">New account</p>
            <h1 className="text-3xl font-semibold text-foreground">Create account</h1>
            <p className="text-sm leading-relaxed text-muted">
              Set up your account and verify your email to access protected routes.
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

        <section className="hidden rounded-lg border border-border bg-linear-to-br from-surface to-info-50 p-8 shadow-strong dark:from-surface dark:to-info-100/20 lg:block">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-muted">Get started</p>
          <h2 className="max-w-md text-4xl font-semibold leading-tight text-foreground">
            Build secure workflows with {siteBrand.productName}.
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
            Verify your email once, then continue with seamless sign-in and protected app experiences.
          </p>
        </section>
      </div>
    </main>
  );
}
