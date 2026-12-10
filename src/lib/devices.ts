import type { DeviceBrand } from "@/types";

/**
 * Device compatibility matrix — the key differentiator of the store.
 * Products declare `compatibleDevices` using these ids.
 */
export const deviceBrands: DeviceBrand[] = [
  {
    id: "apple",
    name: "اپل",
    models: [
      { id: "apple-iphone-11", name: "iPhone 11" },
      { id: "apple-iphone-12", name: "iPhone 12" },
      { id: "apple-iphone-13", name: "iPhone 13" },
      { id: "apple-iphone-14", name: "iPhone 14" },
      { id: "apple-iphone-15", name: "iPhone 15" },
      { id: "apple-iphone-16", name: "iPhone 16" },
    ],
  },
  {
    id: "samsung",
    name: "سامسونگ",
    models: [
      { id: "samsung-galaxy-s21", name: "Galaxy S21" },
      { id: "samsung-galaxy-s22", name: "Galaxy S22" },
      { id: "samsung-galaxy-s23", name: "Galaxy S23" },
      { id: "samsung-galaxy-s24", name: "Galaxy S24" },
      { id: "samsung-galaxy-a54", name: "Galaxy A54" },
      { id: "samsung-galaxy-a55", name: "Galaxy A55" },
    ],
  },
  {
    id: "xiaomi",
    name: "شیائومی",
    models: [
      { id: "xiaomi-redmi-note-12", name: "Redmi Note 12" },
      { id: "xiaomi-redmi-note-13", name: "Redmi Note 13" },
      { id: "xiaomi-redmi-note-14", name: "Redmi Note 14" },
      { id: "xiaomi-13", name: "Xiaomi 13" },
      { id: "xiaomi-14", name: "Xiaomi 14" },
      { id: "xiaomi-poco-x6", name: "Poco X6 Pro" },
    ],
  },
  {
    id: "huawei",
    name: "هوآوی",
    models: [
      { id: "huawei-p40", name: "P40 Pro" },
      { id: "huawei-p50", name: "P50 Pro" },
      { id: "huawei-nova-8", name: "Nova 8i" },
      { id: "huawei-nova-9", name: "Nova 9" },
    ],
  },
];

export const brandMap = new Map(deviceBrands.map((b) => [b.id, b]));

export function findBrand(id?: string | null): DeviceBrand | undefined {
  return id ? brandMap.get(id) : undefined;
}

export function findModel(brandId?: string | null, modelId?: string | null) {
  if (!brandId || !modelId) return undefined;
  return brandMap.get(brandId)?.models.find((m) => m.id === modelId);
}

export function deviceName(id: string): string {
  for (const brand of deviceBrands) {
    const model = brand.models.find((m) => m.id === id);
    if (model) return model.name;
  }
  return id;
}

/** Devices commonly shared across accessory line-ups. */
export const allDeviceIds: string[] = deviceBrands.flatMap((b) =>
  b.models.map((m) => m.id),
);
