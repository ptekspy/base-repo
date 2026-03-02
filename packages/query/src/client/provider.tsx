"use client";

import type { ReactNode } from "react";
import { QueryClientProvider } from "@tanstack/react-query";

import { getQueryClient } from "./getQueryClient";

interface QueryClientProviderWrapperProps {
  children: ReactNode;
}

export default function QueryClientProviderWrapper({
  children,
}: QueryClientProviderWrapperProps) {
  const queryClient = getQueryClient();

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}
