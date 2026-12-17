import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { CategoryGrid } from "@/components/home/CategoryGrid";

export const metadata: Metadata = {
  title: "دسته‌بندی‌ها",
  description: "همه دسته‌بندی‌های لوازم جانبی موبایل، گیمینگ و تکنولوژی",
};

export default function CategoriesPage() {
  return (
    <div>
      <nav className="mb-4 flex items-center gap-1.5 text-xs font-semibold text-muted">
        <Link href="/" className="transition-colors hover:text-primary">
          خانه
        </Link>
        <ChevronLeft className="h-3.5 w-3.5" />
        <span className="text-ink">دسته‌بندی‌ها</span>
      </nav>

      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black tracking-tight md:text-3xl">
            دسته‌بندی محصولات
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
            هشت دسته تخصصی برای هرچه سریع‌تر رسیدن به محصول مورد نظرت — از کابل و شارژر
            تا لوازم گیمینگ.
          </p>
        </div>
        <Link
          href="/products"
          className="inline-flex h-11 items-center rounded-xl bg-primary px-5 text-sm font-black text-white transition-all hover:bg-primary-700 active:scale-95 focus-ring dark:text-slate-950"
        >
          مشاهده همه محصولات
        </Link>
      </div>

      <CategoryGrid showHeading={false} />
    </div>
  );
}
