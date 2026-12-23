"use client";

import { bestSellers } from "@/lib/catalog";
import { ProductCard } from "@/components/product/ProductCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function BestSellers() {
  const items = bestSellers(8);

  return (
    <section className="px-4 md:px-6 lg:px-0">
      <SectionHeading
        eyebrow="انتخاب مشتریان"
        title="پرفروش‌ترین محصولات"
        description="محصولاتی که بیشترین تعداد فروش و رضایت مشتری را در ماه گذشته داشته‌اند."
        href="/products?sort=bestsellers"
      />
      <div className="grid grid-cols-2 gap-2.5 md:flex md:gap-3 md:overflow-x-auto [&>*]:shrink-0">
        {items.map((product, i) => (
          <ProductCard key={product.id} product={product} priority={i} />
        ))}
      </div>
    </section>
  );
}
