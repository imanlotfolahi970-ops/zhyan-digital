import { ArrowLeftAlt } from "@/components/icons";

const services = [
  {
    img: "/img/svc-aftersales.png",
    title: "خدمات پس از فروش",
    desc: "پشتیبانی پس از خرید تا مشتری راضی باشد",
  },
  {
    img: "/img/svc-shipping.jpg",
    title: "ارسال سریع و مطمئن",
    desc: "تحویل مطمئن و سریع محصولات",
  },
  {
    img: "/img/svc-return.jpg",
    title: "ضمانت بازگشت کالا",
    desc: "مرجوع کردن کالا بدون نگرانی",
  },
  {
    img: "/img/svc-original.jpg",
    title: "ضمانت اصل بودن کالا",
    desc: "اطمینان از خرید کالای اورجینال",
  },
];

const socials = [
  { img: "/img/social-instagram.png", title: "instagram", href: "https://instagram.com/zhyan_digital" },
  { img: "/img/social-telegram.jpg", title: "telegram", href: "https://telegram.com/zhyan_digital" },
  { img: "/img/social-rubika.png", title: "Rubika", href: "https://rubika.ir/zhyan_digital" },
  { img: "/img/social-ble.png", title: "Ble", href: "https://ble.ir/zhyan_digital" },
];

const linkColumns = [
  {
    title: "خدمات مشتریان",
    links: [
      { label: "سوالات متداول", href: "#" },
      { label: "حریم خصوصی", href: "#" },
      { label: "شرایط استفاده", href: "#" },
    ],
  },
  {
    title: "دسترسی سریع",
    links: [
      { label: "صفحه اول", href: "/" },
      { label: "وبلاگ", href: "#" },
      { label: "شگفت انگیزها", href: "/products" },
      { label: "پشتیبانی", href: "/account" },
    ],
  },
  {
    title: "تماس با ما",
    links: [{ label: "قوانین و مقررات", href: "#" }],
  },
];

