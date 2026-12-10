"use client";

import Link from "next/link";
import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "ghost" | "deal" | "soft";
type Size = "sm" | "md" | "lg" | "icon";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  href?: string;
  children?: ReactNode;
}

const variants: Record<Variant, string> = {
  primary:
    "bg-primary text-white dark:text-slate-950 shadow-[0_8px_24px_-10px_rgb(var(--c-primary)/0.7)] hover:brightness-110 active:scale-[0.98]",
  outline:
    "border border-line bg-elevated/60 text-ink hover:border-primary/60 hover:text-primary backdrop-blur",
  ghost: "text-ink hover:bg-elevated/80 hover:text-primary",
  deal: "bg-deal text-white shadow-[0_8px_24px_-10px_rgb(var(--c-deal)/0.7)] hover:brightness-110 active:scale-[0.98]",
  soft: "bg-primary/15 text-primary border border-primary/25 hover:bg-primary/20",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm rounded-xl gap-1.5",
  md: "h-11 px-5 text-sm rounded-xl gap-2",
  lg: "h-[52px] px-7 text-base rounded-2xl gap-2.5",
  icon: "h-11 w-11 rounded-xl",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", href, children, ...props }, ref) => {
    const classes = cn(
      "inline-flex select-none items-center justify-center font-semibold transition-all duration-200 focus-ring disabled:pointer-events-none disabled:opacity-50",
      variants[variant],
      sizes[size],
      className,
    );

    if (href) {
      return (
        <Link href={href} className={classes}>
          {children}
        </Link>
      );
    }

    return (
      <button ref={ref} className={classes} {...props}>
        {children}
      </button>
    );
  },
);

Button.displayName = "Button";
