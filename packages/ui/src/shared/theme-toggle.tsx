"use client";

import { useEffect, useState } from "react";

type ThemeMode = "light" | "dark";

const STORAGE_KEY = "stratum-theme";
const COOKIE_KEY = "stratum-theme";
const COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 365;

const applyTheme = (theme: ThemeMode): void => {
  const root = document.documentElement;

  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;
};

const persistTheme = (theme: ThemeMode): void => {
  window.localStorage.setItem(STORAGE_KEY, theme);
  document.cookie = `${COOKIE_KEY}=${theme}; path=/; max-age=${COOKIE_MAX_AGE_SECONDS}; samesite=lax`;
};

const getSystemTheme = (): ThemeMode => {
  if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
    return "dark";
  }

  return "light";
};

const getInitialTheme = (): ThemeMode => {
  if (typeof window === "undefined") {
    return "light";
  }

  const storedTheme = window.localStorage.getItem(STORAGE_KEY);
  if (storedTheme === "dark" || storedTheme === "light") {
    return storedTheme;
  }

  return getSystemTheme();
};

export const ThemeToggle = () => {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);

  useEffect(() => {
    applyTheme(theme);
    persistTheme(theme);
  }, [theme]);

  const toggleTheme = () => {
    const nextMode: ThemeMode = theme === "dark" ? "light" : "dark";
    setTheme(nextMode);
  };

  return (
    <button
      type="button"
      aria-label="Toggle color theme"
      aria-pressed={theme === "dark"}
      data-testid="theme-toggle"
      onClick={toggleTheme}
      className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-muted shadow-soft transition-colors hover:bg-surface-2 hover:text-foreground"
    >
      <span className="inline-flex h-2.5 w-2.5 rounded-full bg-info-500" aria-hidden="true" />
      {theme === "dark" ? "Dark" : "Light"}
    </button>
  );
};
