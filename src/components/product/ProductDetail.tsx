"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  Gift,
  Layers,
  Palette,
  RefreshCcw,
  ShieldCheck,
  ShoppingCart,
  Star,
  Truck,
  Wallet,
  X,
  Zap,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import type { Product, Review, SpecKey } from "@/types";
import { SmartImage } from "@/components/ui/SmartImage";
import { Price } from "@/components/ui/Price";
import { Stars } from "@/components/ui/Stars";
import { ProductBadges } from "@/components/ui/ProductBadges";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { Button } from "@/components/ui/Button";
import { ProductGrid } from "@/components/product/ProductGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { specLabels, specOrder } from "@/lib/products";
import { relatedProducts } from "@/lib/products";
import { categoryMap } from "@/lib/categories";
import { deviceName } from "@/lib/devices";
import { isCompatible } from "@/lib/catalog";
import { galleryFor, toPersianDigits, cn } from "@/lib/utils";
import { useCartContext } from "@/components/providers/CartContext";
import { useUi } from "@/stores/ui";
import { useDevice } from "@/stores/device";
import { useCountdown, useFlashTarget } from "@/lib/hooks";

const reviewPool: Review[] = [
  {
    id: "r1",
    author: "امیر رضایی",
    rating: 5,
    date: "۳ روز پیش",
    body: "کیفیت ساخت عالی بود، دقیقاً مثل توضیحات سایت. ارسال هم خیلی سریع انجام شد.",
  },
  {
    id: "r2",
    author: "سارا محمدی",
    rating: 4,
    date: "۱ هفته پیش",
    body: "کالا اصل بود و بسته‌بندی تمیزی داشت. فقط کاش رنگ‌بندی بیشتری موجود بود.",
  },
  {
    id: "r3",
    author: "محمد اکبری",
    rating: 5,
    date: "۲ هفته پیش",
    body: "با گوشی خودم کاملاً سازگار بود، بدون مشکل شارژ می‌شود. پیشنهاد می‌کنم.",
  },
];

function SpecIcon({ label }: { label: string }) {
  return (
    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
      <Layers className="h-4 w-4" />
      <span className="sr-only">{label}</span>
    </span>
  );
}

