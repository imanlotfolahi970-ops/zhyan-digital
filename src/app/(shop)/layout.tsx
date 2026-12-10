export default function ShopLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <main className="container min-h-[70vh] pb-16 pt-6 md:pb-12 md:pt-8">
      {children}
    </main>
  );
}
