import { HeroSlider } from "@/components/home/HeroSlider";
import { Stories } from "@/components/home/Stories";
import { QuickActions } from "@/components/home/QuickActions";
import { TrustBar } from "@/components/home/TrustBar";
import { PromoBanner } from "@/components/home/PromoBanner";
import { DeviceCompatibilityBar } from "@/components/device/DeviceCompatibilityBar";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { FlashDeals } from "@/components/home/FlashDeals";
import { AllProducts } from "@/components/home/AllProducts";
import { BestSellers } from "@/components/home/BestSellers";
import { PromoBanners } from "@/components/home/PromoBanners";
import { BrandMarquee } from "@/components/home/BrandMarquee";
import { FreeShippingBanner } from "@/components/home/FreeShippingBanner";
import { LatestArticles } from "@/components/home/LatestArticles";
import { Reveal } from "@/components/ui/Reveal";
import { Headphones, MessageCircle, Phone, Ticket } from "lucide-react";

export default function HomePage() {
  return (
    <div className="space-y-6 bg-page sm:space-y-8 md:space-y-10">
      <div className="space-y-3">
        <HeroSlider />
        <Stories />
        <QuickActions />
      </div>
      <TrustBar />
      <PromoBanner />
      <CategoryGrid />
      <DeviceCompatibilityBar />
      <FlashDeals />
      <AllProducts />
      <PromoBanners />
      <BestSellers />
      <BrandMarquee />
      <FreeShippingBanner />

      <Reveal>
        <section className="relative mx-4 overflow-hidden rounded-3xl border border-line bg-elevated/70 p-5 shadow-card backdrop-blur md:mx-6 md:p-8 lg:mx-0">
          <div className="tech-grid-bg absolute inset-0 opacity-25" />

          <div className="relative grid items-center gap-6 md:grid-cols-[minmax(0,1fr)_20rem] lg:gap-8">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs font-bold text-primary">
                <Headphones className="h-3.5 w-3.5" />
                مشاوره تلفنی رایگان خرید
              </span>
              <h2 className="mt-3 text-xl font-black leading-snug md:text-3xl">
                سوالی درباره سازگاری محصول با گوشی خود دارید؟
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted md:text-base">
                تیم پشتیبانی ما روزانه صدها پرسش درباره کابل، شارژر و لوازم گیمینگ
                پاسخ می‌دهد — کافیست تماس بگیرید.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-muted">
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-success" />
                  پاسخ‌گویی زیر ۲ دقیقه
                </span>
                <span>همه‌روزه ۹ صبح تا ۹ شب</span>
                <span>به‌جز روزهای تعطیل</span>
              </div>
            </div>

            {/* support widget */}
            <div className="w-full rounded-2xl border border-line bg-surface/80 p-5 shadow-card">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
                  <Phone className="h-5 w-5" strokeWidth={2} />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-muted">پشتیبانی فروش</p>
                  <p className="truncate text-sm font-black">09386596355</p>
                </div>
                <span className="mr-auto flex shrink-0 items-center gap-1.5 rounded-full bg-success/15 px-2.5 py-1 text-[10px] font-black text-success">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-success" />
                  آنلاین
                </span>
              </div>

              <a
                href="tel:09386596355"
                className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary text-sm font-black text-white shadow-[0_14px_34px_-16px_rgb(var(--c-primary)/0.75)] transition-all hover:bg-primary-700 active:scale-[0.98] focus-ring dark:text-slate-950"
              >
                <Phone className="h-4 w-4" />
                تماس مستقیم با کارشناس
              </a>

              <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                <a
                  href="/account"
                  className="flex h-10 items-center justify-center gap-1.5 rounded-xl border border-line bg-elevated text-xs font-bold text-ink transition-colors hover:border-primary/50 hover:text-primary focus-ring"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  گفتگوی آنلاین
                </a>
                <a
                  href="/account"
                  className="flex h-10 items-center justify-center gap-1.5 rounded-xl border border-line bg-elevated text-xs font-bold text-ink transition-colors hover:border-primary/50 hover:text-primary focus-ring"
                >
                  <Ticket className="h-3.5 w-3.5" />
                  ثبت تیکت
                </a>
              </div>

              <p className="mt-3 text-center text-[10px] font-semibold text-muted">
                تماس رایگان از خطوط ثابت · بدون هزینه انتظار
              </p>
            </div>
          </div>
        </section>
      </Reveal>

      <LatestArticles />
    </div>
  );
}
