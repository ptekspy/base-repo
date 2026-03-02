import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@stratum-index/lib/className/cn";

const inputVariants = cva(
  "flex w-full rounded-md border border-border bg-surface text-sm text-foreground shadow-soft transition-all duration-200 placeholder:text-muted/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-info-400 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      inputSize: {
        md: "h-9 px-3",
        md: "h-10 px-3",
        lg: "h-11 px-4",
      },
    },
    defaultVariants: {
      inputSize: "md",
    },
  },
);

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement>,
    VariantProps<typeof inputVariants> {}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, inputSize, type = "text", ...props }, ref) => (
    <input
      ref={ref}
      type={type}
      className={cn(inputVariants({ inputSize }), className)}
      {...props}
    />
  ),
);

Input.displayName = "Input";
