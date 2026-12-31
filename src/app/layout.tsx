import type { Metadata, Viewport } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { LiveSearch } from "@/components/search/LiveSearch";
import { ToastHost } from "@/components/ui/ToastHost";
import { BottomNav } from "@/components/BottomNav";
import { ThemeProvider, themeScript } from "@/components/providers/ThemeProvider";
import { CartProvider } from "@/components/providers/CartContext";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://zhyan-digital.vercel.app"),
  title: {
    default: "ژیان دیجیتال | فروشگاه لوازم جانبی موبایل و گیمینگ",
    template: "%s | ژیان دیجیتال",
  },
  description:
    "خرید آنلاین کابل، شارژر، هندزفری و لوازم گیمینگ با تضمین اصالت، گارانتی سلامت و ارسال سریع — فروشگاه ژیان دیجیتال",
  keywords: [
    "لوازم جانبی موبایل",
    "کابل شارژ",
    "شارژر",
    "هندزفری",
    "لوازم گیمینگ",
    "دسته بازی",
  ],
  openGraph: {
    title: "ژیان دیجیتال | فروشگاه لوازم جانبی موبایل و گیمینگ",
    description: "کابل، شارژر، هندزفری و لوازم گیمینگ اصل با ارسال سریع",
    locale: "fa_IR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#07090d" },
    { media: "(prefers-color-scheme: light)", color: "#f6f7fa" },
  ],
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="pb-[calc(5.5rem_+_env(safe-area-inset-bottom))] md:pb-0">
        <CartProvider>
          <ThemeProvider>
            <Header />
            {children}
            <Footer />
            <BottomNav />
            <CartDrawer />
            <LiveSearch />
            <ToastHost />
          </ThemeProvider>
        </CartProvider>
      </body>
    </html>
  );
}
