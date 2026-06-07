"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "border-transparent bg-aqua-600 text-white",
        secondary: "border-transparent bg-navy-800 text-white",
        destructive: "border-transparent bg-red-500 text-white",
        outline: "text-foreground",
        success: "border-transparent bg-emerald-500 text-white",
        warning: "border-transparent bg-yellow-500 text-navy-900",
        info: "border-transparent bg-blue-500 text-white",
        low: "border-transparent bg-emerald-500/20 text-emerald-500 border-emerald-500/30",
        medium: "border-transparent bg-yellow-500/20 text-yellow-500 border-yellow-500/30",
        high: "border-transparent bg-orange-500/20 text-orange-500 border-orange-500/30",
        critical: "border-transparent bg-red-500/20 text-red-500 border-red-500/30",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }