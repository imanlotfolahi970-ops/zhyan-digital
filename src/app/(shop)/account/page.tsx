"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, KeyRound, LogIn, Mail, Phone, UserRound, Zap } from "lucide-react";
import { useState } from "react";
import { useUi } from "@/stores/ui";
import { useCartContext } from "@/components/providers/CartContext";

const benefits = [
  "پیگیری لحظه‌ای سفارش‌ها",
  "تاریخچه خرید و فاکتورهای الکترونیکی",
  "اعمال خودکار کد تخفیف‌های اختصاصی",
  "اولویت در پشتیبانی و گارانتی",
];

export default function AccountPage() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [submitted, setSubmitted] = useState(false);
  const showToast = useUi((s) => s.showToast);
  const { totalItems: cartCount } = useCartContext();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    showToast(mode === "login" ? "ورود موفق — خوش آمدید" : "حساب شما ساخته شد");
    setTimeout(() => setSubmitted(false), 2200);
  };

  return (
    <div className="mx-auto max-w-5xl">
      <div className="grid overflow-hidden rounded-3xl border border-line bg-elevated/60 shadow-card backdrop-blur md:grid-cols-2">
        {/* visual side */}
        <div className="relative hidden flex-col justify-between bg-gradient-to-br from-primary/15 via-accent/10 to-primary/10 p-8 md:flex">
          <div className="tech-grid-bg absolute inset-0 opacity-25" />
          <div className="relative">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white shadow-card dark:text-slate-950">
              <Zap className="h-6 w-6" fill="currentColor" />
            </span>
            <h2 className="mt-5 text-2xl font-black leading-snug">
              حساب کاربری ژیان دیجیتال
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              با ورود به حساب، تجربه خرید سریع‌تر و پیگیری شفاف‌تری خواهی داشت.
            </p>
          </div>

          <ul className="relative space-y-3">
            {benefits.map((b, i) => (
              <motion.li
                key={b}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + i * 0.08 }}
                className="flex items-center gap-2.5 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2.5 text-sm font-semibold backdrop-blur"
              >
                <CheckCircle2 className="h-[18px] w-[18px] shrink-0 text-success" />
                {b}
              </motion.li>
            ))}
          </ul>
        </div>

        {/* form side */}
        <div className="p-6 md:p-8">
          <div className="mb-5 flex gap-1 rounded-xl border border-line bg-surface p-1">
            {(
              [
                { id: "login", label: "ورود", icon: LogIn },
                { id: "register", label: "ثبت‌نام", icon: UserRound },
              ] as const
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={`relative flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2.5 text-sm font-bold transition-colors focus-ring ${
                  mode === m.id ? "text-white dark:text-slate-950" : "text-muted hover:text-ink"
                }`}
              >
                {mode === m.id && (
                  <motion.span
                    layoutId="auth-tab"
                    className="absolute inset-0 rounded-lg bg-primary"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                )}
                <m.icon className="relative h-4 w-4" />
                <span className="relative">{m.label}</span>
              </button>
            ))}
          </div>

          <form onSubmit={submit} className="space-y-4">
            <AnimatePresence mode="wait">
              {mode === "register" && (
                <motion.div
                  key="name"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <Field icon={UserRound} label="نام و نام خانوادگی" placeholder="مثلاً علی رضایی" />
                </motion.div>
              )}
            </AnimatePresence>

            <Field
              icon={Phone}
              label="شماره موبایل"
              placeholder="0912xxxxxxx"
              type="tel"
              dir="ltr"
            />

            <Field icon={KeyRound} label="رمز عبور" placeholder="••••••••" type="password" />

            <div className="flex items-center justify-between text-xs">
              <label className="flex cursor-pointer items-center gap-2 font-semibold text-muted">
                <input type="checkbox" defaultChecked className="h-4 w-4 accent-[rgb(var(--c-primary))]" />
                مرا به خاطر بسپار
              </label>
              <button type="button" className="font-bold text-primary hover:underline">
                فراموشی رمز؟
              </button>
            </div>

            <button
              type="submit"
              className="relative flex h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-primary text-sm font-black text-white shadow-[0_14px_34px_-16px_rgb(var(--c-primary)/0.9)] transition-all hover:bg-primary-700 active:scale-[0.98] focus-ring dark:text-slate-950"
            >
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.span
                    key="done"
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.6, opacity: 0 }}
                    className="flex items-center gap-2"
                  >
                    <CheckCircle2 className="h-5 w-5" />
                    انجام شد
                  </motion.span>
                ) : (
                  <motion.span
                    key="submit"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2"
                  >
                    <Mail className="h-[18px] w-[18px]" />
                    {mode === "login" ? "ورود به حساب" : "ساخت حساب کاربری"}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </form>

          <p className="mt-4 text-center text-xs leading-relaxed text-muted">
            با ورود، قوانین و شرایط استفاده از خدمات ژیان دیجیتال را می‌پذیرید.
          </p>

          {cartCount > 0 && (
            <Link
              href="/checkout"
              className="mt-3 flex h-11 items-center justify-center gap-2 rounded-xl border border-line bg-elevated/70 text-sm font-bold text-ink transition-colors hover:border-primary/50 hover:text-primary focus-ring"
            >
              ادامه خرید ({cartCount} کالا در سبد)
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({
  icon: Icon,
  label,
  placeholder,
  type = "text",
  dir,
}: {
  icon: typeof Phone;
  label: string;
  placeholder: string;
  type?: string;
  dir?: "ltr" | "rtl";
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-bold text-muted">{label}</span>
      <span className="relative block">
        <Icon className="absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        <input
          type={type}
          required
          dir={dir}
          placeholder={placeholder}
          className="h-12 w-full rounded-xl border border-line bg-surface pr-10 pl-4 text-sm font-semibold text-ink outline-none transition-colors placeholder:text-muted/70 focus:border-primary/60 focus-ring"
        />
      </span>
    </label>
  );
}
