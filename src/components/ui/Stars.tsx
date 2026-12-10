import { Star } from "lucide-react";
import { cn, toPersianDigits } from "@/lib/utils";

interface StarsProps {
  rating: number;
  reviewCount?: number;
  size?: "sm" | "md";
  className?: string;
}

export function Stars({ rating, reviewCount, size = "sm", className }: StarsProps) {
  const full = Math.floor(rating);
  const partial = rating - full;

  return (
    <div className={cn("flex items-center gap-1", className)}>
      <div className="flex items-center gap-0.5" aria-label={`امتیاز ${rating} از ۵`}>
        {Array.from({ length: 5 }).map((_, i) => {
          const fill = i < full ? 1 : i === full ? partial : 0;
          return (
            <span key={i} className="relative inline-flex">
              <Star
                className={cn(
                  "text-line",
                  size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4",
                )}
                strokeWidth={1.5}
              />
              <span
                className="absolute inset-0 overflow-hidden text-amber-400"
                style={{ width: `${fill * 100}%` }}
              >
                <Star
                  className={cn(
                    "fill-current",
                    size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4",
                  )}
                  strokeWidth={1.5}
                />
              </span>
            </span>
          );
        })}
      </div>
      <span className="text-xs font-semibold text-muted tabular-nums">
        {toPersianDigits(rating.toFixed(1))}
      </span>
      {reviewCount != null && (
        <span className="text-xs text-muted">
          ({toPersianDigits(reviewCount)} نظر)
        </span>
      )}
    </div>
  );
}
