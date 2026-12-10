"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { categories } from "@/lib/categories";
import { products } from "@/lib/products";
import { CategoryIcon } from "@/components/ui/CategoryIcon";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function CategoryGrid() {
  return (
    <section>
      <SectionHeading
        eyebrow="خرید بر اساس نیاز"
        title="دسته‌بندی محصولات"
        description="از کابل و شارژر تا لوازم گیمینگ — هرچه برای دستگاهت لازم داری، همین‌جاست."
        href="/categories"
        linkLabel="همه دسته‌ها"
      />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
        {categories.map((category, i) => {
          const count = products.filter((p) => p.category === category.slug).length;
          return (
            <motion.div
              key={category.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: (i % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                href={`/products?category=${category.slug}`}
                className="group relative block h-full overflow-hidden rounded-2xl border border-line bg-elevated p-4 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 focus-ring md:p-5"
              >
                {/* gradient sweep on hover */}
                <span
                  className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background: `linear-gradient(135deg, ${category.gradient[0]}22 0%, ${category.gradient[1]}30 100%)`,
                  }}
                />

                <span className="relative">
                  <span
                    className="flex h-12 w-12 items-center justify-center rounded-2xl text-white transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 md:h-14 md:w-14"
                    style={{
                      background: `linear-gradient(135deg, ${category.gradient[0]}, ${category.gradient[1]})`,
                      boxShadow: `0 12px 28px -14px ${category.gradient[1]}`,
                    }}
                  >
                    <CategoryIcon name={category.icon} className="h-6 w-6 md:h-7 md:w-7" />
                  </span>
                </span>

                <h3 className="relative mt-3.5 flex items-center gap-1.5 text-sm font-extrabold md:text-base">
                  {category.title}
                  <ArrowLeft className="h-4 w-4 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                </h3>
                <p className="relative mt-1 line-clamp-2 text-xs leading-relaxed text-muted">
                  {category.description}
                </p>
                <span className="relative mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-primary">
                  {count} محصول
                </span>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