export function Footer() {
  return (
    <footer id="Footer" className="mt-5 md:mt-10">
      <div className="mx-4">
        <section className="container mt-[50px] grid grid-cols-1 gap-2 rounded-[25px] bg-footer-service-main-bg px-3 py-7 sm:grid-cols-2 lg:grid-cols-4 xl:mt-[100px] xl:grid-cols-6">
          <div className="col-span-full xl:col-span-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4">
              {services.map((s) => (
                <div key={s.title} className="my-2">
                  <div className="group relative flex rounded-xl">
                    <div className="relative h-[70px] w-[70px] overflow-hidden">
                      <img
                        width={70}
                        height={70}
                        alt={s.title}
                        title={s.title}
                        loading="lazy"
                        src={s.img}
                        className="absolute h-full w-full object-contain"
                        style={{ maxHeight: 70 }}
                      />
                    </div>
                    <div className="flex w-[calc(100%-70px)] flex-col justify-center">
                      <p className="guarantee_text ellipsis-2 max-w-full pr-[10px] text-[13px] font-[700] text-footer-service-main-title">
                        {s.title}
                      </p>
                      <p className="guarantee_text ellipsis-2 max-w-full pr-[10px] text-[12px] text-footer-service-title">
                        {s.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="col-span-full my-2 flex flex-col items-center justify-center border-t border-service-main-border pt-4 xl:col-span-2 xl:items-start xl:border-t-0 xl:pt-0 xl:rtl:border-r xl:ltr:border-l">
            <div className="relative mx-auto order-1 px-4 lg:order-3">
              <div className="mb-4 max-w-full text-[15px] font-[700] text-footer-descriptions-title2 lg:text-right lg:ltr:text-left">
                برای آگاهی از قیمت و کالاها در کانال های ما عضو شوید.
              </div>
              <form noValidate>
                <div className="flex rounded-[40px] bg-footer-news-letter-inp-bg p-[7px] lg:mx-auto lg:justify-center">
                  <input
                    type="email"
                    id="email"
                    autoComplete="email"
                    dir="ltr"
                    placeholder=" ایمیل خود را وارد کنید"
                    name="email"
                    className="rtl:ml-2 w-full max-w-full rounded-[40px] bg-footer-news-letter-inp-bg px-3 py-2 text-sm leading-tight text-footer-news-letter-inp-title transition duration-300 focus:outline-none placeholder:text-sm placeholder:rtl:text-right placeholder:ltr:text-left ltr:mr-2 lg:w-64"
                    style={{ fontFamily: "sans-serif" }}
                  />
                  <button
                    type="submit"
                    title="ثبت"
                    className="rounded text-footer-news-letter-btn-title pl-2 transition duration-300 focus:outline-none disabled:opacity-50"
                  >
                    <ArrowLeftAlt className="text-[30px] text-footer-news-letter-btn ltr:rotate-180" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </div>

      <section className="container mx-auto my-10 grid grid-cols-12 gap-5 px-4">
        <div className="group relative col-span-full lg:col-span-6">
          <div className="mb-4">
            <h1 className="inline-block border-service-main-border text-[18px] font-[700] text-footer-descriptions-title rtl:ml-2 rtl:border-l rtl:pl-2 ltr:mr-2 ltr:border-r ltr:pr-2">
              راه های ارتباطی با ما
            </h1>
            <a
              href="tel:09386596355"
              title="شماره پشتیبانی"
              className="mt-4 inline-block text-[15px] text-footer-descriptions-title md:mb-0 md:mt-3"
            >
              <p className="shrink-0">شماره پشتیبانی : 09386596355</p>
            </a>
          </div>
          <p className="mb-4 text-justify text-sm leading-loose text-footer-descriptions-desc lg:mb-0 lg:max-w-[90%]">
            اینستاگرام: instagram.com/Zhyan_Digital
            <br />
            تلگرام: https://t.me/Zhyan_Digital
            <br />
            روبیکا: https://rubika.ir/zhyan_digital
            <br />
            بله: https://ble.ir/zhyan_digital
          </p>
          <div className="relative col-span-full mb-5 mt-7 order-2 sm:col-span-1 md:order-2 lg:col-span-1 lg:order-1">
            <ul className="text-center sm:ltr:text-left sm:rtl:text-right">
              {socials.map((s) => (
                <li key={s.title} className="inline-block rtl:ml-3 ltr:mr-3">
                  <a
                    href={s.href}
                    rel="noopener noreferrer"
                    target="_blank"
                    title={s.title}
                    className="inline-block h-8 w-8"
                  >
                    <img
                      width={32}
                      height={32}
                      alt={s.title}
                      title={s.title}
                      loading="lazy"
                      src={s.img}
                      className="block h-full w-full object-cover object-center"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {linkColumns.map((col) => (
          <div key={col.title} className="group relative col-span-6 my-4 lg:col-span-2 lg:my-0">
            <div className="mb-2 text-footer-links-title font-semibold lg:mb-4">
              {col.title}
            </div>
            <div className="flex flex-col">
              {col.links.map((l) => (
                <div
                  key={l.label}
                  className="inline-block text-sm leading-10 text-footer-links-link transition duration-300 hover:text-footer-links-link-hover"
                >
                  <a href={l.href} title={l.label}>
                    {l.label}
                  </a>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="container footer-copyright relative grid grid-cols-6 xl:px-8">
        <div className="order-2 col-span-full xl:order-1 xl:col-span-4">
          <div className="group relative mt-3 mb-4 flex h-16 max-h-16 items-center overflow-y-hidden rounded-[30px] px-4 text-[13px] font-normal text-footer-copyright-title max-[1279px]:bg-footer-copyright-bg xl:top-[-5px] xl:mb-0 xl:mt-0 xl:rounded-none xl:px-0">
            <div className="flex h-full w-full items-center">
              <span className="block select-none text-footer-copyright-title transition-all duration-300">
                <p>
                  ساخته شده با{" "}
                  <a
                    href="https://mihanshop.com/"
                    target="_blank"
                    rel="noopener"
                    className="text-footer-copyright-title"
                  >
                    فروشگاه ساز میهن شاپ
                  </a>
                </p>
              </span>
            </div>
          </div>
        </div>

        <div className="order-1 col-span-full xl:order-2 xl:col-span-2">
          <div className="group relative xl:top-[-17px]">
            <div className="relative flex max-w-[300px]" dir="rtl">
              <div className="box-border ml-[15px] w-[90px] shrink-0">
                <div className="namad_wrapper flex items-center justify-center rounded-full bg-footer-namads-bg transition-all">
                  <div className="namad_wrapper-box">
                    <a
                      referrerPolicy="origin"
                      target="_blank"
                      rel="noopener noreferrer"
                      href="https://trustseal.enamad.ir/?id=8284761"
                    >
                      <img
                        referrerPolicy="origin"
                        src="/img/namad-enamad.png"
                        alt="نماد اعتماد الکترونیکی"
                      />
                    </a>
                  </div>
                </div>
              </div>
              <div className="box-border ml-[15px] w-[90px] shrink-0">
                <div className="namad_wrapper flex items-center justify-center rounded-full bg-footer-namads-bg transition-all">
                  <div className="namad_wrapper-box">
                    <a
                      target="_blank"
                      rel="noopener noreferrer"
                      href="https://gateway.zibal.ir/trustMe/zhyandigital.ir"
                    >
                      <img src="/img/namad-zibal.png" alt="پرداخت آنلاین زیبال" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </footer>
  );
}
