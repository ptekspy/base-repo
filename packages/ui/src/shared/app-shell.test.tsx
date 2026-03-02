import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { AppShell } from "./app-shell";

describe("AppShell", () => {
  it("renders heading and children", () => {
    const markup = renderToStaticMarkup(
      <AppShell
        heading="Dashboard"
        description="Overview"
        sidebar={{
          title: "Navigation",
          storageKey: "shell-test",
          links: [{ href: "/dashboard", label: "Dashboard", iconName: "LayoutDashboard" }],
        }}
      >
        <div>Inner content</div>
      </AppShell>,
    );

    expect(markup).toContain("Dashboard");
    expect(markup).toContain("Inner content");
    expect(markup).toContain("Navigation");
  });
});
