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
    <main className="mx-auto flex min-h-screen w-full max-w-md items-center px-6 py-12">
      <div className="w-full space-y-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold text-slate-900">Create account</h1>
          <p className="text-sm text-slate-600">
            Sign up to access your dashboard and internal tools.
          </p>
        </div>

        <SignUpForm />

        <p className="text-sm text-slate-600">
          Already have an account?{" "}
          <a className="font-medium text-slate-900 underline" href="/sign-in">
            Sign in
          </a>
        </p>
      </div>
    </main>
  );
}
