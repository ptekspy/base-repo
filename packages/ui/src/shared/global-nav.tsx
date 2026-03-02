"use client";

import { useState } from "react";
import { useMutation } from "@tanstack/react-query";

import { cn } from "@stratum-index/lib/className/cn";
import {
  adminMenuLinks,
  publicNavLinks,
  signedOutNavLinks,
  userMenuLinks,
} from "@stratum-index/utils/site/navigation";
import { signOutMutationOptions } from "@stratum-index/query/auth";

import { Button } from "./button";
import { ThemeToggle } from "./theme-toggle";

export interface GlobalNavAuthState {
  readonly isSignedIn: boolean;
  readonly isAdmin: boolean;
  readonly userName: string | null;
}

interface GlobalNavProps {
  siteName?: string;
  authState: GlobalNavAuthState;
}

export const GlobalNav = ({ siteName = "Placeholder SaaS", authState }: GlobalNavProps) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [signOutError, setSignOutError] = useState<string | null>(null);

  const signOutMutation = useMutation(signOutMutationOptions());

  const closeMenus = () => {
    setMobileOpen(false);
    setUserMenuOpen(false);
  };

  const handleSignOut = async () => {
    setSignOutError(null);

    try {
      await signOutMutation.mutateAsync();
      window.location.assign("/sign-in");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Sign out failed.";
      setSignOutError(message);
    }
  };

  const authedLinks = authState.isAdmin
    ? [...userMenuLinks, ...adminMenuLinks]
    : [...userMenuLinks];

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-surface/90 px-4 py-3 backdrop-blur-md md:px-6">
      <div className="mx-auto flex w-full max-w-7xl items-center gap-4">
        <a href="/" className="inline-flex items-center gap-2">
          <span className="inline-flex h-2.5 w-2.5 rounded-full bg-primary" aria-hidden="true" />
          <span className="text-sm font-semibold tracking-[0.08em] text-foreground md:text-base">
            {siteName}
          </span>
        </a>

        <nav className="ml-auto hidden items-center gap-1 md:flex">
          {publicNavLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto hidden items-center gap-2 md:flex">
          <ThemeToggle />

          {!authState.isSignedIn ? (
            <>
              {signedOutNavLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "rounded-md px-3 py-2 text-sm font-semibold transition-colors",
                    link.href === "/sign-up"
                      ? "bg-primary text-primary-foreground hover:bg-primary-600"
                      : "text-muted hover:bg-surface-2 hover:text-foreground",
                  )}
                >
                  {link.label}
                </a>
              ))}
            </>
          ) : (
            <div className="relative">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                aria-label="Open account menu"
                aria-haspopup="menu"
                aria-expanded={userMenuOpen}
                onClick={() => setUserMenuOpen((value) => !value)}
                data-testid="user-menu-toggle"
              >
                {authState.userName ?? "Account"}
              </Button>

              {userMenuOpen ? (
                <div
                  role="menu"
                  className="absolute right-0 top-12 z-50 min-w-48 rounded-md border border-border bg-surface p-2 shadow-strong"
                >
                  {authedLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      role="menuitem"
                      onClick={closeMenus}
                      className="block rounded-sm px-3 py-2 text-sm text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  ))}
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    role="menuitem"
                    onClick={handleSignOut}
                    data-testid="nav-sign-out"
                    className="mt-1 w-full justify-start text-error-600 hover:bg-error-50 hover:text-error-600 dark:text-error-500 dark:hover:bg-error-100/20 dark:hover:text-error-500"
                  >
                    {signOutMutation.isPending ? "Signing out..." : "Sign out"}
                  </Button>
                </div>
              ) : null}
            </div>
          )}
        </div>

        <div className="ml-auto flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <Button
            type="button"
            variant="secondary"
            size="sm"
            aria-label="Open main menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-global-nav"
            onClick={() => setMobileOpen((value) => !value)}
            data-testid="mobile-nav-toggle"
          >
            Menu
          </Button>
        </div>
      </div>

      <div
        id="mobile-global-nav"
        data-testid="mobile-nav-panel"
        className={cn(
          "mx-auto mt-3 w-full max-w-7xl overflow-hidden rounded-lg border border-border bg-surface p-3 shadow-soft md:hidden",
          mobileOpen ? "block" : "hidden",
        )}
      >
        <nav className="space-y-1">
          {publicNavLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenus}
              className="block rounded-sm px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
            >
              {link.label}
            </a>
          ))}

          {!authState.isSignedIn ? (
            signedOutNavLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenus}
                className={cn(
                  "block rounded-sm px-3 py-2 text-sm font-semibold transition-colors",
                  link.href === "/sign-up"
                    ? "bg-primary text-primary-foreground hover:bg-primary-600"
                    : "text-muted hover:bg-surface-2 hover:text-foreground",
                )}
              >
                {link.label}
              </a>
            ))
          ) : (
            <>
              {authedLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeMenus}
                  className="block rounded-sm px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
                >
                  {link.label}
                </a>
              ))}
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={handleSignOut}
                data-testid="mobile-nav-sign-out"
                className="mt-1 w-full justify-start text-error-600 hover:bg-error-50 hover:text-error-600 dark:text-error-500 dark:hover:bg-error-100/20 dark:hover:text-error-500"
              >
                {signOutMutation.isPending ? "Signing out..." : "Sign out"}
              </Button>
            </>
          )}
        </nav>

        {signOutError ? (
          <p className="mt-3 rounded-sm border border-error-300 bg-error-50 px-3 py-2 text-xs text-error-600 dark:border-error-600 dark:bg-error-100/20 dark:text-error-500">
            {signOutError}
          </p>
        ) : null}
      </div>
    </header>
  );
};
