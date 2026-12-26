import Link from "next/link";
import Image from "next/image";

interface CategoryTile {
  label: string;
  slug: string;
  image: string;
}

/* 9-tile grid copied from the reference home section (order matches the source HTML) */
const tiles: CategoryTile[] = [
  { label: "کابل و شارژر", slug: "cables", image: "/img/cat-cable-charger.gif" },
  { label: "هندزفری", slug: "earphones", image: "/img/cat-handsfree.gif" },
  { label: "لوازم گیمینگ", slug: "gaming", image: "/img/cat-gaming.gif" },
  { label: "شارژر فندکی", slug: "chargers", image: "/img/cat-car-charger.gif" },
  { label: "تبدیل و مبدل", slug: "adapters", image: "/img/cat-adaptor.gif" },
  { label: "کابل صوتی", slug: "adapters", image: "/img/cat-aux.gif" },
  { label: "هولدر موبایل", slug: "holders", image: "/img/cat-holder.gif" },
  { label: "اسپیکر", slug: "speakers", image: "/img/cat-speaker.gif" },
  { label: "ساعت و لوازم جانبی", slug: "wearables", image: "/img/cat-watch.gif" },
];

interface CategoryGridProps {
  showHeading?: boolean;
}

export function CategoryGrid({ showHeading = true }: CategoryGridProps) {
  return (
    <section aria-label="دسته‌بندی محصولات">
      {showHeading && (
        <h2 className="text-center text-lg font-black md:text-2xl">
          دسته‌بندی محصولات
        </h2>
      )}

      <div className="mt-8 flex w-full flex-col items-start gap-2 overflow-x-auto px-4 pb-2.5 [scrollbar-width:none] sm:flex-row sm:items-center md:flex-wrap md:justify-center md:overflow-x-hidden md:px-6 md:pb-0 lg:px-[45px] [&::-webkit-scrollbar]:hidden">
        <div className="flex w-max gap-2 sm:contents">
          {tiles.slice(0, 4).map((tile, i) => (
            <Link
              key={tile.label}
              href={`/products?category=${tile.slug}`}
              title={tile.label}
              className="group inline-block h-auto w-[calc(25vw_-_18px)] max-w-[143px] flex-none rounded-2xl px-1 focus-ring sm:h-40 sm:flex-1 sm:px-4"
            >
              <div className="flex w-full flex-col items-center">
                <div
                  className="relative h-14 w-14 rounded-xl transition-transform duration-300 ease-out group-hover:-translate-y-1.5 group-hover:scale-105 animate-[category-glow-pulse_3s_ease-in-out_infinite] motion-reduce:animate-none sm:h-[100px] sm:w-[100px] sm:rounded-[28px]"
                  style={{ animationDelay: `${i * 0.35}s` }}
                >
                  <Image
                    src={tile.image}
                    alt=""
                    width={100}
                    height={100}
                    unoptimized
                    className="absolute inset-0 h-full w-full rounded-xl object-cover sm:rounded-[28px]"
                  />
                </div>
                <p className="mt-1.5 line-clamp-2 px-0 text-center text-xs font-medium leading-snug text-ink/90 transition-colors duration-300 group-hover:text-primary sm:mt-2 sm:px-2 sm:text-sm">
                  {tile.label}
                </p>
              </div>
            </Link>
          ))}
        </div>
        <div className="flex w-max gap-2 sm:contents">
          {tiles.slice(4).map((tile, i) => (
            <Link
              key={tile.label}
              href={`/products?category=${tile.slug}`}
              title={tile.label}
              className="group inline-block h-auto w-[calc(25vw_-_18px)] max-w-[143px] flex-none rounded-2xl px-1 focus-ring sm:h-40 sm:flex-1 sm:px-4"
            >
              <div className="flex w-full flex-col items-center">
                <div
                  className="relative h-14 w-14 rounded-xl transition-transform duration-300 ease-out group-hover:-translate-y-1.5 group-hover:scale-105 animate-[category-glow-pulse_3s_ease-in-out_infinite] motion-reduce:animate-none sm:h-[100px] sm:w-[100px] sm:rounded-[28px]"
                  style={{ animationDelay: `${(i + 4) * 0.35}s` }}
                >
                  <Image
                    src={tile.image}
                    alt=""
                    width={100}
                    height={100}
                    unoptimized
                    className="absolute inset-0 h-full w-full rounded-xl object-cover sm:rounded-[28px]"
                  />
                </div>
                <p className="mt-1.5 line-clamp-2 px-0 text-center text-xs font-medium leading-snug text-ink/90 transition-colors duration-300 group-hover:text-primary sm:mt-2 sm:px-2 sm:text-sm">
                  {tile.label}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
