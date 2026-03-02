export interface FooterLink {
  readonly href: string;
  readonly label: string;
}

export interface FooterSection {
  readonly title: string;
  readonly links: readonly FooterLink[];
}

export const footerSections: readonly FooterSection[] = [
  {
    title: "Product",
    links: [
      { href: "/features", label: "Features" },
      { href: "/pricing", label: "Pricing" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/", label: "Overview" },
      { href: "/sign-in", label: "Sign in" },
      { href: "/sign-up", label: "Sign up" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy-policy", label: "Privacy Policy" },
      { href: "/terms-and-conditions", label: "Terms & Conditions" },
      { href: "/cookie-policy", label: "Cookie Policy" },
    ],
  },
];
