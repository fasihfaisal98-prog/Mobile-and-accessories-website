import { brands } from "../data/products";

export default function BrandSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 md:px-6 py-14">
      <div className="flex items-end justify-between mb-6">
        <div>
          <p className="text-xs font-semibold text-glow-deep uppercase tracking-wide">Trusted names</p>
          <h2 className="text-2xl md:text-3xl font-bold text-ink mt-1">Popular Brands</h2>
        </div>
      </div>
      <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
        {brands.map((brand) => (
          <div
            key={brand.id}
            className="flex items-center justify-center h-16 rounded-xl border border-slate-100 bg-mist hover:bg-white hover:border-glow hover:shadow-card transition-all text-sm font-semibold text-ink"
          >
            {brand.name}
          </div>
        ))}
      </div>
    </section>
  );
}
