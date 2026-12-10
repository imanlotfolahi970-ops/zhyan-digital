const brands = [
  "Apple",
  "Samsung",
  "Xiaomi",
  "Anker",
  "Baseus",
  "UGREEN",
  "JBL",
  "Sony",
  "Razer",
  "Logitech",
  "HyperX",
  "Huawei",
];

export function BrandMarquee() {
  const row = [...brands, ...brands];

  return (
    <section className="overflow-hidden rounded-2xl border border-line bg-elevated/50 py-6 backdrop-blur">
      <p className="mb-4 text-center text-xs font-bold uppercase tracking-widest text-muted">
        برندهای محبوب فروشگاه
      </p>
      <div className="mask-fade-x relative flex overflow-hidden">
        <div className="flex w-max animate-marquee items-center gap-10 pr-10">
          {row.map((brand, i) => (
            <span
              key={`${brand}-${i}`}
              className="whitespace-nowrap text-lg font-black tracking-tight text-muted/70 transition-colors duration-300 hover:text-ink md:text-xl"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
