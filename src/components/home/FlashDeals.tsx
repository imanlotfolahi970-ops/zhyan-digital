"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { flashDealProducts } from "@/lib/catalog";
import { ProductCard } from "@/components/product/ProductCard";
import { useCountdown, useFlashTarget } from "@/lib/hooks";
import { toPersianDigits } from "@/lib/utils";

function TimerBox({ value }: { value: number }) {
  return (
    <div className="flex h-[33px] w-[33px] items-center justify-center rounded-[10px] bg-white max-[1023px]:h-[26px] max-[1023px]:w-[26px] max-[1023px]:rounded-[5px]">
      <div className="flex flex-col">
        <span className="farsi_num text-xs lg:text-base">
          {toPersianDigits(value)}
        </span>
      </div>
    </div>
  );
}

export function FlashDeals() {
  const items = flashDealProducts();
  const target = useFlashTarget(24, "flash-section");
  const { days, hours, minutes, seconds } = useCountdown(target);

  if (items.length === 0) return null;

  return (
    <section id="SpecialOffer">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="special_offer-wrapper relative min-h-[320px] rounded-[36px] bg-incredible-bg pt-[35px] pr-[280px] pb-[35px] pl-[44px] max-[1023px]:rounded-none max-[1023px]:pt-[28px] max-[1023px]:pr-[25px] max-[1023px]:pb-[25px] max-[1023px]:pl-0 max-[639px]:[&.special\_offer-wrapper]:min-h-0 max-[639px]:[&.special\_offer-wrapper]:pt-[20px] max-[639px]:[&.special\_offer-wrapper]:pb-[18px] max-[639px]:[&.special\_offer-wrapper]:pr-[16px]"
      >
        {/* title box */}
        <div className="special_offer-box absolute top-[7px] right-0 flex w-[275px] rounded-[40px] bg-incredible-bg p-[30px] max-[1023px]:relative max-[1023px]:top-0 max-[1023px]:w-full max-[1023px]:p-0 lg:flex-col lg:items-center lg:justify-center lg:h-[320px]">
          <div className="special_offer-box-title flex items-center justify-between lg:flex-col lg:justify-center max-[1023px]:w-full max-[1023px]:pl-4">
            <div className="flex items-center justify-center lg:flex-col">
              {/* percent badge */}
              <span className="farsi_num inline-flex items-center justify-center rounded-3xl px-2 py-1 text-incredible-badge max-[390px]:hidden lg:mr-2">
                <Image
                  src="/img/offer-percent.svg"
                  alt=""
                  width={62}
                  height={48}
                  unoptimized
                  aria-hidden
                  className="h-auto w-[20px] lg:w-[62px]"
                />
              </span>

              {/* titles */}
              <Image
                src="/img/offer-title-lg.svg"
                alt=""
                width={120}
                height={120}
                unoptimized
                aria-hidden
                className="hidden lg:block"
              />
              <Image
                src="/img/offer-title-sm.svg"
                alt=""
                width={108}
                height={20}
                unoptimized
                aria-hidden
                className="ml-1 block h-auto max-[390px]:w-[80px] min-[390px]:ml-2 lg:hidden"
              />

              {/* countdown */}
              <div className="mb-3 flex flex-col items-center sm:flex-row lg:mt-3 max-[1023px]:mb-0 max-[1023px]:ml-1">
                <div className="countdown special-timer text-[#424750]" style={{ "--timer-color": "#fff" } as React.CSSProperties}>
                  <div className="flex items-center" dir="ltr">
                    <TimerBox value={days} />
                    <span className="mx-[2px] font-bold text-white md:mx-1"> : </span>
                    <TimerBox value={hours} />
                    <span className="mx-[2px] font-bold text-white md:mx-1"> : </span>
                    <TimerBox value={minutes} />
                    <span className="mx-[2px] font-bold text-white md:mx-1"> : </span>
                    <TimerBox value={seconds} />
                  </div>
                </div>
              </div>
            </div>

            {/* see all */}
            <div className="block text-center lg:mt-4">
              <Link
                href="/products?onSale=1"
                title="مشاهده همه"
                className="group cursor-pointer text-[10px] text-white transition-all hover:text-more-btn-link-hover md:text-sm"
              >
                مشاهده همه{" "}
                <svg
                  className="inline-block md:mr-1"
                  xmlns="http://www.w3.org/2000/svg"
                  width="6"
                  height="10"
                  viewBox="0 0 6 10"
                  fill="none"
                  aria-hidden
                >
                  <path
                    d="M5.05322 8.78516L1.49121 5.22314L5.05322 1.66113"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            </div>
          </div>
        </div>

        {/* products */}
        <div className="relative">
          <div className="flex overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden max-[1023px]:pl-[20px] max-[639px]:[&_.special\_offer-slide]:p-1 max-[639px]:[&_.special\_offer-slide>a]:h-[64px] max-[639px]:[&_.special\_offer-slide>a]:w-[64px] max-[639px]:[&_.special\_offer-slide_img]:p-1.5 max-[639px]:[&_.product-name]:mb-1 max-[639px]:[&_.product-name]:h-[42px] max-[639px]:[&_.product-name]:!leading-[14px] max-[639px]:[&_.product-name]:text-[11px] max-[639px]:[&_.product-name]:line-clamp-3 max-[639px]:[&_.text-product-price]:text-[11px] max-[639px]:[&_.text-product-discount]:text-[10px] max-[639px]:[&_.special\_offer-slide_.text-badge-title]:top-[42px] max-[639px]:[&_.special\_offer-slide>button]:h-7 max-[639px]:[&_.special\_offer-slide>button]:mt-1 max-[639px]:[&_.farsi\_num>div]:min-h-[32px]">
            {items.slice(0, 6).map((product, i) => (
              <div
                key={product.id}
                className="ml-[3px] w-[calc((100%_+_12.5px)/3)] shrink-0 min-[640px]:w-[152px] min-[768px]:w-[218px] min-[1023px]:w-[206px] min-[1279px]:w-[188px]"
              >
                <ProductCard product={product} priority={i} />
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
