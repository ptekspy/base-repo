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
    <main className="mx-auto w-full max-w-7xl space-y-6 px-6 pb-18 pt-2">
      <section className="rounded-lg border border-border bg-linear-to-br from-surface to-primary-50 p-6 shadow-strong sm:p-8 dark:from-surface dark:to-primary-100/20">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
          Internal Admin
        </p>
        <h1 className="text-3xl font-semibold text-foreground sm:text-4xl">Users Directory</h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
          Read-only access to Better Auth users with quick email search and paginated navigation.
        </p>
      </section>

      <HydrationBoundary state={dehydrate(queryClient)}>
        <UsersTable initialLimit={INITIAL_LIMIT} initialOffset={0} initialSearch="" />
      </HydrationBoundary>
    </main>
  );
}
