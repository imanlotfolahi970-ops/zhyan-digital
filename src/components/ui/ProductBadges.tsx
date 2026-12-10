import type { ProductBadge } from "@/types";
import { cn } from "@/lib/utils";

export const badgeMeta: Record<
  ProductBadge,
  { label: string; className: string }
> = {
  original: {
    label: "اصل / Original",
    className: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
  },
  oem: {
    label: "OEM",
    className: "bg-sky-500/15 text-sky-600 dark:text-sky-400 border-sky-500/30",
  },
  replacement: {
    label: "جایگزین / Replacement",
    className: "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30",
  },
  "high-copy": {
    label: "های‌کپی / High-Copy",
    className: "bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/30",
  },
  warranty: {
    label: "گارانتی سلامت",
    className: "bg-violet-500/15 text-violet-600 dark:text-violet-400 border-violet-500/30",
  },
};

export function ProductBadges({
  badges,
  className,
  size = "md",
}: {
  badges: ProductBadge[];
  className?: string;
  size?: "sm" | "md";
}) {
  if (!badges.length) return null;
  return (
    <div className={cn("flex flex-wrap items-center gap-1.5", className)}>
      {badges.map((b) => (
        <span
          key={b}
          className={cn(
            "inline-flex items-center rounded-full border font-medium",
            size === "sm" ? "px-2 py-0.5 text-[11px]" : "px-2.5 py-1 text-xs",
            badgeMeta[b].className,
          )}
        >
          {badgeMeta[b].label}
        </span>
      ))}
    </div>
  );
}
