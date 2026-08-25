import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import TopBar from "./components/TopBar";
import Navbar from "./components/Navbar";
import CategoryMenu from "./components/CategoryMenu";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Category from "./pages/Category";
import Cart from "./pages/Cart";
import SearchResults from "./pages/SearchResults";
import Contact from "./pages/Contact";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTop />
      <TopBar />
      <Navbar />
      <CategoryMenu />
      

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/category/:id" element={<Category />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/search" element={<SearchResults />} />
          <Route path="/contact" element={<Contact />} />
          <Route
            path="*"
            element={
              <div className="max-w-3xl mx-auto px-6 py-24 text-center">
                <h1 className="text-3xl font-bold text-ink">404</h1>
                <p className="text-slate-450 mt-2">This page doesn't exist.</p>
              </div>
            }
          />
        </Routes>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
