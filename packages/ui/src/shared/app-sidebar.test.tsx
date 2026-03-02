import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { AppSidebar, SidebarProvider, SidebarTrigger } from "./app-sidebar";

describe("AppSidebar", () => {
  it("renders sidebar links and controls", () => {
    const markup = renderToStaticMarkup(
      <SidebarProvider storageKey="test-sidebar">
        <SidebarTrigger />
        <AppSidebar
          title="Dashboard"
          links={[
            { href: "/dashboard", label: "Dashboard", iconName: "LayoutDashboard" },
            { href: "/internal", label: "Internal", iconName: "Shield" },
          ]}
        />
      </SidebarProvider>,
    );

    expect(markup).toContain("sidebar-mobile-toggle");
    expect(markup).toContain("sidebar-collapse-toggle");
    expect(markup).toContain("/dashboard");
    expect(markup).toContain("/internal");
    expect(markup).toContain("Collapse sidebar");
  });
});
