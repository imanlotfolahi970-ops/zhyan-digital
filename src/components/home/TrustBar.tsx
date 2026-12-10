import { BadgeCheck, Headphones, ShieldCheck, Truck } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const features = [
  {
    icon: Truck,
    title: "ارسال سریع",
    description: "تحویل کمتر از ۲۴ ساعت در تهران، ۲ روزه در شهرستان",
  },
  {
    icon: ShieldCheck,
    title: "گارانتی بازگشت",
    description: "۷ روز فرصت بازگشت بدون قید و شرط کالا",
  },
  {
    icon: BadgeCheck,
    title: "تضمین اصالت",
    description: "کالای اصل و پلمپ با قابلیت استعلام بارکد",
  },
  {
    icon: Headphones,
    title: "پشتیبانی واقعی",
    description: "مشاوره تلفنی و آنلاین از ۹ صبح تا ۹ شب",
  },
];

export function TrustBar() {
  return (
    <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {features.map((f, i) => (
        <Reveal key={f.title} delay={i * 0.07}>
          <div className="group flex h-full items-start gap-3 rounded-2xl border border-line bg-elevated p-4 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/40">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-white dark:group-hover:text-slate-950">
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
