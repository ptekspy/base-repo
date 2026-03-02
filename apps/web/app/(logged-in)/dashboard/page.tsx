import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@stratum-index/auth";

const dashboardCards = [
  {
    title: "Active Sessions",
    value: "12",
    description: "Authenticated sessions in the last 24 hours.",
  },
  {
    title: "Verified Accounts",
    value: "94%",
    description: "Users with verified email access enabled.",
  },
  {
    title: "Internal Alerts",
    value: "3",
    description: "Operational notices requiring admin review.",
  },
] as const;

export default async function DashboardPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/sign-in");
  }

  return (
    <section className="space-y-5" data-testid="dashboard-page">
      <div className="grid gap-4 md:grid-cols-3">
        {dashboardCards.map((card) => (
          <article key={card.title} className="rounded-lg border border-border bg-surface p-5 shadow-soft">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">{card.title}</p>
            <p className="mt-3 text-3xl font-semibold text-foreground">{card.value}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">{card.description}</p>
          </article>
        ))}
      </div>

      <section className="rounded-lg border border-border bg-surface p-6 shadow-soft">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">Signed in as</p>
        <h2 className="mt-2 text-2xl font-semibold text-foreground">
          {session.user.name ?? session.user.email}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Use the left sidebar to navigate dashboard sections or jump to public marketing pages.
        </p>
      </section>
    </section>
  );
}
