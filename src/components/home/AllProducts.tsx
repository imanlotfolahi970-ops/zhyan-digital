"use client";

import { products } from "@/lib/products";
import { ProductCard } from "@/components/product/ProductCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function AllProducts() {
  return (
    <section className="px-4 md:px-6 lg:px-0">
      <SectionHeading title="همه محصولات" href="/products" />
      <div className="flex gap-3 overflow-x-auto [&>*]:shrink-0">
        {products.map((product, i) => (
          <ProductCard key={product.id} product={product} priority={i} />
        ))}
      </div>
    </section>
  );
}
