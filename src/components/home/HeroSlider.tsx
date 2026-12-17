"use client";

import Link from "next/link";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

interface Slide {
  id: number;
  href: string;
  title: string;
  alt: string;
  image: string;
}

const rawSlides: Slide[] = [
  {
    id: 1,
    href: "/products?category=gaming",
    title: "گیمینگ",
    alt: "لوازم جانبی گیمینگ موبایل",
    image: "/img/slider-1.jpg",
  },
  {
    id: 2,
    href: "/products?category=cables",
    title: "کابل و شارژر",
    alt: "کابل و شارژر اصل",
    image: "/img/slider-2.jpg",
  },
  {
    id: 3,
    href: "/products?category=earphones",
    title: "هندزفری",
    alt: "هندزفری و هدست",
    image: "/img/slider-3.jpg",
  },
];

const isCompleteSlide = (s: Slide) =>
  Boolean(s.image?.trim()) &&
  Boolean(s.title?.trim()) &&
  Boolean(s.alt?.trim()) &&
  Boolean(s.href?.trim());

const slides: Slide[] = rawSlides.filter(isCompleteSlide);

const LOOP: Slide[] = slides.length > 1 ? [...slides, ...slides] : slides;
const DURATION = 5000;

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const count = slides.length;

  const next = useCallback(
    () => setIndex((i) => (LOOP.length > 0 ? (i + 1) % LOOP.length : 0)),
    []
  );

  useEffect(() => {
    if (paused || count <= 1) return;
    const id = setTimeout(next, DURATION);
    return () => clearTimeout(id);
  }, [index, paused, next, count]);

  if (count === 0) return null;

  const active = index % count;

  return (
    <section
      id="TopSlider"
      className="relative group"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="بنرهای اصلی"
    >
      <div className="relative mt-2 aspect-[4/2] overflow-hidden bg-elevated max-[768px]:rounded-[15px] md:mt-0 md:aspect-[9/2]">
        <div
          className="flex h-full w-full transition-transform duration-300 ease-out"
          style={{ transform: `translateX(${index * 100}%)` }}
        >
          {LOOP.map((slide, i) => (
            <div
              key={`${slide.id}-${i}`}
              className="relative h-full w-full shrink-0"
            >
              <Link
                href={slide.href}
                title={slide.title}
                rel="noopener noreferrer"
                className="relative block h-full w-full"
              >
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  sizes="100vw"
                  quality={85}
                  priority={i === 0}
                  className="h-full w-full object-cover object-center"
                />
              </Link>
            </div>
          ))}
        </div>

        {count > 1 && (
          <div className="absolute bottom-2 right-6 z-10 flex items-center">
            {slides.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`اسلاید ${i + 1}`}
                aria-current={active === i}
                className={`mx-1 block cursor-pointer appearance-none border-0 p-0 focus:outline-none ${
                  active === i
                    ? "h-2 w-[25px] rounded-[13px] bg-[hsl(var(--twc-slider-dots-active))] opacity-100"
                    : "h-2 w-2 rounded-full bg-black opacity-30"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
