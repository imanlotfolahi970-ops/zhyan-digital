"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Loader2,
  PackageSearch,
  Search,
  TrendingUp,
  X,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { SearchHit } from "@/types";
import { SmartImage } from "@/components/ui/SmartImage";
import { Price } from "@/components/ui/Price";
import { useUi } from "@/stores/ui";
import { cn } from "@/lib/utils";

const RECENT = ["کابل تایپ سی", "شارژر فندکی", "تریگر پابجی", "هندزفری بی‌سیم"];

export function LiveSearch() {
  const router = useRouter();
  const open = useUi((s) => s.searchOpen);
  const setOpen = useUi((s) => s.setSearchOpen);

  const [query, setQuery] = useState("");
  const [debounced, setDebounced] = useState("");
  const [hits, setHits] = useState<SearchHit[]>([]);
  const [loading, setLoading] = useState(false);
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  /* global shortcut: Ctrl/Cmd + K */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setOpen]);

  /* debounce */
  useEffect(() => {
    const id = setTimeout(() => setDebounced(query.trim()), 280);
    return () => clearTimeout(id);
  }, [query]);

  /* fetch results */
  useEffect(() => {
    abortRef.current?.abort();
    if (!debounced) {
      setHits([]);
      setLoading(false);
      return;
    }
    const controller = new AbortController();
    abortRef.current = controller;
    setLoading(true);

    fetch(`/api/search?q=${encodeURIComponent(debounced)}`, {
      signal: controller.signal,
    })
      .then((res) => res.json())
      .then((data: { results: SearchHit[] }) => {
        setHits(data.results);
        setActive(0);
      })
      .catch(() => {
        /* aborted or offline — keep previous results */
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [debounced]);

  /* reset when opened */
  useEffect(() => {
    if (open) {
      setQuery("");
      setDebounced("");
      setHits([]);
      const id = setTimeout(() => inputRef.current?.focus(), 80);
      return () => clearTimeout(id);
    }
  }, [open]);

  /* lock scroll */
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = useCallback(
    (slug: string) => {
      setOpen(false);
      router.push(`/products/${slug}`);
    },
    [router, setOpen],
  );

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") setOpen(false);
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(hits.length - 1, i + 1));
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(0, i - 1));
    }
    if (e.key === "Enter" && hits[active]) go(hits[active].slug);
  };

  const showEmpty = !loading && debounced && hits.length === 0;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-start justify-center px-4 pt-[10vh]"
          initial="hidden"
          animate="visible"
          exit="hidden"
        >
          <motion.button
            aria-label="بستن جستجو"
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="جستجوی محصولات"
            variants={{
              hidden: { opacity: 0, y: -24, scale: 0.97 },
              visible: { opacity: 1, y: 0, scale: 1 },
            }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            className="glass-strong relative w-full max-w-2xl overflow-hidden rounded-2xl shadow-card"
            onClick={(e) => e.stopPropagation()}
          >
            {/* input */}
            <div className="flex items-center gap-3 border-b border-line/80 px-4">
              {loading ? (
                <Loader2 className="h-5 w-5 animate-spin text-primary" />
              ) : (
                <Search className="h-5 w-5 text-muted" />
              )}
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="نام محصول، برند یا دسته را بنویسید…"
                className="h-14 flex-1 bg-transparent text-base font-medium text-ink outline-none placeholder:text-muted/80"
                autoComplete="off"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-muted transition-colors hover:bg-elevated hover:text-ink focus-ring"
                aria-label="بستن"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* body */}
            <div className="max-h-[55vh] overflow-y-auto p-2">
              {!debounced && (
                <div className="p-3">
                  <p className="mb-3 flex items-center gap-1.5 text-xs font-bold text-muted">
                    <TrendingUp className="h-3.5 w-3.5" />
                    جستجوهای پرطرفدار
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {RECENT.map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setQuery(r)}
                        className="rounded-full border border-line bg-elevated/70 px-3.5 py-1.5 text-xs font-semibold text-ink transition-all hover:border-primary/50 hover:text-primary focus-ring"
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {debounced && loading && hits.length === 0 && (
                <div className="space-y-2 p-2">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="flex animate-pulse items-center gap-3 rounded-xl p-2">
                      <div className="h-14 w-14 rounded-lg bg-line/60" />
                      <div className="flex-1 space-y-2">
                        <div className="h-3.5 w-3/4 rounded bg-line/60" />
                        <div className="h-3 w-1/3 rounded bg-line/40" />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {showEmpty && (
                <div className="flex flex-col items-center gap-2 px-4 py-10 text-center">
                  <PackageSearch className="h-10 w-10 text-muted" />
                  <p className="text-sm font-bold">نتیجه‌ای پیدا نشد</p>
                  <p className="text-xs text-muted">
                    عبارت دیگری امتحان کنید یا از دسته‌بندی‌ها استفاده کنید
                  </p>
                </div>
              )}

              <ul className="space-y-1">
                {hits.map((hit, i) => (
                  <li key={hit.id}>
                    <button
                      type="button"
                      onMouseEnter={() => setActive(i)}
                      onClick={() => go(hit.slug)}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-xl p-2.5 text-right transition-colors focus-ring",
                        i === active ? "bg-primary/10" : "hover:bg-elevated/80",
                      )}
                    >
                      <SmartImage
                        src={hit.image}
                        alt={hit.title}
                        category={hit.category}
                        brand=""
                        className="h-14 w-14 shrink-0 rounded-lg border border-[#E2ECE5] bg-[#F4F8F5]"
                        sizes="56px"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-bold text-ink">
                          {hit.title}
                        </span>
                        <span className="mt-1 flex items-center gap-2">
                          <span
                            className={cn(
                              "rounded-full px-1.5 py-0.5 text-[10px] font-bold",
                              hit.inStock
                                ? "bg-success/15 text-success"
                                : "bg-line/70 text-muted",
                            )}
                          >
                            {hit.inStock ? "موجود" : "ناموجود"}
                          </span>
                          <span className="text-[11px] text-muted">{hit.categoryTitle}</span>
                        </span>
                      </span>
                      <Price price={hit.price} originalPrice={hit.originalPrice} size="sm" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* footer */}
            <div className="flex items-center justify-between border-t border-line/80 bg-elevated/50 px-4 py-2.5 text-[11px] text-muted">
              <span className="flex items-center gap-2">
                <kbd className="rounded border border-line bg-surface px-1.5 py-0.5 font-mono">↑↓</kbd>
                حرکت
                <kbd className="rounded border border-line bg-surface px-1.5 py-0.5 font-mono">Enter</kbd>
                مشاهده
              </span>
              {debounced && (
                <Link
                  href={`/products?q=${encodeURIComponent(debounced)}`}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-1 font-bold text-primary hover:text-accent"
                >
                  مشاهده همه نتایج
                  <ArrowLeft className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
