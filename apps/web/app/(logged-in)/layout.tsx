import type { ReactNode } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@stratum-index/auth";

interface LoggedInLayoutProps {
  children: ReactNode;
}

export default async function LoggedInLayout({ children }: LoggedInLayoutProps) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/sign-in");
  }

  return children;
}
