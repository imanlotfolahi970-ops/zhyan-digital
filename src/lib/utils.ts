type ClassValue = string | number | null | undefined | false | ClassValue[];

export function cn(...inputs: ClassValue[]): string {
  const out: string[] = [];
  const walk = (v: ClassValue) => {
    if (!v && v !== 0) return;
    if (Array.isArray(v)) {
      v.forEach(walk);
      return;
    }
    out.push(String(v));
  };
  inputs.forEach(walk);
  return out.join(" ");
}

const faNumber = new Intl.NumberFormat("fa-IR");

/** Formats a Toman amount with Persian digits — e.g. 440000 -> "۴۴۰٬۰۰۰" */
export function formatPrice(value: number): string {
  return faNumber.format(Math.round(value));
}

export function formatCount(value: number): string {
  if (value >= 1_000_000) return `${faNumber.format(value / 1_000_000)}M`;
  if (value >= 1_000) return `${faNumber.format(Math.round(value / 1_000))}K`;
  return faNumber.format(value);
}

export function discountPercent(price: number, originalPrice?: number): number | null {
  if (!originalPrice || originalPrice <= price) return null;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

/**
 * Expands a single product photo into gallery variants
 * (the source store serves sized crops of the same asset).
 */
export function galleryFor(image?: string): string[] {
  if (!image) return [];
  if (image.startsWith("/") || image.endsWith(".svg")) return [image];
  const match = image.match(/^(.*?)(-\d+x\d+)?(\.[a-z]+)$/i);
  if (!match) return [image];
  const [, base, , ext] = match;
  return [`${base}${ext}`, `${base}-400x400${ext}`, `${base}-512x472${ext}`];
}

export function toPersianDigits(value: string | number): string {
  return String(value).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}
