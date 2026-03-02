import { auth } from "@stratum-index/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
    const session = await auth.api.getSession({
        headers: await headers()
    })

  if (!session) {
    redirect("/sign-in");
  }

  const userRole =
    "role" in session.user && typeof session.user.role === "string"
      ? session.user.role
      : null;

  if (userRole !== "admin") {
    redirect("/dashboard");
  }

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-3 px-6 py-10">
      <h1 className="text-2xl font-semibold text-slate-900">
        Welcome Admin {session.user.name}
      </h1>
      <a className="text-sm font-medium text-slate-900 underline" href="/internal/users">
        View all users
      </a>
    </main>
  );
}
