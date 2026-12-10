"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, SlidersHorizontal, X } from "lucide-react";
import { useEffect, useMemo, useRef } from "react";
import { FilterPanel } from "@/components/catalog/FilterPanel";
import { ProductGrid } from "@/components/product/ProductGrid";
import { categoryMap } from "@/lib/categories";
import { deviceName } from "@/lib/devices";
import {
  filterProducts,
  sortLabels,
  type CatalogQuery,
  type SortKey,
} from "@/lib/catalog";
import { useDevice } from "@/stores/device";
import { useUi } from "@/stores/ui";
import { cn, toPersianDigits } from "@/lib/utils";
import type { CategorySlug } from "@/types";

export function CatalogClient() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { modelId, setModel } = useDevice();
  const sheetOpen = useUi((s) => s.filterSheetOpen);
  const setSheetOpen = useUi((s) => s.setFilterSheetOpen);

  const setParams = (patch: Record<string, string | null>, replace = true) => {
    const next = new URLSearchParams(searchParams.toString());
    Object.entries(patch).forEach(([k, v]) => {
      if (v === null || v === "") next.delete(k);
      else next.set(k, v);
    });
    const qs = next.toString();
    const url = qs ? `${pathname}?${qs}` : pathname;
    if (replace) router.replace(url, { scroll: false });
    else router.push(url, { scroll: false });
  };

  /* --- device store <-> URL sync --- */
  const inited = useRef(false);
  useEffect(() => {
    if (!inited.current) {
      inited.current = true;
      const urlDevice = searchParams.get("device");
      if (urlDevice && urlDevice !== modelId) {
        setModel(urlDevice); // adopt deep-linked device into the store
        return;
      }
    }
    const next = new URLSearchParams(searchParams.toString());
    if (modelId) next.set("device", modelId);
    else next.delete("device");
    if (next.toString() !== searchParams.toString()) {
      const qs = next.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modelId]);

  const query: CatalogQuery = useMemo(() => {
    const num = (v: string | null) => (v && !Number.isNaN(Number(v)) ? Number(v) : null);
    return {
      q: searchParams.get("q") ?? undefined,
      category: (searchParams.get("category") as CategorySlug | null) ?? null,
      device: searchParams.get("device"),
      sort: (searchParams.get("sort") as SortKey) ?? "newest",
      min: num(searchParams.get("min")),
      max: num(searchParams.get("max")),
      inStock: searchParams.get("inStock") === "1",
      onSale: searchParams.get("onSale") === "1",
    };
  }, [searchParams]);

  const results = useMemo(() => filterProducts(query), [query]);
  const category = query.category ? categoryMap.get(query.category) : undefined;

  const title = query.q
    ? `نتایج جستجو برای «${query.q}»`
    : category
      ? category.title
      : "همه محصولات";

  const chips: { key: string; label: string; clear: () => void }[] = [];
  if (query.q) {
    chips.push({
      key: "q",
      label: `جستجو: ${query.q}`,
      clear: () => setParams({ q: null }),
    });
  }
  if (query.category && category) {
    chips.push({
      key: "category",
      label: category.title,
      clear: () => setParams({ category: null }),
    });
  }
  if (query.device) {
    chips.push({
      key: "device",
      label: `سازگار با ${deviceName(query.device)}`,
      clear: () => setParams({ device: null }),
    });
  }
  if (query.inStock) {
    chips.push({ key: "stock", label: "فقط موجود", clear: () => setParams({ inStock: null }) });
  }
  if (query.onSale) {
    chips.push({ key: "sale", label: "فقط تخفیف‌دار", clear: () => setParams({ onSale: null }) });
  }
  if (query.min != null || query.max != null) {
    chips.push({
      key: "price",
      label: "محدوده قیمت",
      clear: () => setParams({ min: null, max: null }),
    });
  }

  return (
    <div>
      {/* breadcrumb */}
      <nav className="mb-4 flex items-center gap-1.5 text-xs font-semibold text-muted">
        <Link href="/" className="transition-colors hover:text-primary">
          خانه
        </Link>
        <ChevronLeft className="h-3.5 w-3.5" />
        <Link href="/products" className="transition-colors hover:text-primary">
          فروشگاه
        </Link>
        {category && (
          <>
            <ChevronLeft className="h-3.5 w-3.5" />
            <span className="text-ink">{category.title}</span>
          </>
        )}
      </nav>

      <div className="grid gap-6 lg:grid-cols-[290px_1fr]">
        {/* desktop sidebar */}
        <aside className="hidden lg:block">
          <div className="sticky top-32">
            <FilterPanel />
          </div>
        </aside>

        {/* results */}
        <div className="min-w-0">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h1 className="text-xl font-extrabold tracking-tight md:text-2xl">{title}</h1>
              <p className="mt-1 text-sm text-muted">
                {toPersianDigits(results.length)} محصول یافت شد
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSheetOpen(true)}
                className="flex h-11 items-center gap-2 rounded-xl border border-line bg-elevated/70 px-4 text-sm font-bold text-ink transition-colors hover:border-primary/50 hover:text-primary focus-ring lg:hidden"
              >
                <SlidersHorizontal className="h-4 w-4" />
                فیلترها
                {chips.length > 0 && (
                  <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-black text-white dark:text-slate-950">
                    {chips.length}
                  </span>
                )}
              </button>

              <label className="relative">
                <span className="sr-only">مرتب‌سازی</span>
                <select
                  value={query.sort}
                  onChange={(e) => setParams({ sort: e.target.value })}
                  className="h-11 cursor-pointer appearance-none rounded-xl border border-line bg-elevated/70 px-4 pl-9 text-sm font-bold text-ink outline-none transition-colors hover:border-primary/50 focus-ring"
                >
                  {(Object.keys(sortLabels) as SortKey[]).map((key) => (
                    <option key={key} value={key}>
                      {sortLabels[key]}
                    </option>
                  ))}
                </select>
                <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </label>
            </div>
          </div>

          {/* active chips */}
          <AnimatePresence initial={false}>
            {chips.length > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-4 flex flex-wrap gap-2 overflow-hidden"
              >
                {chips.map((chip) => (
                  <motion.button
                    key={chip.key}
                    layout
                    initial={{ scale: 0.85, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.85, opacity: 0 }}
                    type="button"
                    onClick={chip.clear}
                    className="group flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 text-xs font-bold text-primary transition-colors hover:border-deal/40 hover:bg-deal/10 hover:text-deal focus-ring"
                  >
                    {chip.label}
                    <X className="h-3.5 w-3.5 opacity-70 transition-opacity group-hover:opacity-100" />
                  </motion.button>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setModel(null);
                    router.replace(pathname, { scroll: false });
                  }}
                  className="rounded-full px-3 py-1.5 text-xs font-bold text-muted underline-offset-4 transition-colors hover:text-deal hover:underline"
                >
                  حذف همه
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          <ProductGrid
            products={results}
            emptyTitle="محصولی با این فیلترها پیدا نشد"
            emptyDescription="فیلترها را ساده‌تر کنید یا دستگاه دیگری را برای سازگاری انتخاب کنید."
          />
        </div>
      </div>

      {/* mobile filter sheet */}
      <AnimatePresence>
        {sheetOpen && (
          <motion.div
            className="fixed inset-0 z-[76] lg:hidden"
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            <motion.button
              aria-label="بستن فیلترها"
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
              onClick={() => setSheetOpen(false)}
              variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
            />
            <motion.div
              variants={{ hidden: { y: "100%" }, visible: { y: 0 } }}
              transition={{ type: "spring", stiffness: 340, damping: 36 }}
              className="absolute inset-x-0 bottom-0 max-h-[88vh] overflow-y-auto rounded-t-3xl border-t border-line bg-surface px-4 pb-6 pt-3"
            >
              <div className="sticky top-0 z-10 -mx-4 mb-4 flex items-center justify-between border-b border-line bg-surface/95 px-4 py-3 backdrop-blur">
                <h2 className="flex items-center gap-2 text-base font-extrabold">
                  <SlidersHorizontal className="h-[18px] w-[18px] text-primary" />
                  فیلترها
                </h2>
                <button
                  type="button"
                  onClick={() => setSheetOpen(false)}
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-xl border border-line text-muted transition-all hover:text-ink focus-ring",
                  )}
                  aria-label="بستن"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <FilterPanel onNavigate={() => setSheetOpen(false)} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
