export interface MarketingFeature {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly iconName: string;
}

export const featuresPageContent = {
  eyebrow: "Platform capabilities",
  title: "Features",
  description:
    "A flexible baseline for public SaaS surfaces, protected app routes, and role-aware internal tooling.",
} as const;

export const marketingFeatures: readonly MarketingFeature[] = [
  {
    id: "unified-auth",
    title: "Unified authentication",
    description: "Email/password authentication with verification, recovery, and admin capabilities.",
    iconName: "ShieldCheck",
  },
  {
    id: "protected-routes",
    title: "Protected route groups",
    description: "Guarded dashboards and internal-only routes with role-aware access control.",
    iconName: "Lock",
  },
  {
    id: "query-layer",
    title: "Typed query layer",
    description: "Shared query and mutation wrappers for consistent data loading and updates.",
    iconName: "Database",
  },
  {
    id: "design-tokens",
    title: "Theme token system",
    description: "Tailwind v4 semantic tokens with app-level overrides for colors, radius, and spacing.",
    iconName: "Palette",
  },
  {
    id: "admin-surface",
    title: "Admin user directory",
    description: "Read-only user listing with prefetching, search, and pagination for operations teams.",
    iconName: "Users",
  },
  {
    id: "responsive-shell",
    title: "Responsive app shell",
    description: "Global nav/footer and collapsible sidebars for desktop and mobile workflows.",
    iconName: "PanelLeft",
  },
  {
    id: "test-ready",
    title: "Test-ready foundation",
    description: "Vitest and Playwright coverage across marketing routes, auth flows, and protected UI.",
    iconName: "FlaskConical",
  },
  {
    id: "monorepo-first",
    title: "Monorepo-first architecture",
    description: "Explicit package interfaces with strict layering and reusable domain boundaries.",
    iconName: "Layers",
  },
] as const;
