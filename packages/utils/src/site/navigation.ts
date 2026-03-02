export interface NavLink {
  readonly href: string;
  readonly label: string;
}

export const publicNavLinks: readonly NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/features", label: "Features" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
];

export const signedOutNavLinks: readonly NavLink[] = [
  { href: "/sign-in", label: "Sign in" },
  { href: "/sign-up", label: "Sign up" },
];

export const userMenuLinks: readonly NavLink[] = [
  { href: "/dashboard", label: "Dashboard" },
];

export const adminMenuLinks: readonly NavLink[] = [
  { href: "/internal", label: "Internal" },
  { href: "/internal/users", label: "Users" },
];
