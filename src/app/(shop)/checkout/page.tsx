"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  MapPin,
  Package,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { useState } from "react";
import { useCartContext } from "@/components/providers/CartContext";
import { getProductById } from "@/lib/products";
import { SmartImage } from "@/components/ui/SmartImage";
import { formatPrice, toPersianDigits, cn } from "@/lib/utils";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/cart-config";

const shippingMethods = [
  { id: "post", label: "پست پیشتاز", hint: "۲ تا ۴ روز کاری", price: 89_000 },
  { id: "express", label: "اکسپرس تهران", hint: "تحویل کمتر از ۳ ساعت", price: 159_000 },
  { id: "pickup", label: "دریافت حضوری", hint: "تهران، خیابان آزادی", price: 0 },
];

export default function CheckoutPage() {
  const { items: lines, totalItems: count, subtotal, clearCart } = useCartContext();

  const [method, setMethod] = useState("post");
  const [placed, setPlaced] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const shipping =
    method === "pickup"
      ? 0
      : method === "express"
        ? shippingMethods[1].price
        : subtotal >= FREE_SHIPPING_THRESHOLD
          ? 0
          : shippingMethods[0].price;

  const total = subtotal + shipping;

  const placeOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      const code = `ZY-${Math.floor(100000 + Math.random() * 900000)}`;
      setPlaced(code);
      setSubmitting(false);
      clearCart();
    }, 1200);
  };

  if (placed) {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center gap-4 py-16 text-center">
        <motion.span
          initial={{ scale: 0, rotate: -30 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 16 }}
          className="flex h-24 w-24 items-center justify-center rounded-full bg-success/15 text-success"
        >
          <CheckCircle2 className="h-12 w-12" strokeWidth={1.6} />
        </motion.span>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <h1 className="text-2xl font-black">سفارش شما ثبت شد 🎉</h1>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            کد پیگیری سفارش:
            <span className="mx-1 font-mono font-black text-primary" dir="ltr">
              {placed}
            </span>
            — پیامک تأیید تا چند لحظه دیگر ارسال می‌شود.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-4 flex flex-wrap justify-center gap-3"
        >
          <Link
            href="/products"
            className="inline-flex h-12 items-center gap-2 rounded-xl bg-primary px-6 text-sm font-black text-white transition-all hover:bg-primary-700 active:scale-95 focus-ring dark:text-slate-950"
          >
            ادامه خرید
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <Link
            href="/"
            className="inline-flex h-12 items-center rounded-xl border border-line bg-elevated/70 px-6 text-sm font-bold text-ink transition-colors hover:border-primary/50 hover:text-primary focus-ring"
          >
            بازگشت به خانه
          </Link>
        </motion.div>
      </div>
    );
  }

  if (count === 0) {
    return (
      <div className="flex flex-col items-center gap-4 py-20 text-center">
        <span className="flex h-20 w-20 items-center justify-center rounded-3xl bg-elevated text-muted shadow-card">
          <ShoppingBag className="h-9 w-9" />
        </span>
        <h1 className="text-xl font-black">سبد خرید خالی است</h1>
        <p className="max-w-sm text-sm text-muted">
          برای ثبت سفارش ابتدا محصولی به سبد خرید اضافه کنید.
        </p>
        <Link
          href="/products"
          className="inline-flex h-11 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-black text-white transition-all hover:bg-primary-700 focus-ring dark:text-slate-950"
        >
          رفتن به فروشگاه
          <ArrowLeft className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div>
      <nav className="mb-4 text-xs font-semibold text-muted">
        <Link href="/" className="transition-colors hover:text-primary">
          خانه
        </Link>{" "}
        / سبد خرید / <span className="text-ink">تسویه و پرداخت</span>
      </nav>

      <h1 className="mb-6 text-2xl font-black tracking-tight md:text-3xl">
        تسویه و پرداخت
      </h1>

      <form
        onSubmit={placeOrder}
        className="grid gap-6 lg:grid-cols-[1fr_380px] lg:gap-8"
      >
        {/* form */}
        <div className="space-y-5">
          <section className="rounded-2xl border border-line bg-elevated/60 p-5 backdrop-blur">
            <h2 className="mb-4 flex items-center gap-2 text-base font-extrabold">
              <MapPin className="h-5 w-5 text-primary" />
              اطلاعات گیرنده
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="نام و نام خانوادگی" placeholder="مثلاً علی رضایی" required />
              <Input
                label="شماره موبایل"
                placeholder="0912xxxxxxx"
                type="tel"
                dir="ltr"
                required
              />
              <div className="sm:col-span-2">
                <Input label="نشانی" placeholder="استان، شهر، خیابان، پلاک" required />
              </div>
              <Input label="کد پستی" placeholder="1234567890" dir="ltr" />
              <Input label="کد تخفیف (اختیاری)" placeholder="ZHYSUMMER" />
            </div>
          </section>

          <section className="rounded-2xl border border-line bg-elevated/60 p-5 backdrop-blur">
            <h2 className="mb-4 flex items-center gap-2 text-base font-extrabold">
              <Truck className="h-5 w-5 text-primary" />
              روش ارسال
            </h2>
            <div className="space-y-2.5">
              {shippingMethods.map((m) => {
                const price =
                  m.id === "post" && subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : m.price;
                return (
                  <label
                    key={m.id}
                    className={cn(
                      "flex cursor-pointer items-center justify-between gap-3 rounded-xl border p-4 transition-all",
                      method === m.id
                        ? "border-primary bg-primary/10 shadow-[0_8px_24px_-18px_rgb(var(--c-primary)/0.9)]"
                        : "border-line bg-surface/60 hover:border-primary/40",
                    )}
                  >
                    <span className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="shipping"
                        checked={method === m.id}
                        onChange={() => setMethod(m.id)}
                        className="h-4 w-4 accent-[rgb(var(--c-primary))]"
                      />
                      <span>
                        <span className="block text-sm font-bold">{m.label}</span>
                        <span className="text-[11px] text-muted">
                          {m.id === "post" && price === 0 ? "رایگان (بالای ۳ میلیون)" : m.hint}
                        </span>
                      </span>
                    </span>
                    <span className="text-sm font-black text-primary">
                      {price === 0 ? "رایگان" : `${formatPrice(price)} تومان`}
                    </span>
                  </label>
                );
              })}
            </div>
          </section>

          <section className="rounded-2xl border border-line bg-elevated/60 p-5 backdrop-blur">
            <h2 className="mb-3 flex items-center gap-2 text-base font-extrabold">
              <CreditCard className="h-5 w-5 text-primary" />
              پرداخت
            </h2>
            <label className="flex items-center gap-3 rounded-xl border border-success/40 bg-success/10 p-4 text-sm font-semibold">
              <input
                type="radio"
                name="payment"
                defaultChecked
                className="h-4 w-4 accent-[rgb(var(--c-success))]"
              />
              پرداخت امن اینترنتی (درگاه بانکی — نماد اعتماد)
            </label>
            <p className="mt-2 text-[11px] leading-relaxed text-muted">
              در این دموی نمایشی، هیچ مبلغی کسر نخواهد شد و سفارش به‌صورت آزمایشی ثبت
              می‌شود.
            </p>
          </section>
        </div>

        {/* summary */}
        <aside className="lg:sticky lg:top-32 lg:self-start">
          <div className="rounded-2xl border border-line bg-elevated/70 p-5 shadow-card backdrop-blur">
            <h2 className="mb-4 flex items-center gap-2 text-base font-extrabold">
              <Package className="h-5 w-5 text-primary" />
              خلاصه سفارش ({toPersianDigits(count)} کالا)
            </h2>

            <ul className="mb-4 max-h-72 space-y-3 overflow-y-auto pl-1">
              {lines.map((line) => {
                const product = getProductById(line.productId);
                return (
                <li key={`${line.productId}-${line.color}`} className="flex gap-3">
                  <SmartImage
                    src={line.image}
                    alt={line.title}
                    category={product?.category ?? "cables"}
                    brand=""
                    className="h-14 w-14 shrink-0 rounded-lg border border-line bg-surface"
                    sizes="56px"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2 text-xs font-bold leading-snug">
                      {line.title}
                    </p>
                    <p className="mt-1 text-[11px] text-muted">
                      {toPersianDigits(line.quantity)} × {formatPrice(line.price)}
                    </p>
                  </div>
                </li>
                );
              })}
            </ul>

            <dl className="space-y-2 border-t border-line pt-4 text-sm">
              <Row label="قیمت کالاها" value={formatPrice(subtotal)} />
              <Row
                label="هزینه ارسال"
                value={shipping === 0 ? "رایگان" : formatPrice(shipping)}
                accent={shipping === 0}
              />
              <div className="flex items-center justify-between border-t border-line pt-3">
                <dt className="font-black">مبلغ نهایی</dt>
                <dd className="font-black text-primary">
                  {formatPrice(total)}
                  <span className="mr-1 text-[0.65em] text-muted">تومان</span>
                </dd>
              </div>
            </dl>

            <motion.button
              type="submit"
              disabled={submitting}
              whileTap={{ scale: 0.98 }}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-4 text-sm font-black text-white shadow-[0_16px_40px_-18px_rgb(var(--c-primary)/0.9)] transition-all hover:bg-primary-700 disabled:opacity-60 focus-ring dark:text-slate-950"
            >
              <AnimatePresence mode="wait">
                {submitting ? (
                  <motion.span
                    key="loading"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2"
                  >
                    در حال ثبت سفارش…
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white dark:border-slate-950/40 dark:border-t-slate-950" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="cta"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2"
                  >
                    ثبت سفارش و پرداخت
                    <ArrowLeft className="h-4 w-4" />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            <p className="mt-3 text-center text-[11px] text-muted">
              با ثبت سفارش، قوانین بازگشت کالا را می‌پذیرید.
            </p>
          </div>
        </aside>
      </form>
    </div>
  );
}

function Row({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div className="flex items-center justify-between">
      <dt className="text-muted">{label}</dt>
      <dd className={cn("font-bold tabular-nums", accent && "text-success")}>{value}</dd>
    </div>
  );
}

function Input({
  label,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-bold text-muted">{label}</span>
      <input
        {...props}
        className="h-12 w-full rounded-xl border border-line bg-surface px-4 text-sm font-semibold text-ink outline-none transition-colors placeholder:text-muted/70 focus:border-primary/60 focus-ring"
      />
    </label>
  );
}
