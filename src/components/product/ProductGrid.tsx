"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { Product } from "@/types";
import { ProductCard } from "@/components/product/ProductCard";

interface ProductGridProps {
  products: Product[];
  emptyTitle?: string;
  emptyDescription?: string;
}

export function ProductGrid({
  products,
  emptyTitle = "محصولی یافت نشد",
  emptyDescription = "فیلترها را تغییر دهید یا عبارت دیگری جستجو کنید.",
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-line py-20 text-center"
      >
        <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-elevated text-muted">
          <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M3 3h18v4H3zM5 7v13h14V7M9 11h6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <p className="font-extrabold">{emptyTitle}</p>
        <p className="max-w-xs text-sm text-muted">{emptyDescription}</p>
      </motion.div>
    );
  }

  return (
    <motion.div
      layout
      className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 xl:grid-cols-4"
    >
      <AnimatePresence mode="popLayout">
        {products.map((product, i) => (
          <ProductCard key={product.id} product={product} priority={i} />
        ))}
      </AnimatePresence>
    </motion.div>
  );
}
