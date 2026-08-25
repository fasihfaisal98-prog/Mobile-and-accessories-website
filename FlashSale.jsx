import { useEffect, useState } from "react";
import { Zap } from "lucide-react";
import ProductCard from "./ProductCard";

// ==========================================
// FLASH SALE PRODUCTS
// CHANGE YOUR PRODUCT INFORMATION HERE
// ==========================================

const flashSaleProducts = [
  {
    id: 1,
    name: "Xiaomi Redmi Note 13 Pro",
    brand: "Xiaomi",
    image:"https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&auto=format&fit=crop",
    price: 74999,
    originalPrice: 89999,
    rating: 4.5,
    reviews: 120,
    stock: 8,
    
  },

  {
    id: 2,
    name: "Samsung Galaxy A55",
    brand: "Samsung",
    image:
      "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800&auto=format&fit=crop",
    price: 99999,
    originalPrice: 114999,
    rating: 4.7,
    reviews: 85,
    stock: 5,
  },

  {
    id: 3,
    name: "iPhone 13",
    brand: "Apple",
    image:
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&auto=format&fit=crop",
    price: 139999,
    originalPrice: 159999,
    rating: 4.8,
    reviews: 210,
    stock: 3,
  },

  {
    id: 4,
    name: "OnePlus 12",
    brand: "OnePlus",
    image:
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&auto=format&fit=crop",
    price: 119999,
    originalPrice: 134999,
    rating: 4.6,
    reviews: 96,
    stock: 7,
  },

  {
    id: 5,
    name: "AirPods Pro 2",
    brand: "Apple",
    image:
      "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=800&auto=format&fit=crop",
    price: 49999,
    originalPrice: 59999,
    rating: 4.6,
    reviews: 76,
    stock: 10,
  },
  
];

// ==========================================
// COUNTDOWN FUNCTION
// ==========================================

function getTimeLeft(target) {
  const diff = Math.max(0, target - Date.now());

  return {
    h: Math.floor(diff / 3600000),
    m: Math.floor((diff % 3600000) / 60000),
    s: Math.floor((diff % 60000) / 1000),
  };
}

// ==========================================
// FLASH SALE COMPONENT
// ==========================================

export default function FlashSale() {
  // Sale lasts for 8 hours
  const [target] = useState(
    () => Date.now() + 8 * 60 * 60 * 1000
  );

  const [time, setTime] = useState(() =>
    getTimeLeft(target)
  );

  // Update countdown every second
  useEffect(() => {
    const id = setInterval(() => {
      setTime(getTimeLeft(target));
    }, 1000);

    return () => clearInterval(id);
  }, [target]);

  // Add 0 before single digit
  const pad = (number) => String(number).padStart(2, "0");

  return (
    <section className="max-w-7xl mx-auto px-4 md:px-6 py-14">

      {/* ==========================================
          FLASH SALE HEADER
      ========================================== */}

      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">

        {/* Left Side */}
        <div className="flex items-center gap-3">

          <span className="flex items-center justify-center w-10 h-10 rounded-full bg-glow/15">
            <Zap
              size={18}
              className="text-glow-deep"
            />
          </span>

          <div>
            <p className="text-xs font-semibold text-glow-deep uppercase tracking-wide">
              Limited Time
            </p>

            <h2 className="text-2xl md:text-3xl font-bold text-ink">
              Flash Sale
            </h2>
          </div>

        </div>

        {/* ==========================================
            COUNTDOWN
        ========================================== */}

        <div className="flex items-center gap-2">

          {/* Hours */}
          <div className="flex flex-col items-center bg-ink text-white rounded-xl px-3 py-2 min-w-[52px]">
            <span className="font-display font-bold text-lg leading-none">
              {pad(time.h)}
            </span>

            <span className="text-[10px] text-white/60 mt-1">
              Hrs
            </span>
          </div>

          {/* Minutes */}
          <div className="flex flex-col items-center bg-ink text-white rounded-xl px-3 py-2 min-w-[52px]">
            <span className="font-display font-bold text-lg leading-none">
              {pad(time.m)}
            </span>

            <span className="text-[10px] text-white/60 mt-1">
              Min
            </span>
          </div>

          {/* Seconds */}
          <div className="flex flex-col items-center bg-ink text-white rounded-xl px-3 py-2 min-w-[52px]">
            <span className="font-display font-bold text-lg leading-none">
              {pad(time.s)}
            </span>

            <span className="text-[10px] text-white/60 mt-1">
              Sec
            </span>
          </div>

        </div>
      </div>

      {/* ==========================================
          PRODUCT CARDS
      ========================================== */}

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-5">

        {flashSaleProducts.map((product) => (

          <ProductCard
            key={product.id}

            id={product.id}
            name={product.name}
            brand={product.brand}
            image={product.image}
            price={product.price}
            originalPrice={product.originalPrice}
            rating={product.rating}
            reviews={product.reviews}
            stock={product.stock}
          />

        ))}

      </div>

    </section>
  );
}