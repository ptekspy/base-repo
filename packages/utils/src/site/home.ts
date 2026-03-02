export const homeHero = {
  eyebrow: "Operational Clarity",
  title: "Ship faster with one secure workspace for your team.",
  description:
    "Placeholder SaaS helps product and operations teams centralize workflows, access controls, and reporting without heavyweight setup.",
  primaryCta: { href: "/sign-up", label: "Start free" },
  secondaryCta: { href: "/features", label: "Explore features" },
} as const;

export const homeSocialProof = {
  title: "Trusted by modern teams",
  logos: ["Northpoint", "SignalWorks", "PineGrid", "AsterCloud", "Orbitlane"] as const,
} as const;

export interface HomeHighlight {
  readonly title: string;
  readonly description: string;
}

export const homeHighlights: readonly HomeHighlight[] = [
  {
    title: "Secure by default",
    description: "Role-aware access and protected internal surfaces for day-to-day operations.",
  },
  {
    title: "Flexible architecture",
    description: "Reusable packages for UI, data access, auth, and query orchestration.",
  },
  {
    title: "Built for velocity",
    description: "A starter that balances quality, clarity, and developer speed.",
  },
];

export const homePrimaryCta = {
  title: "Get your team aligned in one week, not one quarter.",
  description:
    "Use this starter to launch marketing pages, sign-up flows, and internal tooling with a coherent architecture.",
  action: { href: "/sign-up", label: "Create account" },
} as const;

export const homeFeaturePreview = {
  title: "Feature preview",
  description:
    "Explore a sample of the core capabilities included in this starter baseline.",
} as const;
