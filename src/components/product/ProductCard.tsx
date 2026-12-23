"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Product } from "@/types";
import { SmartImage } from "@/components/ui/SmartImage";
import { useCart } from "@/stores/cart";
import { useUi } from "@/stores/ui";
import { discountPercent, formatPrice } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  priority?: number;
}

export function ProductCard({ product, priority = 0 }: ProductCardProps) {
  const add = useCart((s) => s.add);
  const showToast = useUi((s) => s.showToast);
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const percent = discountPercent(product.price, product.originalPrice);

  const handleAdd = () => {
    if (!product.inStock) return;
    add({
      id: product.id,
      slug: product.slug,
      title: product.title,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.images[0],
      category: product.category,
      maxQty: Math.max(1, product.stockCount),
    });
    showToast("به سبد خرید اضافه شد");
    setAdded(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 1500);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.4, delay: Math.min(priority * 0.05, 0.3), ease: [0.22, 1, 0.36, 1] }}
      className="special_offer-slide relative flex min-h-[162px] flex-col items-center justify-center rounded-0 border border-[#E2ECE5] bg-product-bg p-2.5 shadow-sm transition-shadow hover:shadow-md sm:p-3 lg:rounded-2xl"
    >
      {/* media */}
      <Link
        href={`/products/${product.slug}`}
        className="relative block h-28 w-28 bg-product-bg focus-ring sm:h-[150px] sm:w-[150px]"
        aria-label={product.title}
      >
        <SmartImage
          src={product.images[0]}
          alt={product.title}
          category={product.category}
          brand={product.brand}
          fill
          priority={priority < 4}
          sizes="(max-width: 639px) 112px, 150px"
          className="h-full w-full"
          imgClassName="!object-contain p-3 sm:p-4"
        />

        {!product.inStock && (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="rounded-full bg-product-bg px-4 py-1.5 text-sm font-bold text-product-title shadow">
              ناموجود
            </span>
          </div>
        )}
      </Link>

      {/* body */}
      <div className="farsi_num flex w-full grow flex-col items-stretch justify-start p-1 text-product-title lg:p-2 lg:text-sm">
        <Link
          href={`/products/${product.slug}`}
          className="ellipsis-2 product-name mb-2 h-[40px] !leading-[20px] text-sm text-[#7E838C] transition-colors hover:text-product-price focus-ring lg:text-[14px]"
        >
          {product.title}
        </Link>

        <div className="min-h-[44px]">
          <div className="flex items-center justify-end lg:justify-between">
            {percent != null && (
              <span className="whitespace-nowrap rounded-3xl bg-badge-bg px-1.5 py-0.5 text-xs font-semibold text-badge-title max-[1023px]:absolute max-[1023px]:left-[6px] max-[639.98px]:top-[100px] sm:top-[139px]">
                {percent}%
              </span>
            )}
            <div className="flex items-center justify-center">
              <span className="flex items-center gap-1 text-[13px] text-product-price sm:text-sm lg:text-base">
                <span>{formatPrice(product.price)}</span>
                <span>تومان</span>
              </span>
            </div>
          </div>

          {product.originalPrice != null && product.originalPrice > product.price && (
            <div className="last_price flex justify-end text-[13px] text-product-discount line-through sm:text-sm">
              {formatPrice(product.originalPrice)}
            </div>
          )}
        </div>
      </div>

      {/* add to cart */}
      <motion.button
        type="button"
        whileTap={{ scale: 0.95 }}
        onClick={handleAdd}
        disabled={!product.inStock}
        aria-label={`افزودن ${product.title} به سبد خرید`}
        className={`mt-2 flex h-9 w-full items-center justify-center gap-1.5 rounded-xl text-xs font-black transition-colors focus-ring disabled:cursor-not-allowed disabled:opacity-40 ${
          added ? "bg-success text-white" : "bg-btn-bg text-btn-title hover:bg-btn-bg-hover"
        }`}
      >
        {added ? (
          <>
            <Check className="h-3.5 w-3.5" />
            اضافه شد
          </>
        ) : (
          <>
            <Plus className="h-3.5 w-3.5" />
            افزودن
          </>
        )}
      </motion.button>
    </motion.article>
  );
}
