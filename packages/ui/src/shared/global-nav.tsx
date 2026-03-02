import { ThemeToggle } from "./theme-toggle";

interface GlobalNavProps {
  siteName?: string;
}

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/sign-in", label: "Sign In" },
  { href: "/sign-up", label: "Sign Up" },
  { href: "/internal/users", label: "Users" },
];

export const GlobalNav = ({ siteName = "Placeholder Site" }: GlobalNavProps) => {
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3 rounded-lg border border-border bg-surface/90 px-4 py-3 shadow-soft backdrop-blur-md sm:px-5">
        <a href="/" className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-info-500" aria-hidden="true" />
          <span className="text-sm font-semibold tracking-[0.08em] text-foreground sm:text-base">
            {siteName}
          </span>
        </a>

        <div className="flex items-center gap-2 sm:gap-4">
          <nav className="flex items-center gap-1 overflow-x-auto pr-1 sm:gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-sm px-2 py-2 text-[10px] font-medium uppercase tracking-[0.12em] text-muted transition-colors hover:bg-surface-2 hover:text-foreground sm:px-3 sm:text-xs"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};
