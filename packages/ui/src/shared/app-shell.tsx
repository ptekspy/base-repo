import type { ReactNode } from "react";

import type { SidebarLink } from "@stratum-index/utils/site/sidebar";

import { AppSidebar } from "./app-sidebar";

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
    <div className="mx-auto w-full max-w-7xl px-4 pb-16 pt-4 sm:px-6">
      <div className="md:grid md:grid-cols-[auto_minmax(0,1fr)] md:items-start md:gap-6">
        <AppSidebar links={sidebar.links} title={sidebar.title} storageKey={sidebar.storageKey} />
        <div className="min-w-0 space-y-5">
          <section className="rounded-lg border border-border bg-linear-to-br from-surface to-primary-50 p-6 shadow-soft dark:from-surface dark:to-primary-100/20">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-muted">Workspace</p>
            <h1 className="text-3xl font-semibold text-foreground sm:text-4xl">{heading}</h1>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">{description}</p>
          </section>

          <main className="min-w-0">{children}</main>
        </div>
      </div>
    </div>
  );
};
