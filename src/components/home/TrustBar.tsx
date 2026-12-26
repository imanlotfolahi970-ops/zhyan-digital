import { BadgeCheck, Headphones, ShieldCheck, Truck } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const features = [
  {
    icon: Truck,
    title: "ارسال سریع",
    description: "تحویل ۲ تا ۴ روزه به سراسر کشور",
  },
  {
    icon: ShieldCheck,
    title: "گارانتی بازگشت",
    description: "۷ روز فرصت بازگشت بدون قید و شرط کالا",
  },
  {
    icon: BadgeCheck,
    title: "تضمین اصالت",
    description: "کالای اصل و اورجینال با ضمانت ژیان",
  },
  {
    icon: Headphones,
    title: "پشتیبانی واقعی",
    description: "مشاوره تلفنی و آنلاین از ۹ صبح تا ۹ شب",
  },
];

export function TrustBar() {
  return (
    <section className="grid grid-cols-2 gap-2 px-4 sm:gap-3 md:px-6 lg:grid-cols-4 lg:px-0">
      {features.map((f, i) => (
        <Reveal key={f.title} delay={i * 0.07}>
          <div className="group flex h-full items-start gap-2.5 rounded-2xl border border-line bg-elevated p-3 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 sm:gap-3 sm:p-4">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-white dark:group-hover:text-slate-950 sm:h-11 sm:w-11">
              <f.icon className="h-5 w-5" strokeWidth={1.8} />
            </span>
            <div className="min-w-0">
              <h3 className="text-sm font-extrabold">{f.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-muted">{f.description}</p>
            </div>
          </div>
        </Reveal>
      ))}
    </section>
  );
}
