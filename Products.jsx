import { useMemo, useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import ProductGrid from "../components/ProductGrid";
import { products, categories, brands } from "../data/products";

const SORT_OPTIONS = [
  { id: "default", label: "Default" },
  { id: "price-asc", label: "Price: Low to High" },
  { id: "price-desc", label: "Price: High to Low" },
  { id: "rating", label: "Top Rated" },
];

export default function Products() {
  const [category, setCategory] = useState("all");
  const [brand, setBrand] = useState("all");
  const [sort, setSort] = useState("default");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    let list = [...products];
    if (category !== "all") list = list.filter((p) => p.category === category);
    if (brand !== "all") list = list.filter((p) => p.brand === brand);
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (sort === "rating") list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [category, brand, sort]);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-10">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-ink">All Products</h1>
          <p className="text-sm text-slate-450 mt-1">{filtered.length} products found</p>
        </div>
        <button
          onClick={() => setFiltersOpen((v) => !v)}
          className="lg:hidden flex items-center gap-2 text-sm font-semibold border border-slate-200 rounded-full px-4 py-2"
        >
          <SlidersHorizontal size={15} /> Filters
        </button>
      </div>

      <div className="grid lg:grid-cols-[220px_1fr] gap-8">
        {/* Filters sidebar */}
        <aside className={`${filtersOpen ? "block" : "hidden"} lg:block`}>
          <div className="bg-white border border-slate-100 rounded-2xl p-5 space-y-6 sticky top-24">
            <div>
              <h3 className="text-sm font-semibold text-ink mb-3">Category</h3>
              <div className="space-y-2 text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    checked={category === "all"}
                    onChange={() => setCategory("all")}
                    className="accent-glow-deep"
                  />
                  All Categories
                </label>
                {categories.map((cat) => (
                  <label key={cat.id} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      checked={category === cat.id}
                      onChange={() => setCategory(cat.id)}
                      className="accent-glow-deep"
                    />
                    {cat.name}
                  </label>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-ink mb-3">Brand</h3>
              <div className="space-y-2 text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    checked={brand === "all"}
                    onChange={() => setBrand("all")}
                    className="accent-glow-deep"
                  />
                  All Brands
                </label>
                {brands.map((b) => (
                  <label key={b.id} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      checked={brand === b.name}
                      onChange={() => setBrand(b.name)}
                      className="accent-glow-deep"
                    />
                    {b.name}
                  </label>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Product listing */}
        <div>
          <div className="flex justify-end mb-4">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="text-sm border border-slate-200 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-glow/40"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  Sort: {opt.label}
                </option>
              ))}
            </select>
          </div>
          <ProductGrid products={filtered} emptyMessage="No products match these filters." />
        </div>
      </div>
    </div>
  );
}
