"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  CheckCircle2,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import { useEffect } from "react";
import { useCartContext } from "@/components/providers/CartContext";
import { getProductById } from "@/lib/products";
import { SmartImage } from "@/components/ui/SmartImage";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { Price } from "@/components/ui/Price";
import { Button } from "@/components/ui/Button";
import { formatPrice, cn, toPersianDigits } from "@/lib/utils";
import { FREE_SHIPPING_THRESHOLD, SHIPPING_FEE } from "@/lib/cart-config";

export function CartDrawer() {
  const {
    items: lines,
    totalItems: count,
    subtotal,
    isLoaded,
    isOpen,
    close,
    updateQuantity: setQty,
    removeItem: remove,
  } = useCartContext();

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[75]"
          initial="hidden"
          animate="visible"
          exit="hidden"
        >
          <motion.button
            aria-label="بستن سبد خرید"
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
            onClick={close}
            variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="سبد خرید"
            variants={{ hidden: { x: "-100%" }, visible: { x: 0 } }}
            transition={{ type: "spring", stiffness: 340, damping: 36 }}
            className="absolute inset-y-0 left-0 flex w-full max-w-md flex-col border-l border-line bg-surface shadow-drawer"
          >
            {/* header */}
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/15 text-primary">
                  <ShoppingBag className="h-[18px] w-[18px]" />
                </span>
                <div>
                  <h2 className="text-base font-extrabold">سبد خرید</h2>
                  <p className="text-[11px] text-muted">
                    {toPersianDigits(count)} کالا
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="بستن"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-line text-muted transition-all hover:text-ink focus-ring hover:rotate-90"
              >
                <X className="h-[18px] w-[18px]" />
              </button>
            </div>

            {/* free shipping progress */}
            {lines.length > 0 && (
              <div className="border-b border-line bg-gradient-to-l from-primary/10 to-accent/10 px-5 py-3">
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
            )}

            {/* items */}
            <div className="flex-1 overflow-y-auto px-4 py-4">
              {lines.length === 0 ? (
                !isLoaded ? (
                  <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
                    <p className="text-sm font-semibold text-muted">
                      در حال بارگذاری...
                    </p>
                  </div>
                ) : (
                <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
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
                  <span onClick={close}>
                    <Button href="/products" size="sm" className="mt-1">
                      شروع خرید
                    </Button>
                  </span>
                </div>
                )
              ) : (
                <ul className="space-y-3">
                  <AnimatePresence initial={false}>
                    {lines.map((line) => {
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
                            onClick={close}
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
                                onClick={close}
                                className="line-clamp-2 text-sm font-bold leading-snug hover:text-primary"
                              >
                                {line.title}
                              </Link>
                              <button
                                type="button"
                                onClick={() => remove(line.productId, line.color)}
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
                                  setQty(line.productId, line.color, q)
                                }
                              />
                              <div className="text-left">
                                <Price price={line.price * line.quantity} size="sm" />
                                {line.quantity > 1 && (
                                  <p className="text-[10px] text-muted">
                                    {formatPrice(line.price)} × {toPersianDigits(line.quantity)}
                                  </p>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.li>
                      );
                    })}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {/* footer */}
            {lines.length > 0 && (
              <div className="border-t border-line bg-elevated/70 px-5 py-4 backdrop-blur">
                <dl className="mb-3 space-y-1.5 text-sm">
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
                  onClick={close}
                  className="group mb-2 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary text-base font-black text-white shadow-[0_10px_30px_-12px_rgb(var(--c-primary)/0.8)] transition-all hover:bg-primary-700 active:scale-[0.98] focus-ring dark:text-slate-950"
                >
                  تسویه و پرداخت
                  <ArrowLeft className="h-5 w-5 transition-transform group-hover:-translate-x-1" />
                </Link>

                <button
                  type="button"
                  onClick={close}
                  className="flex h-10 w-full items-center justify-center gap-1.5 rounded-xl text-sm font-semibold text-muted transition-colors hover:text-primary focus-ring"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  ادامه خرید
                </button>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
