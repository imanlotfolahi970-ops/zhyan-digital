import type { CategorySlug, Product, SearchHit } from "@/types";
import { categoryMap } from "@/lib/categories";
import { products } from "@/lib/products";

export type SortKey = "newest" | "cheapest" | "expensive" | "bestsellers" | "rating";

export const sortLabels: Record<SortKey, string> = {
  newest: "جدیدترین",
  cheapest: "ارزان‌ترین",
  expensive: "گران‌ترین",
  bestsellers: "پرفروش‌ترین",
  rating: "بالاترین امتیاز",
};

export interface CatalogQuery {
  q?: string;
  category?: CategorySlug | null;
  device?: string | null;
  sort?: SortKey;
  min?: number | null;
  max?: number | null;
  inStock?: boolean;
  onSale?: boolean;
}

/** A product is compatible when it declares no device list (universal) or includes the device. */
export function isCompatible(product: Product, deviceId?: string | null): boolean {
  if (!deviceId) return true;
  if (product.compatibleDevices.length === 0) return true;
  return product.compatibleDevices.includes(deviceId);
}

export function normalize(value: string): string {
  return value
    .toLowerCase()
    .replace(/[يئ]/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/\s+/g, " ")
    .trim();
}

export function filterProducts(query: CatalogQuery): Product[] {
  const q = query.q ? normalize(query.q) : "";
  let list = products.filter((p) => {
    if (query.category && p.category !== query.category) return false;
    if (!isCompatible(p, query.device)) return false;
    if (query.inStock && !p.inStock) return false;
    if (query.onSale && !(p.originalPrice && p.originalPrice > p.price)) return false;
    if (query.min != null && p.price < query.min) return false;
    if (query.max != null && p.price > query.max) return false;
    if (q) {
      const haystack = normalize(
        `${p.title} ${p.brand} ${p.tags.join(" ")} ${p.shortDescription}`,
      );
      if (!haystack.includes(q)) return false;
    }
    return true;
  });

  const sort = query.sort ?? "newest";
  list = [...list].sort((a, b) => {
    switch (sort) {
      case "cheapest":
        return a.price - b.price;
      case "expensive":
        return b.price - a.price;
      case "bestsellers":
        return b.soldCount - a.soldCount;
      case "rating":
        return b.rating - a.rating;
      case "newest":
      default:
        return b.createdAt.localeCompare(a.createdAt);
    }
  });

  return list;
}

export function searchProducts(raw: string, limit = 8): SearchHit[] {
  const q = normalize(raw);
  if (!q) return [];
  return filterProducts({ q })
    .slice(0, limit)
    .map((p) => ({
      id: p.id,
      slug: p.slug,
      title: p.title,
      image: p.images[0],
      price: p.price,
      originalPrice: p.originalPrice,
      inStock: p.inStock,
      category: p.category,
      categoryTitle: categoryMap.get(p.category)?.title ?? "",
    }));
}

export function flashDealProducts(): Product[] {
  return products.filter((p) => p.isFlashDeal && p.inStock);
}

export function bestSellers(limit = 8): Product[] {
  return [...products]
    .filter((p) => p.inStock)
    .sort((a, b) => b.soldCount - a.soldCount)
    .slice(0, limit);
}

export function newArrivals(limit = 8): Product[] {
  return [...products]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, limit);
}

export function productsByCategory(slug: CategorySlug, limit?: number): Product[] {
  const list = products.filter((p) => p.category === slug);
  return limit ? list.slice(0, limit) : list;
}
