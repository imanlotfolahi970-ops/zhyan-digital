"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Headset, House, LayoutGrid, ShoppingCart, User } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useCartContext } from "@/components/providers/CartContext";

interface BottomNavItem {
  label: string;
  href: string;
  Icon: LucideIcon;
}

const items: BottomNavItem[] = [
  { label: "صفحه اصلی", href: "/", Icon: House },
  { label: "محصولات", href: "/products", Icon: LayoutGrid },
  { label: "سبد خرید", href: "/cart", Icon: ShoppingCart },
  { label: "حساب کاربری", href: "/account", Icon: User },
  { label: "پشتیبانی", href: "/support", Icon: Headset },
];

export function BottomNav() {
  const pathname = usePathname();
  const { totalItems } = useCartContext();

  return (
    <nav
      aria-label="ناوبری اصلی"
      className="fixed inset-x-0 bottom-0 z-40 flex justify-center px-3 md:hidden"
    >
      <ul className="flex w-full max-w-[430px] items-end justify-between rounded-full border border-line/70 bg-white/95 px-1.5 pb-[calc(0.4rem_+_env(safe-area-inset-bottom))] pt-1.5 shadow-[0_12px_34px_-14px_rgb(0_0_0/0.35)] backdrop-blur-md dark:border-white/10 dark:bg-slate-900/95">
        {items.map(({ label, href, Icon }) => {
          const active = pathname === href;

          return (
            <li key={href} className="flex-1">
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className="group flex flex-col items-center gap-1 rounded-2xl py-1 focus-ring"
              >
                <span
                  className={[
                    "flex h-9 w-9 items-center justify-center rounded-full transition-all duration-200",
                    href === "/cart" ? "relative" : "",
                    active
                      ? "bg-primary text-white shadow-[0_8px_18px_-10px_rgb(var(--c-primary)/0.9)]"
                      : "bg-slate-100 text-slate-500 group-hover:bg-slate-200 group-hover:text-slate-700 dark:bg-white/10 dark:text-slate-300 dark:group-hover:bg-white/20",
                  ].join(" ")}
                >
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                  {href === "/cart" && totalItems > 0 && (
                    <span className="absolute -top-1 -right-1 flex h-4 min-w-[16px] items-center justify-center rounded-full border-2 border-white bg-badge-bg px-1 text-[10px] font-bold text-badge-title">
                      {totalItems}
                    </span>
                  )}
                </span>
                <span
                  className={[
                    "truncate text-[10px] font-bold leading-none transition-colors",
                    active
                      ? "text-primary"
                      : "text-slate-500 group-hover:text-slate-700 dark:text-slate-400",
                  ].join(" ")}
                >
                  {label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
