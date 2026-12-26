"use client";

import { products } from "@/lib/products";
import { ProductCard } from "@/components/product/ProductCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function AllProducts() {
  return (
    <section className="px-4 md:px-6 lg:px-0">
      <SectionHeading title="همه محصولات" href="/products" />
      <div className="flex gap-1 overflow-x-auto [&>*]:shrink-0 sm:gap-3 max-[639px]:[&>*]:w-[calc((100%_-_10px)/3)] sm:[&>*]:w-auto max-[639px]:[&_.special\_offer-slide]:p-1 max-[639px]:[&_.special\_offer-slide>a]:h-[64px] max-[639px]:[&_.special\_offer-slide>a]:w-[64px] max-[639px]:[&_.special\_offer-slide_img]:p-1.5 max-[639px]:[&_.product-name]:mb-1 max-[639px]:[&_.product-name]:h-[42px] max-[639px]:[&_.product-name]:!leading-[14px] max-[639px]:[&_.product-name]:text-[11px] max-[639px]:[&_.product-name]:line-clamp-3 max-[639px]:[&_.text-product-price]:text-[11px] max-[639px]:[&_.text-product-discount]:text-[10px] max-[639px]:[&_.special\_offer-slide_.text-badge-title]:top-[42px] max-[639px]:[&_.special\_offer-slide>button]:h-7 max-[639px]:[&_.special\_offer-slide>button]:mt-1 max-[639px]:[&_.farsi\_num>div]:min-h-[32px]">
        {products.map((product, i) => (
          <ProductCard key={product.id} product={product} priority={i} />
        ))}
      </div>
    </section>
  );
}
