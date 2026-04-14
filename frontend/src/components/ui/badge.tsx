import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.14em]",
  {
    variants: {
      variant: {
        confirmed: "border-cyan-200/10 bg-cyan-300/8 text-cyan-200",
        inferred: "border-amber-200/10 bg-amber-300/8 text-amber-200",
      },
    },
    defaultVariants: {
      variant: "confirmed",
    },
  },
);

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
