import type { Category } from "@/types";

export const categories: Category[] = [
  {
    slug: "cables",
    title: "کابل شارژ و دیتا",
    description: "کابل‌های تایپ‌سی، لایتنینگ و میکرو با روکش مقاوم",
    icon: "cable",
    gradient: ["#0ea5e9", "#6366f1"],
  },
  {
    slug: "chargers",
    title: "شارژر دیواری و فندکی",
    description: "شارژرهای سریع اصل با توان‌های ۲۰ تا ۶۵ وات",
    icon: "plug-zap",
    gradient: ["#f59e0b", "#ef4444"],
  },
  {
    slug: "earphones",
    title: "هندزفری و ایرپاد",
    description: "هندزفری باسیم، بی‌سیم و هدست‌های حرفه‌ای",
    icon: "headphones",
    gradient: ["#8b5cf6", "#ec4899"],
  },
  {
    slug: "gaming",
    title: "لوازم گیمینگ",
    description: "دسته بازی، فن خنک‌کننده و لوازم موبایل گیمرها",
    icon: "gamepad-2",
    gradient: ["#22c55e", "#14b8a6"],
  },
  {
    slug: "adapters",
    title: "تبدیل و مبدل",
    description: "OTG، تبدیل‌های صوتی و مبدل‌های تصویری",
    icon: "waypoints",
    gradient: ["#64748b", "#0ea5e9"],
  },
  {
    slug: "holders",
    title: "هولدر و پایه",
    description: "هولدرهای مگنتی، پایه میزی و نگهدارنده خودرو",
    icon: "smartphone",
    gradient: ["#f43f5e", "#f59e0b"],
  },
  {
    slug: "speakers",
    title: "اسپیکر بلوتوثی",
    description: "اسپیکرهای پرتابل با صدای استریو و باتری بلند",
    icon: "speaker",
    gradient: ["#06b6d4", "#3b82f6"],
  },
  {
    slug: "wearables",
    title: "ساعت هوشمند",
    description: "بند، شارژر و لوازم جانبی ساعت‌های هوشمند",
    icon: "watch",
    gradient: ["#a855f7", "#22d3ee"],
  },
];

export const categoryMap = new Map(categories.map((c) => [c.slug, c]));

export function getCategory(slug: string): Category | undefined {
  return categoryMap.get(slug as Category["slug"]);
}
