import Link from "next/link";
import Image from "next/image";

interface QuickAction {
  label: string;
  href: string;
  image: string;
}

const actions: QuickAction[] = [
  { label: "خرید اقساطی", href: "/products", image: "/img/qn-installment.jpg" },
  { label: "خرید عمده", href: "/products", image: "/img/qn-wholesale.jpg" },
  { label: "کارت هدیه", href: "/products", image: "/img/qn-giftcard.jpg" },
  { label: "کلاب", href: "/account", image: "/img/qn-club.jpg" },
  { label: "وبلاگ", href: "#", image: "/img/qn-blog.jpg" },
  { label: "حراج", href: "/products?onSale=1", image: "/img/qn-sale.jpg" },
  { label: "ماموریت ها", href: "/account", image: "/img/qn-missions.jpg" },
];

export function QuickActions() {
  return (
    <nav aria-label="دسترسی سریع">
      <ul className="grid grid-cols-4 gap-2.5 sm:grid-cols-7 sm:gap-3">
        {actions.map((action) => (
          <li key={action.label}>
            <Link
              href={action.href}
              title={action.label}
              className="group flex flex-col items-center gap-2 rounded-2xl border border-white/70 bg-white/85 px-2 py-3 shadow-md shadow-emerald-950/5 backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-1 hover:bg-white/95 hover:shadow-lg hover:shadow-emerald-900/10 focus-ring"
            >
              <span className="relative block aspect-square w-full max-w-[80px] overflow-hidden rounded-xl">
                <Image
                  src={action.image}
                  alt={action.label}
                  fill
                  sizes="(max-width: 640px) 25vw, 12vw"
                  className="object-cover"
                />
              </span>
              <span className="text-center text-xs font-semibold leading-snug text-slate-800 md:text-sm">
                {action.label}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
