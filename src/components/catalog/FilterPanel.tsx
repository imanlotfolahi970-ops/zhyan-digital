"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { RotateCcw, Smartphone, Tag, Wallet } from "lucide-react";
import { categories } from "@/lib/categories";
import { products } from "@/lib/products";
import { DeviceCompatibilityBar } from "@/components/device/DeviceCompatibilityBar";
import { useDevice } from "@/stores/device";
import { cn } from "@/lib/utils";
import type { CategorySlug } from "@/types";

const pricePresets = [
  { label: "زیر ۵۰۰ هزار", min: null, max: 500_000 },
  { label: "۵۰۰ هزار تا ۱ میلیون", min: 500_000, max: 1_000_000 },
  { label: "۱ تا ۲ میلیون", min: 1_000_000, max: 2_000_000 },
  { label: "بالای ۲ میلیون", min: 2_000_000, max: null },
];

export function FilterPanel({ onNavigate }: { onNavigate?: () => void }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const { clear } = useDevice();

  const activeCategory = params.get("category");
  const inStock = params.get("inStock") === "1";
  const onSale = params.get("onSale") === "1";
  const min = params.get("min");
  const max = params.get("max");

  const setParams = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(params.toString());
    Object.entries(patch).forEach(([k, v]) => {
      if (v === null || v === "") next.delete(k);
      else next.set(k, v);
    });
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    onNavigate?.();
  };

  const toggleCategory = (slug: CategorySlug) =>
    setParams({ category: activeCategory === slug ? null : slug });

  const countFor = (slug: CategorySlug) =>
    products.filter((p) => p.category === slug).length;

  const hasAnyFilter =
    !!activeCategory || inStock || onSale || !!min || !!max || !!params.get("device");

  const resetAll = () => {
    clear();
    router.replace(pathname, { scroll: false });
    onNavigate?.();
  };

  return (
    <div className="space-y-5">
      {/* device compatibility — the differentiator */}
      <DeviceCompatibilityBar compact />

      {/* categories */}
      <div className="rounded-2xl border border-line bg-elevated/60 p-4 backdrop-blur">
        <h3 className="mb-3 flex items-center gap-2 text-sm font-extrabold">
          <Tag className="h-4 w-4 text-primary" />
          دسته‌بندی
        </h3>
        <ul className="space-y-1">
          {categories.map((c) => {
            const active = activeCategory === c.slug;
            return (
              <li key={c.slug}>
                <button
                  type="button"
                  onClick={() => toggleCategory(c.slug)}
                  className={cn(
                    "flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-right text-sm font-semibold transition-all focus-ring",
                    active
                      ? "bg-primary/15 text-primary"
                      : "text-muted hover:bg-elevated hover:text-ink",
                  )}
                >
                  <span className="flex items-center gap-2">
                    <span
                      className={cn(
                        "h-2 w-2 rounded-full transition-colors",
                        active ? "bg-primary" : "bg-line",
                      )}
                    />
                    {c.title}
                  </span>
                  <span className="text-[11px] font-bold text-muted tabular-nums">
                    {countFor(c.slug)}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* price */}
      <div className="rounded-2xl border border-line bg-elevated/60 p-4 backdrop-blur">
        <h3 className="mb-3 flex items-center gap-2 text-sm font-extrabold">
          <Wallet className="h-4 w-4 text-primary" />
          محدوده قیمت (تومان)
        </h3>

        <div className="mb-3 grid grid-cols-2 gap-2">
          <input
            type="number"
            inputMode="numeric"
            placeholder="از"
            defaultValue={min ?? ""}
            onBlur={(e) => setParams({ min: e.target.value || null })}
            className="h-10 rounded-xl border border-line bg-surface px-3 text-sm font-semibold text-ink outline-none transition-colors placeholder:text-muted/70 focus:border-primary/60"
          />
          <input
            type="number"
            inputMode="numeric"
            placeholder="تا"
            defaultValue={max ?? ""}
            onBlur={(e) => setParams({ max: e.target.value || null })}
            className="h-10 rounded-xl border border-line bg-surface px-3 text-sm font-semibold text-ink outline-none transition-colors placeholder:text-muted/70 focus:border-primary/60"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {pricePresets.map((p) => {
            const active =
              (p.min == null ? !min : min === String(p.min)) &&
              (p.max == null ? !max : max === String(p.max));
            return (
              <button
                key={p.label}
                type="button"
                onClick={() =>
                  setParams({
                    min: p.min == null ? null : String(p.min),
                    max: p.max == null ? null : String(p.max),
                  })
                }
                className={cn(
                  "rounded-lg border px-2.5 py-1.5 text-[11px] font-bold transition-all focus-ring",
                  active
                    ? "border-primary bg-primary/15 text-primary"
                    : "border-line bg-surface text-muted hover:border-primary/40",
                )}
              >
                {p.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* toggles */}
      <div className="rounded-2xl border border-line bg-elevated/60 p-4 backdrop-blur">
        <h3 className="mb-3 text-sm font-extrabold">وضعیت کالا</h3>
        <div className="space-y-2.5">
          <Toggle
            checked={inStock}
            onChange={(v) => setParams({ inStock: v ? "1" : null })}
            label="فقط کالاهای موجود"
          />
          <Toggle
            checked={onSale}
            onChange={(v) => setParams({ onSale: v ? "1" : null })}
            label="فقط تخفیف‌دار"
          />
        </div>
      </div>

      {hasAnyFilter && (
        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          onClick={resetAll}
          className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-deal/40 bg-deal/10 text-sm font-black text-deal transition-all hover:bg-deal/15 focus-ring"
        >
          <RotateCcw className="h-4 w-4" />
          حذف همه فیلترها
        </motion.button>
      )}
    </div>
  );
}

function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-3 text-sm font-semibold text-ink">
      {label}
      <span
        className={cn(
          "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-200",
          checked ? "bg-primary" : "bg-line",
        )}
      >
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="sr-only"
        />
        <span
          className={cn(
            "absolute right-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform duration-200",
            checked && "-translate-x-5",
          )}
        />
      </span>
    </label>
  );
}
