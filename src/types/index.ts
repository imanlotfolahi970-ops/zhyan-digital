export type CategorySlug =
  | "cables"
  | "chargers"
  | "earphones"
  | "gaming"
  | "adapters"
  | "holders"
  | "speakers"
  | "wearables";

export type ProductBadge =
  | "original"
  | "oem"
  | "replacement"
  | "high-copy"
  | "warranty";

export type SpecKey =
  | "wattage"
  | "cableLength"
  | "material"
  | "connector"
  | "protocol"
  | "bluetooth"
  | "battery"
  | "input"
  | "ports"
  | "weight";

export type Specs = Partial<Record<SpecKey, string>>;

export interface Category {
  slug: CategorySlug;
  title: string;
  description: string;
  icon: string;
  gradient: [string, string];
}

export interface ProductColor {
  title: string;
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  brand: string;
  category: CategorySlug;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  stockCount: number;
  soldCount: number;
  badges: ProductBadge[];
  images: string[];
  colors?: ProductColor[];
  shortDescription: string;
  description: string[];
  specs: Specs;
  compatibleDevices: string[];
  tags: string[];
  isFlashDeal?: boolean;
  flashHours?: number;
  gift?: string;
  createdAt: string;
}

export interface DeviceModel {
  id: string;
  name: string;
}

export interface DeviceBrand {
  id: string;
  name: string;
  models: DeviceModel[];
}

export interface SearchHit {
  id: string;
  slug: string;
  title: string;
  image?: string;
  price: number;
  originalPrice?: number;
  inStock: boolean;
  category: CategorySlug;
  categoryTitle: string;
}

export interface CartLine {
  id: string;
  slug: string;
  title: string;
  price: number;
  originalPrice?: number;
  image?: string;
  category: CategorySlug;
  qty: number;
  maxQty: number;
}

/** A single line in the cart — one product + one selected color. */
export interface CartItem {
  productId: string;
  title: string;
  color: string;
  colorHex?: string;
  price: number;
  originalPrice?: number;
  quantity: number;
  image?: string;
  /** Upper bound for quantity (from Product.stockCount), never below 1. */
  maxQty: number;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  body: string;
}
