export interface PricingTier {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly monthlyPrice: string;
  readonly yearlyPrice: string;
  readonly highlighted?: boolean;
  readonly cta: {
    readonly href: string;
    readonly label: string;
  };
  readonly features: readonly string[];
}

export const pricingPageContent = {
  eyebrow: "Simple plans",
  title: "Pricing",
  description:
    "Choose a plan that matches your stage. Upgrade as your workflows, team size, and requirements evolve.",
  monthlySuffix: "/month",
  yearlySuffix: "/month billed yearly",
} as const;

export const pricingTiers: readonly PricingTier[] = [
  {
    id: "starter",
    name: "Starter",
    description: "For teams validating workflows and onboarding their first members.",
    monthlyPrice: "$19",
    yearlyPrice: "$15",
    cta: { href: "/sign-up", label: "Start Starter" },
    features: [
      "Up to 5 team members",
      "Email/password auth",
      "Dashboard and internal templates",
      "Community support",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    description: "For growing teams standardizing internal operations and access control.",
    monthlyPrice: "$79",
    yearlyPrice: "$63",
    highlighted: true,
    cta: { href: "/sign-up", label: "Start Growth" },
    features: [
      "Up to 30 team members",
      "Admin internal surfaces",
      "Priority email support",
      "Advanced environment presets",
      "Audit-oriented auth flows",
    ],
  },
  {
    id: "scale",
    name: "Scale",
    description: "For organizations requiring deeper governance and implementation support.",
    monthlyPrice: "$199",
    yearlyPrice: "$159",
    cta: { href: "/contact", label: "Talk to sales" },
    features: [
      "Unlimited team members",
      "Dedicated onboarding support",
      "Architecture consultation",
      "SLA-backed response targets",
      "Custom implementation planning",
    ],
  },
] as const;
