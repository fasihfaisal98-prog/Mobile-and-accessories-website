import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import ProductGrid from "../components/ProductGrid";
import { searchProducts } from "../data/products";

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const results = useMemo(() => searchProducts(query), [query]);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-10">
      <div className="flex items-center gap-2 text-slate-450 text-sm mb-2">
        <Search size={15} />
        Search results
      </div>
      <h1 className="text-2xl md:text-3xl font-bold text-ink mb-1">
        {results.length} results for "{query}"
      </h1>
      <p className="text-sm text-slate-450 mb-8">Search by product name, brand, or category.</p>

      <ProductGrid
        products={results}
        emptyMessage={`We couldn't find anything for "${query}". Try a different keyword or browse our categories.`}
      />
    </div>
  );
}
