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
    <main className="mx-auto flex min-h-screen w-full max-w-md items-center px-6 py-12">
      <div className="w-full space-y-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold text-slate-900">Sign in</h1>
          <p className="text-sm text-slate-600">
            Use your email and password to access your dashboard.
          </p>
        </div>

        <SignInForm />

        <p className="text-sm text-slate-600">
          Don&apos;t have an account?{" "}
          <a className="font-medium text-slate-900 underline" href="/sign-up">
            Create one
          </a>
        </p>
      </div>
    </main>
  );
}
