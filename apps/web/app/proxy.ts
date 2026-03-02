import { NextRequest, NextResponse } from "next/server";

import { auth } from "@stratum-index/auth";

export async function proxy(request: NextRequest) {
  const session = await auth.api.getSession({
    headers: request.headers,
  });

  // This is only an optimistic redirect.
  // Final auth checks are enforced at page/layout level.
  if (!session) {
    return NextResponse.redirect(new URL("/sign-in", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/internal/:path*"],
};
