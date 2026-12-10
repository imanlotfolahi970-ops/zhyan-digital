"use client";

import { bestSellers } from "@/lib/catalog";
import { ProductGrid } from "@/components/product/ProductGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function BestSellers() {
  const items = bestSellers(8);

  return (
    <section>
      <SectionHeading
        eyebrow="انتخاب مشتریان"
        title="پرفروش‌ترین محصولات"
        description="محصولاتی که بیشترین تعداد فروش و رضایت مشتری را در ماه گذشته داشته‌اند."
        href="/products?sort=bestsellers"
      />
      <ProductGrid products={items} />
    </section>
  );
}
