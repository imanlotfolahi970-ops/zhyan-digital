import Link from "next/link";
import { Compass, Home, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="container flex min-h-[70vh] flex-col items-center justify-center gap-4 pb-16 pt-6 text-center md:pb-12 md:pt-8">
      <span className="relative flex h-24 w-24 items-center justify-center rounded-3xl bg-elevated text-primary shadow-card">
        <Compass className="h-12 w-12" strokeWidth={1.5} />
        <span className="absolute -right-2 -top-2 rounded-full bg-deal px-2.5 py-1 text-xs font-black text-white">
          ۴۰۴
        </span>
      </span>
      <h1 className="text-2xl font-black">صفحه‌ای که دنبالش بودی پیدا نشد</h1>
      <p className="max-w-md text-sm leading-relaxed text-muted">
        ممکن است آدرس تغییر کرده باشد یا محصول از فروشگاه حذف شده باشد. از جستجو یا
        دسته‌بندی‌ها استفاده کن.
      </p>
      <div className="mt-2 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex h-11 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-black text-white transition-all hover:bg-primary-700 active:scale-95 focus-ring dark:text-slate-950"
        >
          <Home className="h-4 w-4" />
          بازگشت به خانه
        </Link>
        <Link
          href="/products"
          className="inline-flex h-11 items-center gap-2 rounded-xl border border-line bg-elevated/70 px-5 text-sm font-bold text-ink transition-colors hover:border-primary/50 hover:text-primary focus-ring"
        >
          <Search className="h-4 w-4" />
          مشاهده محصولات
        </Link>
      </div>
    </div>
  );
}
