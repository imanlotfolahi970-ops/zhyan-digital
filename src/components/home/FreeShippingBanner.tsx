import Image from "next/image";
import { Truck } from "lucide-react";

export function FreeShippingBanner() {
  return (
    <section aria-labelledby="free-shipping-title" className="px-4 md:px-6">
      <div className="flex flex-col items-center gap-3 overflow-hidden rounded-2xl border border-emerald-900/10 bg-gradient-to-b from-white via-emerald-50/40 to-emerald-100/70 p-4 shadow-sm sm:gap-5 sm:p-5 md:flex-row md:gap-7 md:bg-gradient-to-l md:p-6 md:shadow-md">
        <div className="w-full shrink-0 md:w-[46%]">
          <Image
            src="/img/free-shipping.jpg"
            alt="ارسال رایگان با خرید بالای ۳ میلیون تومان"
            width={700}
            height={300}
            className="mx-auto h-auto w-full max-w-[250px] sm:max-w-[440px]"
          />
        </div>

        <div className="min-w-0 flex-1 text-center md:text-start">
          <h2
            id="free-shipping-title"
            className="text-xl font-black tracking-tight text-ink sm:text-2xl md:text-3xl"
          >
            ارسال رایگان
          </h2>
          <p className="mt-1.5 text-xs font-semibold leading-snug text-emerald-900/70 sm:mt-2 sm:text-sm sm:leading-relaxed md:text-base">
            برای خریدهای بالای ۳ میلیون تومان
          </p>
          <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-1 text-xs font-black text-white shadow-sm sm:mt-4 sm:py-1.5">
            <Truck className="h-3.5 w-3.5" strokeWidth={2.5} />
            تحویل اکسپرس و مطمئن
          </span>
        </div>
      </div>
    </section>
  );
}
