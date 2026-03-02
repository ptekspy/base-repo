import type { ReactNode } from "react";

import type { SidebarLink } from "@stratum-index/utils/site/sidebar";

import { AppSidebar, SidebarProvider, SidebarTrigger } from "./app-sidebar";

interface AppShellProps {
  sidebar: {
    title: string;
    links: readonly SidebarLink[];
    storageKey: string;
  };
  heading: string;
  description: string;
  children: ReactNode;
}

export const AppShell = ({ sidebar, heading, description, children }: AppShellProps) => {
  return (
    <div className="mx-auto w-full max-w-7xl pb-16">
      <SidebarProvider storageKey={sidebar.storageKey}>
        <div className="md:grid md:grid-cols-[auto_minmax(0,1fr)] md:items-start md:gap-6">
          <AppSidebar links={sidebar.links} title={sidebar.title} />
          <div className="min-w-0 space-y-5 px-4 md:px-0 md:pr-4 pt-4">
            <section className="rounded-lg border border-border bg-linear-to-br from-surface to-primary-50 p-6 shadow-soft dark:from-surface dark:to-primary-100/20">
              <div className="mb-3 flex items-center gap-3">
                <SidebarTrigger className="hidden md:inline-flex" />
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">Workspace</p>
              </div>
              <h1 className="text-3xl font-semibold text-foreground md:text-4xl">{heading}</h1>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted md:text-base">{description}</p>
            </section>

            <main className="min-w-0">{children}</main>
          </div>
        </div>
      </SidebarProvider>
    </div>
  );
};
