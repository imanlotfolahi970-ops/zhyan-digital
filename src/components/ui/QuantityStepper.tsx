"use client";

import { motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

interface QuantityStepperProps {
  value: number;
  onChange: (next: number) => void;
  min?: number;
  max?: number;
  size?: "sm" | "md";
  className?: string;
}

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 99,
  size = "md",
  className,
}: QuantityStepperProps) {
  const btn =
    "flex items-center justify-center text-ink transition-colors hover:text-primary disabled:opacity-35 disabled:hover:text-ink focus-ring rounded-lg";

  return (
    <div
      className={cn(
        "inline-flex items-center justify-between rounded-xl border border-line bg-elevated/70 backdrop-blur",
        size === "sm" ? "h-9 w-28 px-1" : "h-11 w-36 px-1.5",
        className,
      )}
    >
      <button
        type="button"
        aria-label="کاهش تعداد"
        className={cn(btn, size === "sm" ? "h-7 w-7" : "h-9 w-9")}
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
      >
        <Minus className="h-4 w-4" />
      </button>

      <motion.span
        key={value}
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 500, damping: 24 }}
        className="min-w-6 text-center text-sm font-bold tabular-nums"
      >
        {value}
      </motion.span>

      <button
        type="button"
        aria-label="افزایش تعداد"
        className={cn(btn, size === "sm" ? "h-7 w-7" : "h-9 w-9")}
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}
