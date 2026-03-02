import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@stratum-index/auth";

const internalCards = [
  {
    title: "User Directory",
    description: "Inspect user accounts and role flags in the internal users table.",
    href: "/internal/users",
    actionLabel: "Open users",
  },
  {
    title: "Access Controls",
    description: "Review role assignments and internal authorization posture.",
    href: "/dashboard",
    actionLabel: "Back to dashboard",
  },
] as const;

export default async function InternalPage() {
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

  return (
    <section className="grid gap-4 lg:grid-cols-2" data-testid="internal-page">
      {internalCards.map((card) => (
        <article key={card.title} className="rounded-lg border border-border bg-surface p-6 shadow-soft">
          <h2 className="text-xl font-semibold text-foreground">{card.title}</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">{card.description}</p>
          <a
            href={card.href}
            className="mt-5 inline-flex rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-600"
          >
            {card.actionLabel}
          </a>
        </article>
      ))}
    </section>
  );
}