export function ProductDetail({ product }: { product: Product }) {
  const router = useRouter();
  const { addItem } = useCartContext();
  const showToast = useUi((s) => s.showToast);
  const { modelId, clear: clearDevice } = useDevice();

  const gallery = useMemo(() => {
    const imgs = product.images.filter((img): img is string => !!img);
    if (imgs.length > 1) return imgs;
    return galleryFor(imgs[0]);
  }, [product.images]);
  const [activeImage, setActiveImage] = useState(0);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<"description" | "reviews">("description");

  const colors = product.colors ?? [];
  const [selectedColor, setSelectedColor] = useState<string | undefined>(
    colors[0]?.title,
  );
  const activeColor = colors.find((c) => c.title === selectedColor) ?? colors[0];

  // keep the gallery pointed at a valid frame of the *current* product
  const galleryIndex = gallery.length > 0 ? Math.min(activeImage, gallery.length - 1) : 0;

  useEffect(() => {
    setActiveImage(0);
    setSelectedColor(product.colors?.[0]?.title);
  }, [product.slug, product.colors]);

  const category = categoryMap.get(product.category);
  const compatible = modelId ? isCompatible(product, modelId) : null;

  const flashTarget = useFlashTarget(product.flashHours ?? 12, product.id);
  const { hours, minutes, seconds, done } = useCountdown(
    product.isFlashDeal ? flashTarget : null,
  );

  const specs = specOrder
    .filter((key) => product.specs[key as SpecKey])
    .map((key) => ({ key: key as SpecKey, label: specLabels[key], value: product.specs[key as SpecKey]! }));

  const handleAdd = () => {
    if (product.stockCount <= 0) return;
    addItem(product, activeColor?.title ?? colors[0]?.title ?? "پیش‌فرض", qty);
    showToast("به سبد خرید اضافه شد");
  };

  return (
    <div>
      {/* breadcrumb */}
      <nav className="mb-5 flex flex-wrap items-center gap-1.5 text-xs font-semibold text-muted">
        <Link href="/" className="transition-colors hover:text-primary">
          خانه
        </Link>
        <ChevronLeft className="h-3.5 w-3.5" />
        <Link href="/products" className="transition-colors hover:text-primary">
          فروشگاه
        </Link>
        <ChevronLeft className="h-3.5 w-3.5" />
        <Link
          href={`/products?category=${product.category}`}
          className="transition-colors hover:text-primary"
        >
          {category?.title}
        </Link>
        <ChevronLeft className="h-3.5 w-3.5" />
        <span className="line-clamp-1 max-w-[14rem] text-ink">{product.title}</span>
      </nav>

      <div className="grid gap-6 lg:grid-cols-2 lg:gap-10">
        {/* gallery */}
        <div className="lg:sticky lg:top-32 lg:self-start">
          <div className="relative overflow-hidden rounded-3xl border border-line bg-elevated/60 backdrop-blur">
            <div className="group relative aspect-square overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={galleryIndex}
                  initial={{ opacity: 1, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <SmartImage
                    src={gallery[galleryIndex]}
                    alt={product.title}
                    category={product.category}
                    brand={product.brand}
                    fill
                    priority
                    className="h-full w-full"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    imgClassName="transition-transform duration-700 group-hover:scale-110"
                  />
                </motion.div>
              </AnimatePresence>

              {product.isFlashDeal && !done && (
                <div className="absolute right-4 top-4 flex items-center gap-1.5 rounded-xl bg-deal px-3 py-1.5 font-mono text-xs font-black tabular-nums text-white shadow-lg" dir="ltr">
                  <Zap className="h-3.5 w-3.5 animate-pulse" />
                  {toPersianDigits(String(hours).padStart(2, "0"))}:
                  {toPersianDigits(String(minutes).padStart(2, "0"))}:
                  {toPersianDigits(String(seconds).padStart(2, "0"))}
                </div>
              )}
            </div>

            {/* thumbnails */}
            {gallery.length > 1 && (
              <div className="flex gap-2 border-t border-line p-3">
                {gallery.map((src, i) => (
                  <button
                    key={src + i}
                    type="button"
                    onClick={() => setActiveImage(i)}
                    aria-label={`نمای ${i + 1}`}
                    className={cn(
                      "relative h-16 w-16 overflow-hidden rounded-xl border-2 transition-all focus-ring",
                      i === galleryIndex
                        ? "border-primary"
                        : "border-transparent opacity-70 hover:opacity-100",
                    )}
                  >
                    <SmartImage
                      src={src}
                      alt=""
                      category={product.category}
                      brand=""
                      fill
                      className="h-full w-full"
                      sizes="64px"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* mini specs */}
          <div className="mt-4 grid grid-cols-3 gap-2">
            {[
              { icon: ShieldCheck, label: "گارانتی سلامت", hint: "۷ روز" },
              { icon: Truck, label: "ارسال سریع", hint: "۲۴ ساعته" },
              { icon: RefreshCcw, label: "بازگشت کالا", hint: "بدون قید" },
            ].map((t) => (
              <div
                key={t.label}
                className="flex flex-col items-center gap-1 rounded-xl border border-line bg-elevated/60 px-2 py-3 text-center backdrop-blur"
              >
                <t.icon className="h-5 w-5 text-primary" strokeWidth={1.8} />
                <span className="text-[11px] font-bold">{t.label}</span>
                <span className="text-[10px] text-muted">{t.hint}</span>
              </div>
            ))}
          </div>
        </div>

        {/* info */}
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-primary/10 px-2 py-1 text-[11px] font-bold text-primary">
              {category?.title}
            </span>
            <span className="rounded-md bg-elevated px-2 py-1 text-[11px] font-bold text-muted">
              برند {product.brand}
            </span>
            <ProductBadges badges={product.badges} size="sm" />
          </div>

          <h1 className="mt-3 text-xl font-black leading-snug tracking-tight md:text-[1.7rem]">
            {product.title}
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <Stars rating={product.rating} reviewCount={product.reviewCount} size="md" />
            <span className="text-xs font-semibold text-muted">
              {toPersianDigits(product.soldCount)} فروش
            </span>
          </div>

          {/* color selection */}
          {colors.length > 0 && activeColor && (
            <div className="mt-5 rounded-2xl border border-line bg-elevated/50 p-4 backdrop-blur">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="flex items-center gap-2 text-sm font-extrabold">
                  <Palette className="h-4 w-4 text-primary" />
                  رنگ
                </span>
                {colors.length > 1 && (
                  <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-bold text-primary">
                    {activeColor.title}
                  </span>
                )}
              </div>

              {colors.length > 1 ? (
                <div className="mt-3 flex flex-wrap gap-2">
                  {colors.map((color) => {
                    const selected = color.title === activeColor.title;
                    return (
                      <button
                        key={color.title}
                        type="button"
                        onClick={() => setSelectedColor(color.title)}
                        aria-pressed={selected}
                        aria-label={`رنگ ${color.title}`}
                        className={cn(
                          "flex flex-col items-center gap-1.5 rounded-xl border px-3 py-2 transition-all focus-ring",
                          selected
                            ? "border-primary bg-primary/5 shadow-card"
                            : "border-line bg-elevated/70 hover:border-primary/50 hover:bg-elevated",
                        )}
                      >
                        <span
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-black/10"
                          style={{ backgroundColor: color.hex }}
                        >
                          {selected && (
                            <Check
                              className="h-4 w-4 text-white drop-shadow-[0_1px_2px_rgb(0_0_0/0.55)]"
                              strokeWidth={3}
                            />
                          )}
                        </span>
                        <span className="text-[11px] font-bold text-ink">
                          {color.title}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="mt-3 flex items-center gap-2.5 rounded-xl border border-line bg-elevated/70 px-3 py-2.5">
                  <span
                    className="h-6 w-6 shrink-0 rounded-full border border-black/10"
                    style={{ backgroundColor: activeColor.hex }}
                  />
                  <span className="text-sm font-bold">
                    رنگ: <span className="text-primary">{activeColor.title}</span>
                  </span>
                </div>
              )}
            </div>
          )}

          {/* price box */}
          <div className="mt-5 rounded-2xl border border-line bg-gradient-to-l from-primary/10 to-accent/10 p-4 backdrop-blur">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <Price
                price={product.price}
                originalPrice={product.originalPrice}
                size="lg"
                showDiscountPill
              />
              <span
                className={cn(
                  "flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-bold",
                  product.inStock
                    ? "bg-success/15 text-success"
                    : "bg-line/70 text-muted",
                )}
              >
                <span
                  className={cn(
                    "h-2 w-2 rounded-full",
                    product.inStock ? "bg-success animate-pulse" : "bg-muted",
                  )}
                />
                {product.inStock
                  ? `${toPersianDigits(product.stockCount)} عدد در انبار`
                  : "ناموجود"}
              </span>
            </div>

            {product.gift && (
              <p className="mt-3 flex items-center gap-2 rounded-xl bg-amber-400/15 px-3 py-2 text-xs font-bold text-amber-600 dark:text-amber-400">
                <Gift className="h-4 w-4" />
                هدیه این محصول: {product.gift}
              </p>
            )}
          </div>

          {/* device compatibility status */}
          <AnimatePresence>
            {modelId && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className={cn(
                  "mt-4 flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-sm font-bold",
                  compatible
                    ? "border-success/40 bg-success/10 text-success"
                    : "border-deal/40 bg-deal/10 text-deal",
                )}
              >
                <span className="flex items-center gap-2">
                  {compatible ? "✓" : "✗"} این محصول{" "}
                  {compatible ? "سازگار" : "ناسازگار"} با {deviceName(modelId)} است
                </span>
                <button
                  type="button"
                  onClick={clearDevice}
                  className="flex items-center gap-1 rounded-lg px-2 py-1 text-xs underline-offset-4 hover:underline"
                >
                  <X className="h-3.5 w-3.5" />
                  حذف دستگاه
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          <p className="mt-4 text-sm leading-relaxed text-muted">
            {product.shortDescription}
          </p>

          {product.stockCount > 0 && (
            <p className="mt-4 inline-flex items-center gap-2 rounded-xl bg-success/15 px-4 py-2.5 text-base font-black text-success shadow-card">
              <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-success" />
              موجودی: {toPersianDigits(product.stockCount)} عدد
            </p>
          )}

          {/* actions */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <QuantityStepper
              value={qty}
              onChange={setQty}
              max={
                Number.isFinite(product.stockCount)
                  ? Math.max(1, product.stockCount)
                  : undefined
              }
            />
            <Button
              size="lg"
              variant="primary"
              disabled={!product.inStock}
              onClick={handleAdd}
              className="flex-1 min-w-[13rem]"
            >
              <ShoppingCart className="h-5 w-5" />
              افزودن به سبد خرید
            </Button>
            <Button
              size="lg"
              variant="deal"
              disabled={!product.inStock}
              onClick={() => {
                handleAdd();
                router.push("/checkout");
              }}
              className="flex-1 min-w-[10rem]"
            >
              خرید سریع
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </div>

          {/* specs */}
          <div className="mt-8">
            <h2 className="mb-3 flex items-center gap-2 text-base font-extrabold">
              <Layers className="h-5 w-5 text-primary" />
              مشخصات فنی
            </h2>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {specs.map((spec) => (
                <motion.div
                  key={spec.key}
                  initial={{ opacity: 0, x: 12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35 }}
                  className="flex items-center gap-3 rounded-xl border border-line bg-elevated/60 p-3 backdrop-blur"
                >
                  <SpecIcon label={spec.label} />
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold text-muted">{spec.label}</p>
                    <p className="truncate text-sm font-bold">{spec.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* tabs */}
          <div className="mt-8">
            <div className="flex gap-1 rounded-xl border border-line bg-elevated/50 p-1 backdrop-blur">
              {(
                [
                  { id: "description", label: "توضیحات" },
                  { id: "reviews", label: `نظرات (${toPersianDigits(reviewPool.length)})` },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={cn(
                    "relative flex-1 rounded-lg px-4 py-2.5 text-sm font-bold transition-colors focus-ring",
                    tab === t.id ? "text-white dark:text-slate-950" : "text-muted hover:text-ink",
                  )}
                >
                  {tab === t.id && (
                    <motion.span
                      layoutId="pdp-tab"
                      className="absolute inset-0 rounded-lg bg-primary"
                      transition={{ type: "spring", stiffness: 400, damping: 34 }}
                    />
                  )}
                  <span className="relative">{t.label}</span>
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={tab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="mt-4"
              >
                {tab === "description" ? (
                  <div className="space-y-3 rounded-2xl border border-line bg-elevated/50 p-5 text-sm leading-relaxed text-muted backdrop-blur">
                    {product.description.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {product.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-line bg-surface px-3 py-1 text-[11px] font-bold text-muted"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {reviewPool.map((review) => (
                      <div
                        key={review.id}
                        className="rounded-2xl border border-line bg-elevated/50 p-4 backdrop-blur"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="flex items-center gap-2.5">
                            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-primary/30 to-accent/30 text-xs font-black text-ink">
                              {review.author.slice(0, 1)}
                            </span>
                            <span className="text-sm font-extrabold">{review.author}</span>
                          </span>
                          <span className="text-[11px] text-muted">{review.date}</span>
                        </div>
                        <div className="mt-2 flex items-center gap-1">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={cn(
                                "h-3.5 w-3.5",
                                i < review.rating
                                  ? "fill-amber-400 text-amber-400"
                                  : "text-line",
                              )}
                            />
                          ))}
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-muted">
                          {review.body}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* payment methods */}
          <div className="mt-6 flex flex-wrap items-center gap-4 rounded-2xl border border-line bg-elevated/50 px-4 py-3 text-xs font-semibold text-muted backdrop-blur">
            <span className="flex items-center gap-1.5">
              <Wallet className="h-4 w-4 text-primary" />
              پرداخت امن اینترنتی
            </span>
            <span className="flex items-center gap-1.5">
              <Truck className="h-4 w-4 text-primary" />
              پرداخت در محل (تهران)
            </span>
            <span className="flex items-center gap-1.5">
              <Zap className="h-4 w-4 text-primary" />
              ارسال اکسپرس ۲ ساعته
            </span>
          </div>
        </div>
      </div>

      {/* related */}
      <section className="mt-14 md:mt-20">
        <SectionHeading
          title="محصولات مرتبط"
          description="این کالاها هم ممکن است نیازت را برطرف کنند."
          href={`/products?category=${product.category}`}
        />
        <ProductGrid products={relatedProducts(product, 4)} />
      </section>
    </div>
  );
}
