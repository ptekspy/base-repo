import { auth } from "@stratum-index/auth";
import { siteBrand } from "@stratum-index/utils/site/brand";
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
    <main className="mx-auto flex min-h-[calc(100vh-12rem)] w-full max-w-6xl items-center px-4 pb-16 pt-10 md:px-6">
      <div className="grid w-full gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="hidden rounded-lg border border-border bg-linear-to-br from-surface to-secondary-50 p-8 shadow-strong dark:from-surface dark:to-secondary-100/20 lg:block">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-muted">Welcome back</p>
          <h1 className="max-w-md text-4xl font-semibold leading-tight text-foreground">
            Sign in to continue with {siteBrand.productName}.
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
            Access your dashboard, internal operations surface, and authenticated product tools.
          </p>
        </section>

        <section className="rounded-lg border border-border bg-surface p-6 shadow-strong md:p-8">
          <div className="mb-7 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Account access</p>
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
