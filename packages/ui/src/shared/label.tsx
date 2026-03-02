import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@stratum-index/lib/className/cn";

const labelVariants = cva(
  "text-sm font-semibold uppercase tracking-[0.08em] leading-none text-muted",
  {
  variants: {
    required: {
      true: "after:ml-1 after:text-red-600 after:content-['*']",
      false: "",
    },
  },
  defaultVariants: {
    required: false,
  },
});

export interface LabelProps
  extends React.LabelHTMLAttributes<HTMLLabelElement>,
    VariantProps<typeof labelVariants> {}

export const Label = React.forwardRef<HTMLLabelElement, LabelProps>(
  ({ className, required, ...props }, ref) => (
    <label
      ref={ref}
      className={cn(labelVariants({ required }), className)}
      {...props}
    />
  ),
);

Label.displayName = "Label";
