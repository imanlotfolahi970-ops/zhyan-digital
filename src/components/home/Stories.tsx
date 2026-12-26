"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ImageIcon, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type Story = {
  id: string;
  title: string;
  image: string;
};

export const stories: Story[] = [
  { id: "daily-offer", title: "پیشنهاد امروز", image: "/stories/today-offer.png" },
  { id: "charger-cable", title: "شارژر و کابل", image: "/stories/charger-cable.png" },
  { id: "earphones", title: "هندزفری و ایرپاد", image: "/stories/earbuds.png" },
  { id: "gaming", title: "لوازم گیمینگ", image: "/stories/gaming.png" },
  { id: "smartwatch", title: "ساعت هوشمند", image: "/stories/smartwatch.png" },
  { id: "free-shipping", title: "ارسال رایگان", image: "/stories/free-shipping.png" },
];

function StoryRing({ story }: { story: Story }) {
  return (
    <span className="flex h-[58px] w-[58px] items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 via-lime-400 to-yellow-400 p-[3px] shadow-sm sm:h-[72px] sm:w-[72px]">
      <span className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full border border-white/70 bg-surface">
        {story.image ? (
          <Image
            src={story.image}
            alt={story.title}
            fill
            sizes="72px"
            className="object-cover"
          />
        ) : (
          <ImageIcon className="h-6 w-6 text-muted" strokeWidth={1.75} aria-hidden="true" />
        )}
      </span>
    </span>
  );
}

export function Stories() {
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    if (active === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowLeft")
        setActive((i) => (i === null ? i : (i + 1) % stories.length));
      if (e.key === "ArrowRight")
        setActive((i) => (i === null ? i : (i - 1 + stories.length) % stories.length));
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [active]);

  const story = active === null ? null : stories[active];

  return (
    <section aria-label="استوری‌های فروشگاه" className="px-4 md:px-6">
      <div className="no-scrollbar -mx-4 overflow-x-auto px-4 pb-1 md:-mx-6 md:px-6">
        <ul className="flex w-max gap-2.5 sm:gap-4 md:w-full md:justify-center md:gap-8 lg:gap-12">
          {stories.map((s, i) => (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={s.title}
                className="group flex w-[64px] flex-col items-center gap-1.5 rounded-2xl focus-ring sm:w-[80px] sm:gap-2"
              >
                <span className="transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:scale-105">
                  <StoryRing story={s} />
                </span>
                <span className="w-full text-center text-[11px] font-semibold leading-tight text-ink sm:text-xs">
                  {s.title}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <AnimatePresence>
        {story && active !== null && (
          <motion.div
            key="story-viewer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[90] flex items-stretch justify-center bg-black/75 backdrop-blur-md md:items-center md:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={story.title}
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex h-full w-full flex-col overflow-hidden bg-gradient-to-b from-slate-800 to-slate-900 shadow-2xl md:h-[min(90vh,780px)] md:w-[420px] md:rounded-3xl"
            >
              {story.image && (
                <Image
                  src={story.image}
                  alt={story.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 420px"
                  className="object-cover object-center"
                />
              )}

              <div className="relative z-10 flex items-center gap-3 px-3 pt-3">
                <div className="flex flex-1 gap-1.5">
                  {stories.map((_, i) => (
                    <span
                      key={i}
                      className={cn(
                        "h-1 flex-1 rounded-full bg-white/25",
                        i <= active && "bg-white",
                      )}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setActive(null)}
                  aria-label="بستن"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-ring"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
                {!story.image && (
                  <>
                    <span className="flex h-20 w-20 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                      <ImageIcon className="h-9 w-9 text-white/40" strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <p className="text-sm font-bold text-white/85 md:text-base">
                      تصویر استوری به‌زودی اضافه می‌شود
                    </p>
                    <p className="text-xs font-semibold text-white/50">{story.title}</p>
                  </>
                )}
              </div>

              <button
                type="button"
                onClick={() =>
                  setActive((i) =>
                    i === null ? i : (i - 1 + stories.length) % stories.length,
                  )
                }
                aria-label="استوری قبلی"
                className="absolute right-2 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white/80 backdrop-blur transition-colors hover:bg-white/20 hover:text-white focus-ring"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActive((i) => (i === null ? i : (i + 1) % stories.length))
                }
                aria-label="استوری بعدی"
                className="absolute left-2 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white/80 backdrop-blur transition-colors hover:bg-white/20 hover:text-white focus-ring"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <div className="relative z-10 p-4">
                <Link
                  href="#"
                  className="flex h-12 w-full items-center justify-center rounded-xl bg-white text-sm font-black text-slate-900 transition-all hover:bg-white/90 active:scale-[0.98] focus-ring"
                >
                  مشاهده و خرید
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
