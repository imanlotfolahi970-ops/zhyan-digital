import type { Metadata } from "next";
import { Suspense } from "react";
import { CatalogClient } from "@/components/catalog/CatalogClient";

export const metadata: Metadata = {
  title: "فروشگاه | همه محصولات",
  description:
    "مرور همه محصولات فروشگاه ژیان دیجیتال با فیلتر دسته‌بندی، محدوده قیمت و سازگاری دستگاه",
};

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="grid gap-4 lg:grid-cols-[290px_1fr]">
          <div className="hidden h-[60vh] animate-pulse rounded-2xl bg-elevated lg:block" />
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="h-80 animate-pulse rounded-2xl bg-elevated"
              />
            ))}
          </div>
        </div>
      }
    >
      <CatalogClient />
    </Suspense>
  );
}
