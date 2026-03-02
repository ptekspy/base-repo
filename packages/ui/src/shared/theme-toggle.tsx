"use client";

import { useEffect } from "react";

type ThemeMode = "light" | "dark";

const STORAGE_KEY = "stratum-theme";

const applyTheme = (theme: ThemeMode): void => {
  const root = document.documentElement;

  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;
};

const getSystemTheme = (): ThemeMode => {
  if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
    return "dark";
  }

  return "light";
};

export const ThemeToggle = () => {
  useEffect(() => {
    const storedTheme = window.localStorage.getItem(STORAGE_KEY);
    const nextMode = storedTheme === "dark" || storedTheme === "light"
      ? storedTheme
      : getSystemTheme();

    applyTheme(nextMode);
    window.localStorage.setItem(STORAGE_KEY, nextMode);
  }, []);

  const toggleTheme = () => {
    const isDark = document.documentElement.classList.contains("dark");
    const nextMode: ThemeMode = isDark ? "light" : "dark";

    applyTheme(nextMode);
    window.localStorage.setItem(STORAGE_KEY, nextMode);
  };

  return (
    <button
      type="button"
      aria-label="Toggle color theme"
      onClick={toggleTheme}
      className="inline-flex items-center gap-2 rounded-sm border border-border bg-surface px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted shadow-soft transition-all duration-200 hover:translate-y-[-1px] hover:text-foreground"
    >
      <span className="h-2.5 w-2.5 rounded-full bg-info-500" aria-hidden="true" />
      Theme
    </button>
  );
};
