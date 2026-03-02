import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

vi.mock("@tanstack/react-query", () => ({
  useMutation: vi.fn(() => ({
    mutateAsync: vi.fn(),
    isPending: false,
  })),
}));

vi.mock("@stratum-index/query/auth", () => ({
  signOutMutationOptions: vi.fn(() => ({
    mutationKey: ["auth", "sign-out"],
    mutationFn: vi.fn(),
  })),
}));

import { GlobalNav } from "./global-nav";

describe("GlobalNav", () => {
  it("renders signed-out links", () => {
    const markup = renderToStaticMarkup(
      <GlobalNav
        siteName="Starter Site"
        authState={{ isSignedIn: false, isAdmin: false, userName: null }}
      />, 
    );

    expect(markup).toContain("Starter Site");
    expect(markup).toContain("/sign-in");
    expect(markup).toContain("/sign-up");
    expect(markup).toContain("mobile-nav-toggle");
  });

  it("renders signed-in menu state", () => {
    const markup = renderToStaticMarkup(
      <GlobalNav
        authState={{ isSignedIn: true, isAdmin: true, userName: "Admin" }}
      />, 
    );

    expect(markup).toContain("Admin");
    expect(markup).toContain("user-menu-toggle");
  });
});
