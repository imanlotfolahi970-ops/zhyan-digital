"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Check, Smartphone, X } from "lucide-react";
import { deviceBrands, findBrand, findModel } from "@/lib/devices";
import { useDevice } from "@/stores/device";
import { cn } from "@/lib/utils";

/**
 * Device Compatibility selector — choose brand + model once, and every
 * product listing filters down to accessories that fit the device.
 */
export function DeviceCompatibilityBar({ compact = false }: { compact?: boolean }) {
  const { brandId, modelId, setBrand, setModel, clear } = useDevice();
  const brand = findBrand(brandId);
  const model = findModel(brandId, modelId);

  return (
    <section
      className={cn(
        "relative overflow-hidden rounded-3xl border border-line bg-elevated/70 backdrop-blur mx-4 md:mx-6 lg:mx-0",
        compact ? "p-4 md:p-5" : "p-3 sm:p-5 md:p-6",
      )}
    >
      <div className="tech-grid-bg absolute inset-0 opacity-25" />

      <div className="relative">
        <div className="flex flex-wrap items-start justify-between gap-2.5 sm:gap-4">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-xs font-bold text-primary sm:px-3 sm:py-1">
              <Smartphone className="h-3.5 w-3.5" />
              فیلتر سازگاری دستگاه
            </span>
            <h2 className="mt-2 text-base font-extrabold leading-snug sm:mt-3 sm:text-lg md:text-xl">
              لوازم جانبی سازگار با گوشی <span className="text-gradient">خودت</span> را پیدا کن
            </h2>
            <p className="mt-1 max-w-lg text-xs leading-tight text-muted sm:mt-1.5 sm:text-sm sm:leading-[1.25rem]">
              برند و مدل دستگاهت را انتخاب کن؛ فقط محصولاتی نمایش داده می‌شود که واقعاً با
              آن سازگارند.
            </p>
          </div>

          <AnimatePresence>
            {model && (
              <motion.button
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                onClick={clear}
                className="group flex items-center gap-2 rounded-xl border border-success/40 bg-success/15 px-3.5 py-2.5 text-sm font-bold text-success transition-all hover:bg-success/20 focus-ring"
              >
                <Check className="h-4 w-4" />
                انتخاب شده: {model.name}
                <X className="h-3.5 w-3.5 opacity-60 transition-opacity group-hover:opacity-100" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        {/* brands */}
        <div className="mt-3 flex flex-wrap gap-1.5 sm:mt-4 sm:gap-2">
          {deviceBrands.map((b) => (
            <motion.button
              key={b.id}
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={() => setBrand(brandId === b.id ? null : b.id)}
              className={cn(
                "rounded-xl border px-3 py-1.5 text-sm font-bold transition-all focus-ring sm:px-4 sm:py-2.5",
                brandId === b.id
                  ? "border-primary bg-primary text-white shadow-card dark:text-slate-950"
                  : "border-line bg-elevated/70 text-ink hover:border-primary/50 hover:text-primary",
              )}
            >
              {b.name}
            </motion.button>
          ))}
        </div>

        {/* models */}
        <AnimatePresence mode="wait">
          {brand && (
            <motion.div
              key={brand.id}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="mt-2.5 flex flex-wrap gap-1.5 sm:mt-3 sm:gap-2">
                {brand.models.map((m) => (
                  <motion.button
                    key={m.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.03 }}
                    type="button"
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setModel(modelId === m.id ? null : m.id)}
                    className={cn(
                      "rounded-lg border px-3.5 py-2 text-xs font-bold transition-all focus-ring",
                      modelId === m.id
                        ? "border-accent bg-accent text-white"
                        : "border-line bg-surface/70 text-muted hover:border-accent/50 hover:text-ink",
                    )}
                  >
                    {m.name}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-3 flex flex-wrap items-center gap-2 sm:mt-4 sm:gap-3">
          <Link
            href={model ? `/products?device=${model.id}` : "/products"}
            className="group inline-flex h-9 items-center gap-2 rounded-xl bg-primary px-4 text-sm font-black text-white shadow-[0_12px_30px_-14px_rgb(var(--c-primary)/0.9)] transition-all hover:bg-primary-700 active:scale-95 focus-ring dark:text-slate-950 sm:h-11 sm:px-5"
          >
            {model ? `مشاهده لوازم ${model.name}` : "مشاهده همه محصولات"}
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          </Link>
          <span className="text-xs font-medium text-muted">
            {model
              ? "فقط کالاهای سازگار با این دستگاه نمایش داده می‌شود"
              : "اول برند و مدل را انتخاب کنید"}
          </span>
        </div>
      </div>
    </section>
  );
}
