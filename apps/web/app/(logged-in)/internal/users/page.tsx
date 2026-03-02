import { auth } from "@stratum-index/auth";
import { getInternalUsersQueryOptions } from "@stratum-index/query/user";
import { UsersTable } from "@stratum-index/ui/internal/users-table";
import { HydrationBoundary, QueryClient, dehydrate } from "@tanstack/react-query";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

const INITIAL_LIMIT = 10;

export default async function InternalUsersPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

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

  const initialQueryInput = {
    limit: INITIAL_LIMIT,
    offset: 0,
    search: "",
  };

  const queryClient = new QueryClient();
  await queryClient.prefetchQuery(getInternalUsersQueryOptions(initialQueryInput));

  return (
    <main className="mx-auto w-full max-w-7xl space-y-6 px-6 py-10">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold text-slate-900">Internal users</h1>
        <p className="text-sm text-slate-600">
          Read-only view of all registered users in Better Auth.
        </p>
      </div>

      <HydrationBoundary state={dehydrate(queryClient)}>
        <UsersTable initialLimit={INITIAL_LIMIT} initialOffset={0} initialSearch="" />
      </HydrationBoundary>
    </main>
  );
}
