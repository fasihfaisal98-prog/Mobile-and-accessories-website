import { useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import * as Icons from "lucide-react";
import ProductGrid from "../components/ProductGrid";
import { categories, products } from "../data/products";

export default function Category() {
  const { id } = useParams();
  const category = categories.find((c) => c.id === id);
  const Icon = Icons[category?.icon] || Icons.Smartphone;

  const items = useMemo(() => products.filter((p) => p.category === id), [id]);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-10">
      <div className="flex items-center gap-1 text-xs text-slate-450 mb-6">
        <Link to="/" className="hover:text-glow-deep">Home</Link>
        <Icons.ChevronRight size={12} />
        <span className="text-ink">{category?.name || "Category"}</span>
      </div>

      <div className="flex items-center gap-3 mb-8">
        <span className="flex items-center justify-center w-12 h-12 rounded-full bg-glow/15">
          <Icon size={22} className="text-glow-deep" />
        </span>
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-ink">{category?.name || "Category"}</h1>
          <p className="text-sm text-slate-450 mt-0.5">{items.length} products</p>
        </div>
      </div>

      <ProductGrid
        products={items}
        emptyMessage="No products in this category yet — check back soon, or browse other categories."
      />
    </div>
  );
}
