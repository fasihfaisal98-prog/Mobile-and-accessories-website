import { useState, useMemo } from "react";
import Hero from "../components/Hero";
import CategoryCard from "../components/CategoryCard";
import ProductGrid from "../components/ProductGrid";
import FlashSale from "../components/FlashSale";
import BrandSection from "../components/BrandSection";
import Features from "../components/Features";
import { categories, products } from "../data/products";

const TABS = [
  { id: "featured", label: "Featured Products" },
  { id: "latest", label: "Latest Mobiles" },
  { id: "bestseller", label: "Best Sellers" },
  { id: "accessories", label: "Accessories" },
];

const ACCESSORY_CATEGORIES = ["earbuds", "chargers", "powerbanks", "cables", "covers", "smartwatches", "speakers"];

export default function Home() {
  const [activeTab, setActiveTab] = useState("featured");

  const tabProducts = useMemo(() => {
    if (activeTab === "accessories") {
      return products.filter((p) => ACCESSORY_CATEGORIES.includes(p.category)).slice(0, 10);
    }
    return products.filter((p) => p.tags.includes(activeTab)).slice(0, 10);
  }, [activeTab]);

  const dealsProducts = useMemo(() => products.filter((p) => p.tags.includes("deals")).slice(0, 5), []);

  return (
    <div>
      <Hero />

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-14">
        <div className="text-center mb-8">
          <p className="text-xs font-semibold text-glow-deep uppercase tracking-wide">Browse by category</p>
          <h2 className="text-2xl md:text-3xl font-bold text-ink mt-1">Shop by Category</h2>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-4">
          {categories.map((cat) => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </div>
      </section>

      <FlashSale products={dealsProducts} />

      {/* Featured tabs */}
      <section className="bg-mist">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-14">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-ink">Discover Products</h2>
            <div className="flex flex-wrap gap-2">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`text-sm font-semibold px-4 py-2 rounded-full transition-colors ${
                    activeTab === tab.id
                      ? "bg-ink text-white"
                      : "bg-white text-slate-450 border border-slate-200 hover:border-ink"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
          <ProductGrid products={tabProducts} emptyMessage="No products in this collection yet." />
        </div>
      </section>

      <BrandSection />
      <Features />
    </div>
  );
}
