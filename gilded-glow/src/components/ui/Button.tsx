"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/* ============================================================
   Button — inline primitive (no shadcn CLI)
   Variants: gold (metallic gradient), outline (gold border),
   dark (espresso), ghost, link.
   ============================================================ */

type Variant = "gold" | "outline" | "dark" | "ghost" | "link";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-wide transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-cream disabled:opacity-50 disabled:pointer-events-none select-none";

const variants: Record<Variant, string> = {
  gold: "bg-gradient-to-r from-gold via-champagne to-gold text-espresso shadow-[0_8px_24px_-8px_rgba(200,146,54,0.6)] hover:shadow-[0_14px_32px_-8px_rgba(200,146,54,0.8)] hover:-translate-y-0.5 animate-shimmer",
  outline:
    "border border-gold-border text-espresso bg-ivory/60 backdrop-blur-sm hover:border-gold hover:bg-ivory hover:-translate-y-0.5",
  dark: "bg-espresso text-ivory hover:bg-bronze hover:-translate-y-0.5 shadow-[0_8px_24px_-10px_rgba(30,18,10,0.5)]",
  ghost: "text-espresso hover:bg-gold/10 hover:text-bronze",
  link: "text-bronze underline-offset-4 hover:underline px-0 h-auto",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-5 text-xs",
  md: "h-11 px-6 text-sm",
  lg: "h-14 px-8 text-sm md:text-base",
};

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "gold", size = "md", asChild, children, ...props }, ref) => {
    if (asChild && React.isValidElement(children)) {
      const child = children as React.ReactElement<{
        className?: string;
      }>;
      return React.cloneElement(child, {
        className: cn(base, variants[variant], sizes[size], child.props.className),
      });
    }
    return (
      <button
        ref={ref}
        className={cn(base, variants[variant], sizes[size], className)}
        {...props}
      >
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";
