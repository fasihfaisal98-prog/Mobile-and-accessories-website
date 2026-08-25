import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { ShoppingCart, Menu, X } from "lucide-react";
import SearchBar from "./SearchBar";
import { useCart } from "../context/CartContext";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Mobiles", to: "/category/smartphones" },
  { label: "Accessories", to: "/category/covers" },
  { label: "Smart Watches", to: "/category/smartwatches" },
  { label: "Earbuds", to: "/category/earbuds" },
  { label: "Power Banks", to: "/category/powerbanks" },
  { label: "Chargers", to: "/category/chargers" },
  { label: "Contact Us", to: "/contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { getCartCount } = useCart();
  const cartCount = getCartCount();

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-100 shadow-sm">
      {/* Main row */}
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex items-center gap-4 h-16 md:h-20">
          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-2 -ml-2 text-ink"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0 group">
            <span className="relative flex items-center justify-center w-9 h-9 rounded-full bg-ink">
              <span className="firefly-dot absolute w-9 h-9 animate-blink" />
              <span className="relative w-2.5 h-2.5 rounded-full bg-glow" />
            </span>
            <span className="font-display font-bold text-lg md:text-xl text-ink tracking-tight">
              Jugnu<span className="text-glow-deep">Web</span>
            </span>
          </Link>

          {/* Search - desktop */}
          <div className="hidden md:block flex-1 max-w-xl mx-4">
            <SearchBar />
          </div>

          <div className="flex-1 md:hidden" />

          {/* Cart */}
          <Link
            to="/cart"
            className="relative flex items-center gap-2 p-2 rounded-full hover:bg-mist transition-colors"
            aria-label="Cart"
          >
            <ShoppingCart size={24} className="text-ink" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-glow text-ink text-[10px] font-bold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
        </div>

        {/* Search - mobile */}
        <div className="md:hidden pb-3">
          <SearchBar />
        </div>
      </div>

      {/* Nav links row - desktop */}
      <nav className="hidden lg:block bg-ink">
        <div className="max-w-7xl mx-auto px-6">
          <ul className="flex items-center gap-1 h-11 text-sm font-medium">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    `px-4 h-11 flex items-center transition-colors ${
                      isActive ? "text-glow" : "text-white/85 hover:text-glow"
                    }`
                  }
                  end={link.to === "/"}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-ink border-t border-white/10">
          <ul className="flex flex-col px-4 py-2 text-sm font-medium">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `block py-3 border-b border-white/5 ${isActive ? "text-glow" : "text-white/85"}`
                  }
                  end={link.to === "/"}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
