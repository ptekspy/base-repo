export interface SidebarLink {
  readonly href: string;
  readonly label: string;
  readonly iconName: string;
}

export const dashboardSidebarLinks: readonly SidebarLink[] = [
  { href: "/dashboard", label: "Dashboard", iconName: "LayoutDashboard" },
  { href: "/features", label: "Features", iconName: "Sparkles" },
  { href: "/pricing", label: "Pricing", iconName: "ReceiptText" },
];

export const internalSidebarLinks: readonly SidebarLink[] = [
  { href: "/internal", label: "Overview", iconName: "Shield" },
  { href: "/internal/users", label: "Users", iconName: "Users" },
  { href: "/dashboard", label: "Back to App", iconName: "ArrowLeft" },
];
