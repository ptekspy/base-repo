"use client";

import type { ReactNode } from "react";

import QueryClientProviderWrapper from "@stratum-index/query/client/provider";

interface ProvidersProps {
  children: ReactNode;
}

export default function Providers({ children }: ProvidersProps) {
  return (
    <QueryClientProviderWrapper>
      {children}
    </QueryClientProviderWrapper>
  );
}
