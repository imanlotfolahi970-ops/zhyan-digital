"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, CheckCircle2, ShoppingBag, Trash2, Truck } from "lucide-react";
import { useCartContext } from "@/components/providers/CartContext";
import { getProductById } from "@/lib/products";
import { SmartImage } from "@/components/ui/SmartImage";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { Price } from "@/components/ui/Price";
import { Button } from "@/components/ui/Button";
import { formatPrice, toPersianDigits, cn } from "@/lib/utils";
import { FREE_SHIPPING_THRESHOLD, SHIPPING_FEE } from "@/lib/cart-config";

export default function CartPage() {
  const { items, totalItems, subtotal, updateQuantity, removeItem, isLoaded } =
    useCartContext();

  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <div>
      <nav className="mb-4 text-xs font-semibold text-muted">
        <Link href="/" className="transition-colors hover:text-primary">
          خانه
        </Link>{" "}
        / <span className="text-ink">سبد خرید</span>
      </nav>

      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black tracking-tight md:text-3xl">سبد خرید</h1>
          <p className="mt-1 text-xs font-semibold text-muted">
            {toPersianDigits(totalItems)} کالا
          </p>
        </div>
      </div>

      {!isLoaded ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-line bg-elevated/50 px-4 py-16 text-center backdrop-blur">
          <p className="text-sm font-semibold text-muted">در حال بارگذاری...</p>
        </div>
      ) : items.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-line bg-elevated/50 px-4 py-16 text-center backdrop-blur">
          <motion.span
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="flex h-20 w-20 items-center justify-center rounded-3xl bg-elevated text-muted shadow-card"
          >
            <ShoppingBag className="h-9 w-9" />
          </motion.span>
          <p className="font-extrabold">سبد خرید خالی است</p>
          <p className="max-w-[15rem] text-xs leading-relaxed text-muted">
            هنوز محصولی انتخاب نکرده‌اید؛ از پیشنهاد شگفت‌انگیز شروع کنید.
          </p>
          <Button href="/products" size="sm" className="mt-1">
            مشاهده محصولات
          </Button>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1fr_320px] lg:gap-8">
          {/* items */}
          <ul className="space-y-3">
            <AnimatePresence initial={false}>
              {items.map((line) => {
                const product = getProductById(line.productId);
                const swatch =
                  line.colorHex ??
                  product?.colors?.find((c) => c.title === line.color)?.hex;
                return (
                  <motion.li
                    key={`${line.productId}-${line.color}`}
                    layout
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <div className="flex gap-3 rounded-2xl border border-line bg-elevated/60 p-3 backdrop-blur">
                      <Link
                        href={`/products/${product?.slug ?? line.productId}`}
                        className="shrink-0"
                      >
                        <SmartImage
                          src={line.image}
                          alt={line.title}
                          category={product?.category ?? "cables"}
                          brand=""
                          className="h-20 w-20 rounded-xl border border-line bg-surface"
                          sizes="80px"
                        />
                      </Link>

                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            href={`/products/${product?.slug ?? line.productId}`}
                            className="line-clamp-2 text-sm font-bold leading-snug hover:text-primary"
                          >
                            {line.title}
                          </Link>
                          <button
                            type="button"
                            onClick={() => removeItem(line.productId, line.color)}
                            aria-label="حذف"
                            className="shrink-0 rounded-lg p-1.5 text-muted transition-all hover:bg-deal/10 hover:text-deal focus-ring"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        {line.color && (
                          <p className="mt-1 flex items-center gap-1.5 text-[11px] text-muted">
                            {swatch && (
                              <span
                                className="h-3 w-3 shrink-0 rounded-full border border-black/10"
                                style={{ backgroundColor: swatch }}
                              />
                            )}
                            رنگ: <span className="font-bold text-ink">{line.color}</span>
                          </p>
                        )}

                        <div className="mt-auto flex items-end justify-between gap-2 pt-2">
                          <QuantityStepper
                            size="sm"
                            value={line.quantity}
                            max={line.maxQty}
                            onChange={(q) =>
                              updateQuantity(line.productId, line.color, q)
                            }
                          />
                          <div className="text-left">
                            <Price price={line.price * line.quantity} size="sm" />
                            <p className="text-[10px] text-muted">
                              {formatPrice(line.price)} × {toPersianDigits(line.quantity)}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ul>

          {/* summary */}
          <aside className="lg:sticky lg:top-32 lg:self-start">
            <div className="mb-3 rounded-2xl border border-line bg-gradient-to-l from-primary/10 to-accent/10 px-5 py-3 backdrop-blur">
              <div className="mb-2 flex items-center justify-between text-xs font-semibold">
                <span className="flex items-center gap-1.5 text-ink">
                  <Truck className="h-4 w-4 text-primary" />
                  {remaining > 0 ? (
                    <span>
                      تا ارسال رایگان{" "}
                      <span className="text-primary">
                        {formatPrice(remaining)} تومان
                      </span>{" "}
                      مانده
                    </span>
                  ) : (
                    <span className="text-success">ارسال این سفارش رایگان است ✓</span>
                  )}
                </span>
                <span className="text-muted tabular-nums">
                  ٪{formatPrice(Math.round(progress))}
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-line/70">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-l from-primary to-accent"
                  initial={false}
                  animate={{ width: `${progress}%` }}
                  transition={{ type: "spring", stiffness: 120, damping: 22 }}
                />
              </div>
            </div>

            <div className="rounded-2xl border border-line bg-elevated/70 p-5 shadow-card backdrop-blur">
              <h2 className="mb-3 flex items-center gap-2 text-base font-extrabold">
                <ShoppingBag className="h-4 w-4 text-primary" />
                خلاصه سفارش
              </h2>

              <dl className="space-y-1.5 text-sm">
                <div className="flex justify-between">
                  <dt className="text-muted">قیمت کالاها</dt>
                  <dd className="font-semibold tabular-nums">{formatPrice(subtotal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted">هزینه ارسال</dt>
                  <dd className={cn("font-semibold", shipping === 0 && "text-success")}>
                    {shipping === 0 ? "رایگان" : formatPrice(shipping)}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-line pt-2 text-base">
                  <dt className="font-extrabold">مبلغ قابل پرداخت</dt>
                  <dd className="font-black text-primary tabular-nums">
                    {formatPrice(total)}
                    <span className="mr-1 text-[0.65em] text-muted">تومان</span>
                  </dd>
                </div>
              </dl>

              <Link
                href="/checkout"
                className="group mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary text-base font-black text-white shadow-[0_10px_30px_-12px_rgb(var(--c-primary)/0.8)] transition-all hover:bg-primary-700 active:scale-[0.98] focus-ring dark:text-slate-950"
              >
                تسویه و پرداخت
                <ArrowLeft className="h-5 w-5 transition-transform group-hover:-translate-x-1" />
              </Link>

              <Link
                href="/products"
                className="mt-2 flex h-10 w-full items-center justify-center gap-1.5 rounded-xl text-sm font-semibold text-muted transition-colors hover:text-primary focus-ring"
              >
                <CheckCircle2 className="h-4 w-4" />
                ادامه خرید
              </Link>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
