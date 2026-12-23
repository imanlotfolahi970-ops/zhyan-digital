import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface Article {
  src: string;
  alt: string;
  title: string;
  href: string;
}

const articles: Article[] = [
  {
    src: "/images/blog/product-introduction-comparison.jpg",
    alt: "معرفی و مقایسه محصولات",
    title: "معرفی و مقایسه محصولات",
    href: "https://zhyandigital.ir/blog/articles/9/product-introduction-comparison",
  },
  {
    src: "/images/blog/tips-and-practical-tricks.jpg",
    alt: "ترفندها و نکات کاربردی",
    title: "ترفندها و نکات کاربردی",
    href: "https://zhyandigital.ir/blog/articles/8/tips-and-practical-tricks",
  },
  {
    src: "/images/blog/donyaye-teknolozhi.jpg",
    alt: "دنیای تکنولوژی",
    title: "دنیای تکنولوژی",
    href: "https://zhyandigital.ir/blog/articles/7/donyaye-teknolozhi",
  },
  {
    src: "/images/blog/amoozesh-va-rahnamaye-kharid.jpg",
    alt: "آموزش و راهنمای خرید",
    title: "آموزش و راهنمای خرید",
    href: "https://zhyandigital.ir/blog/articles/6/amoozesh-va-rahnamaye-kharid",
  },
];

export function LatestArticles() {
  return (
    <Reveal>
      <section aria-label="آخرین مقالات وبلاگ" className="px-4 md:px-6 lg:px-0">
        <SectionHeading
          title="آخرین مقالات وبلاگ"
          href="https://zhyandigital.ir/blog"
          linkLabel="بیشتر ببینید"
        />

        <div className="grid min-w-0 grid-cols-1 gap-4 overflow-x-clip sm:grid-cols-2 lg:grid-cols-4">
          {articles.map((article) => (
            <Link
              key={article.href}
              href={article.href}
              title={article.title}
              className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-card transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md focus-ring"
            >
              <div className="aspect-[9/5] w-full shrink-0 overflow-hidden bg-elevated">
                <Image
                  src={article.src}
                  alt={article.alt}
                  width={720}
                  height={400}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="flex flex-1 items-start p-4">
                <h3 className="text-sm font-bold leading-6 text-ink transition-colors group-hover:text-primary">
                  {article.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </Reveal>
  );
}
