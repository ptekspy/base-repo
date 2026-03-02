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
    <section className="space-y-5" data-testid="internal-users-page">
      <section className="rounded-lg border border-border bg-surface p-6 shadow-soft">
        <h2 className="text-2xl font-semibold text-foreground">Users Directory</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Manage user access with role controls, ban tools, and secure account removal.
        </p>
      </section>

      <HydrationBoundary state={dehydrate(queryClient)}>
        <UsersTable
          initialLimit={INITIAL_LIMIT}
          initialOffset={0}
          initialSearch=""
          currentUserId={session.user.id}
        />
      </HydrationBoundary>
    </section>
  );
}
