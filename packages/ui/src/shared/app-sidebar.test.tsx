import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { AppSidebar } from "./app-sidebar";

describe("AppSidebar", () => {
  it("renders sidebar links and controls", () => {
    const markup = renderToStaticMarkup(
      <AppSidebar
        title="Dashboard"
        storageKey="test-sidebar"
        links={[
          { href: "/dashboard", label: "Dashboard", iconName: "LayoutDashboard" },
          { href: "/internal", label: "Internal", iconName: "Shield" },
        ]}
      />, 
    );

    expect(markup).toContain("sidebar-mobile-toggle");
    expect(markup).toContain("sidebar-collapse-toggle");
    expect(markup).toContain("/dashboard");
    expect(markup).toContain("/internal");
  });
});
