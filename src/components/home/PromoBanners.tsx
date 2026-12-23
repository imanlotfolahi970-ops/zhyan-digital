import Link from "next/link";
import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";

interface Banner {
  src: string;
  alt: string;
  title: string;
  href: string;
}

const banners: Banner[] = [
  {
    src: "/images/banners/zhyan-offer.jpg",
    alt: "پیشنهاد ژیان",
    title: "پیشنهاد ژیان — محصولات منتخب با بهترین قیمت",
    href: "/products?sort=rating",
  },
  {
    src: "/images/banners/new-arrivals.jpg",
    alt: "جدیدترین‌ها",
    title: "جدیدترین محصولات فروشگاه",
    href: "/products?sort=newest",
  },
  {
    src: "/images/banners/special-discounts.jpg",
    alt: "تخفیف‌های ویژه",
    title: "تخفیف‌های ویژه",
    href: "/products?onSale=1",
  },
  {
    src: "/images/banners/gaming-world.jpg",
    alt: "دنیای گیمینگ",
    title: "دنیای گیمینگ — لوازم گیمینگ",
    href: "/products?category=gaming",
  },
];

export function PromoBanners() {
  return (
    <Reveal>
      <section
        aria-label="پیشنهاد‌ها و دسته‌بندی‌ها"
        className="grid min-w-0 grid-cols-1 gap-4 overflow-x-clip px-4 md:grid-cols-2 md:gap-6 md:px-6 lg:px-0"
      >
        {banners.map((banner) => (
          <Link
            key={banner.src}
            href={banner.href}
            title={banner.title}
            aria-label={banner.title}
            className="group relative block aspect-[21/10] min-w-0 overflow-hidden rounded-2xl shadow-lg transition-shadow duration-300 ease-out hover:shadow-xl focus-ring sm:aspect-[1918/820] md:rounded-3xl"
          >
            <Image
              src={banner.src}
              alt={banner.alt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-[40%_50%] transition-transform duration-500 ease-out group-hover:scale-[1.03] sm:object-center"
            />
          </Link>
        ))}
      </section>
    </Reveal>
  );
}
