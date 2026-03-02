"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { cn } from "@stratum-index/lib/className/cn";
import type { SidebarLink } from "@stratum-index/utils/site/sidebar";

import { Button } from "./button";

interface SidebarProviderProps {
  storageKey: string;
  children: ReactNode;
}

interface SidebarContextValue {
  collapsed: boolean;
  mobileOpen: boolean;
  isMobileViewport: boolean;
  setMobileOpen: (open: boolean) => void;
  toggleSidebar: () => void;
}

interface AppSidebarProps {
  links: readonly SidebarLink[];
  title: string;
}

const SidebarContext = createContext<SidebarContextValue | null>(null);
const MOBILE_VIEWPORT_QUERY = "(max-width: 767px)";

const resolveIconLabel = (iconName: string): string => {
  if (!iconName) {
    return "•";
  }

  return iconName.slice(0, 1).toUpperCase();
};

const getInitialCollapsedState = (storageKey: string): boolean => {
  if (typeof window === "undefined") {
    return false;
  }

  return window.localStorage.getItem(storageKey) === "true";
};

const getInitialMobileViewport = (): boolean => {
  if (typeof window === "undefined") {
    return false;
  }

  return window.matchMedia(MOBILE_VIEWPORT_QUERY).matches;
};

export const SidebarProvider = ({ storageKey, children }: SidebarProviderProps) => {
  const [collapsed, setCollapsed] = useState(() => getInitialCollapsedState(storageKey));
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMobileViewport, setIsMobileViewport] = useState(getInitialMobileViewport);

  useEffect(() => {
    window.localStorage.setItem(storageKey, String(collapsed));
  }, [collapsed, storageKey]);

  useEffect(() => {
    const mediaQuery = window.matchMedia(MOBILE_VIEWPORT_QUERY);

    const syncViewport = () => {
      const isMobile = mediaQuery.matches;
      setIsMobileViewport(isMobile);

      if (!isMobile) {
        setMobileOpen(false);
      }
    };

    syncViewport();
    mediaQuery.addEventListener("change", syncViewport);

    return () => {
      mediaQuery.removeEventListener("change", syncViewport);
    };
  }, []);

  const toggleSidebar = useCallback(() => {
    if (isMobileViewport) {
      setMobileOpen((value) => !value);
      return;
    }

    setCollapsed((value) => !value);
  }, [isMobileViewport]);

  const value = useMemo(
    () => ({
      collapsed,
      mobileOpen,
      isMobileViewport,
      setMobileOpen,
      toggleSidebar,
    }),
    [collapsed, mobileOpen, isMobileViewport, toggleSidebar],
  );

  return <SidebarContext.Provider value={value}>{children}</SidebarContext.Provider>;
};

const useSidebar = (): SidebarContextValue => {
  const context = useContext(SidebarContext);
  if (!context) {
    throw new Error("Sidebar components must be used within SidebarProvider.");
  }

  return context;
};

interface SidebarTriggerProps {
  className?: string;
}

export const SidebarTrigger = ({ className }: SidebarTriggerProps) => {
  const { collapsed, isMobileViewport, mobileOpen, toggleSidebar } = useSidebar();
  const label = isMobileViewport
    ? (mobileOpen ? "Close menu" : "Open menu")
    : (collapsed ? "Expand sidebar" : "Collapse sidebar");

  return (
    <Button
      type="button"
      variant="secondary"
      size="sm"
      onClick={toggleSidebar}
      aria-label={label}
      aria-expanded={isMobileViewport ? mobileOpen : !collapsed}
      className={className}
    >
      {isMobileViewport ? "Menu" : collapsed ? ">" : "<"}
    </Button>
  );
};

export const AppSidebar = ({ links, title }: AppSidebarProps) => {
  const { collapsed, mobileOpen, setMobileOpen, toggleSidebar } = useSidebar();

  const closeMobile = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <div className="sticky top-20 z-30 mb-3 flex items-center justify-between gap-3 rounded-lg border border-border bg-surface p-3 shadow-soft md:hidden">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">{title}</p>
        <Button
          type="button"
          variant="secondary"
          size="sm"
          aria-expanded={mobileOpen}
          aria-controls="mobile-sidebar-panel"
          data-testid="sidebar-mobile-toggle"
          onClick={toggleSidebar}
        >
          Menu
        </Button>
      </div>

      {mobileOpen ? (
        <div
          className="fixed inset-0 z-40 bg-background/65 backdrop-blur-xs md:hidden"
          onClick={closeMobile}
          aria-hidden="true"
        />
      ) : null}

      <aside
        id="mobile-sidebar-panel"
        data-testid="sidebar-panel"
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-72 border-r border-border bg-surface p-4 shadow-strong transition-transform duration-200 md:hidden",
          mobileOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex items-center justify-between gap-2 border-b border-border pb-4">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">{title}</p>
          <Button type="button" variant="ghost" size="sm" onClick={closeMobile}>
            Close
          </Button>
        </div>

        <nav className="mt-4 space-y-2">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMobile}
              className="flex items-center gap-3 rounded-md border border-transparent px-3 py-2 text-sm font-medium text-muted transition-colors hover:border-border hover:bg-surface-2 hover:text-foreground"
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-sm bg-surface-2 text-[10px] font-semibold text-foreground">
                {resolveIconLabel(link.iconName)}
              </span>
              <span>{link.label}</span>
            </a>
          ))}
        </nav>
      </aside>

      <aside
        data-testid="sidebar-desktop"
        data-collapsed={collapsed ? "true" : "false"}
        className={cn(
          "sticky hidden h-[calc(100vh-6rem)] self-start overflow-hidden border border-border bg-surface shadow-soft md:flex md:flex-col",
          collapsed ? "w-20" : "w-72",
        )}
      >
        <div className="flex items-center justify-between gap-2 border-b border-border px-3 py-3">
          <p
            className={cn(
              "text-xs font-semibold uppercase tracking-[0.12em] text-muted",
              collapsed ? "sr-only" : "",
            )}
          >
            {title}
          </p>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            data-testid="sidebar-collapse-toggle"
            onClick={toggleSidebar}
          >
            {collapsed ? ">" : "<"}
          </Button>
        </div>

        <nav className="flex-1 space-y-2 overflow-y-auto p-3">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center rounded-md border border-transparent px-2 py-2 text-sm font-medium text-muted transition-colors hover:border-border hover:bg-surface-2 hover:text-foreground",
                collapsed ? "justify-center" : "gap-3 px-3",
              )}
            >
              <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-sm bg-surface-2 text-[10px] font-semibold text-foreground">
                {resolveIconLabel(link.iconName)}
              </span>
              <span className={cn(collapsed ? "sr-only" : "")}>{link.label}</span>
            </a>
          ))}
        </nav>
      </aside>
    </>
  );
};
