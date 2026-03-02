import type { ReactNode } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@stratum-index/auth";
import { internalSidebarLinks } from "@stratum-index/utils/site/sidebar";
import { AppShell } from "@stratum-index/ui/shared/app-shell";

interface InternalLayoutProps {
  children: ReactNode;
}

export default async function InternalLayout({ children }: InternalLayoutProps) {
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
    <AppShell
      heading="Internal"
      description="Admin-only operations area for internal tooling and platform oversight."
      sidebar={{
        title: "Internal",
        links: internalSidebarLinks,
        storageKey: "stratum-internal-sidebar-collapsed",
      }}
    >
      {children}
    </AppShell>
  );
}
