import { cn, discountPercent, formatPrice } from "@/lib/utils";

interface PriceProps {
  price: number;
  originalPrice?: number;
  size?: "sm" | "md" | "lg";
  className?: string;
  showDiscountPill?: boolean;
}

const sizes = {
  sm: "text-base",
  md: "text-lg",
  lg: "text-2xl md:text-3xl",
};

export function Price({
  price,
  originalPrice,
  size = "md",
  className,
  showDiscountPill = false,
}: PriceProps) {
  const percent = discountPercent(price, originalPrice);

  return (
    <div className={cn("flex flex-wrap items-baseline gap-2", className)}>
      <span
        className={cn(
          "font-extrabold tracking-tight text-ink",
          sizes[size],
          percent && "text-deal",
        )}
      >
        {formatPrice(price)}
        <span className="mr-1 text-[0.6em] font-semibold text-muted">تومان</span>
      </span>

      {originalPrice && originalPrice > price && (
        <span className="text-sm font-medium text-muted line-through decoration-deal/60">
          {formatPrice(originalPrice)}
        </span>
      )}

      {showDiscountPill && percent && (
        <span className="rounded-full bg-deal/15 px-2 py-0.5 text-xs font-bold text-deal">
          ٪{formatPrice(percent)}
        </span>
      )}
    </div>
  );
}
