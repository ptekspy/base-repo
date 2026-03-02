import type { ReactNode } from "react";

import { dashboardSidebarLinks } from "@stratum-index/utils/site/sidebar";
import { AppShell } from "@stratum-index/ui/shared/app-shell";

interface DashboardLayoutProps {
  children: ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <AppShell
      heading="Dashboard"
      description="Review account activity, monitor workspace status, and jump into core product flows."
      sidebar={{
        title: "Dashboard",
        links: dashboardSidebarLinks,
        storageKey: "stratum-dashboard-sidebar-collapsed",
      }}
    >
      {children}
    </AppShell>
  );
}
