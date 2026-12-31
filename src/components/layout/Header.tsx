"use client";

import Link from "next/link";
import { CartIcon, LoginIcon, SearchIcon, UserProfileIcon } from "@/components/icons";
import { useCartContext } from "@/components/providers/CartContext";
import { useUi } from "@/stores/ui";

const megaLinks = [
  { href: "/products?inStock=1&sort=newest", label: "همه کالاها" },
  { href: "/products?sort=bestsellers", label: "پرفروش ترین‌ها" },
  { href: "/products?onSale=1", label: "تخفیف‌ها و پیشنهادات" },
  { href: "#", label: "سوالات متداول" },
  { href: "#", label: "شرایط استفاده" },
  { href: "#", label: "قوانین و مقررات" },
];

export function Header() {
  const { totalItems: count, open: openCart } = useCartContext();
  const setSearchOpen = useUi((s) => s.setSearchOpen);

  return (
    <header id="AppHeader" className="sticky top-0 z-30 bg-header lg:static lg:z-40">
      <div className="relative z-10 bg-header shadow-[0_1px_2px_rgb(0_0_0/0.06),0_10px_24px_-18px_rgb(0_0_0/0.45)]">
        <div className="container mx-auto bg-header px-2">
          <div className="grid grid-cols-4 gap-3">
            <div className="col-span-3">
              <div className="flex items-center py-3">
                <div className="relative inline-block hidden rtl:ml-2 ltr:mr-2 lg:block">
                  <Link href="/" className="block w-fit" aria-current="page">
                    <div className="relative mx-auto h-[50px] max-w-[120px]">
                      <img
                        alt="لوگو"
                        title="لوگو"
                        src="/img/logo.png"
                        className="h-full w-full object-contain p-1"
                      />
                    </div>
                  </Link>
                </div>

                <div className="relative z-20 w-full leading-9 rtl:ml-3 ltr:mr-3 lg:w-[600px]">
                  <button
                    type="button"
                    onClick={() => setSearchOpen(true)}
                    aria-label="جستجوی محصولات"
                    className="flex h-11 w-full grow items-center justify-between rounded-xl border border-line bg-white px-2 text-right shadow-[0_1px_2px_rgb(0_0_0/0.04),0_6px_16px_-10px_rgb(0_0_0/0.25)] transition-colors duration-200 hover:border-primary/40 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25 lg:px-4"
                  >
                    <span className="pointer flex">
                      <SearchIcon className="text-xl text-primary" />
                    </span>
                    <span className="grow text-ellipsis rtl:pr-2 ltr:pl-2 lg:rtl:pr-2 lg:ltr:pl-2">
                      <span className="flex py-2 text-sm font-normal text-search-icon">
                        جستجو در محصولات...
                      </span>
                    </span>
                  </button>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end">
              <div className="z-10">
                <Link href="/account">
                  <div className="hidden rounded-xl border border-m-profile-border bg-m-profile-btn px-2 py-3 text-xs font-semibold text-m-profile-btn-title hover:bg-m-profile-btn-hover hover:text-m-profile-btn-title-hover md:flex md:flex-row md:items-center md:justify-center">
                    <LoginIcon className="rtl:ml-1 ltr:mr-1 text-[25px]" />
                    ورود یا ثبت‌نام
                  </div>
                  <div className="mt-1 inline-block text-m-profile-icon md:hidden rtl:ml-2 ltr:mr-2">
                    <UserProfileIcon />
                  </div>
                </Link>
              </div>

              <span className="mx-3 hidden h-6 w-px bg-border md:block" />

              <div className="group z-10 flex rtl:mr-1 ltr:ml-1">
                <div className="relative cursor-pointer">
                  <button
                    type="button"
                    title="سبد خرید"
                    aria-label={`سبد خرید (${count})`}
                    onClick={openCart}
                    className="icon-contain flex h-[35px] w-[35px] items-center justify-center rounded-lg bg-m-cart-icon-bg text-m-cart-icon-title hover:bg-m-cart-icon-bg-active hover:text-m-cart-icon-title-active"
                  >
                    <CartIcon />
                    {count > 0 && (
                      <span className="absolute -left-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-md border-2 border-white bg-badge-bg px-1 text-[12px] font-bold text-badge-title">
                        {count}
                      </span>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <nav
        id="MegaMenu"
        className="hidden h-[50px] bg-header shadow lg:block"
        aria-label="منوی اصلی"
      >
        <div className="container mx-auto px-2 text-[14px]">
          <div className="relative w-full">
            <div className="nav_group relative flex">
              {megaLinks.map((link) => (
                <div
                  key={link.label}
                  className="nav_group-item relative flex h-[51px] cursor-pointer items-center px-3 text-[13px] text-[#626873] after:absolute after:bottom-px after:left-0 after:h-0.5 after:w-0 after:bg-primary-400 after:transition-all after:duration-300 hover:after:w-full"
                >
                  <div className="flex items-center text-menu-title">
                    <a href={link.href} title={link.label}>
                      {link.label}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
