import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Star, Minus, Plus, ShoppingCart, MessageCircle, ShieldCheck, Truck, ChevronRight } from "lucide-react";
import { getProductById, getRelatedProducts } from "../data/products";
import { useCart } from "../context/CartContext";
import { formatPKR, buildWhatsAppUrl, singleProductMessage } from "../utils/whatsapp";
import ProductGrid from "../components/ProductGrid";

export default function ProductDetails() {
  const { id } = useParams();
  const product = getProductById(id);
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setQty(1);
    setActiveImage(0);
    setAdded(false);
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-24 text-center">
        <h1 className="text-2xl font-bold text-ink">If you want to order this product Get complete detials on whatsappNumber</h1>
        <p className="text-slate-450 mt-2">Get details of any products on the whatsappNumber</p>
        <Link to="/products" className="inline-block mt-6 text-glow-deep font-semibold">
          Browse all products →
        </Link>
      </div>
    );
  }

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;
  const related = getRelatedProducts(product);
  const gallery = product.gallery?.length ? product.gallery : [product.image];

  const handleAddToCart = () => {
    addToCart(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1 text-xs text-slate-450 mb-6">
        <Link to="/" className="hover:text-glow-deep">Home</Link>
        <ChevronRight size={12} />
        <Link to={`/category/${product.category}`} className="hover:text-glow-deep capitalize">
          {product.category}
        </Link>
        <ChevronRight size={12} />
        <span className="text-ink line-clamp-1">{product.name}</span>
      </div>

      <div className="grid md:grid-cols-2 gap-10">
        {/* Left: gallery */}
        <div>
          <div className="aspect-square rounded-2xl overflow-hidden bg-mist border border-slate-100">
            <img src={gallery[activeImage]} alt={product.name} className="w-full h-full object-cover" />
          </div>
          {gallery.length > 1 && (
            <div className="flex gap-3 mt-4">
              {gallery.map((img, i) => (
                <button
                  key={img + i}
                  onClick={() => setActiveImage(i)}
                  className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-colors ${
                    activeImage === i ? "border-glow-deep" : "border-slate-100"
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: info */}
        <div>
          <p className="text-xs font-semibold text-glow-deep uppercase tracking-wide">{product.brand}</p>
          <h1 className="text-2xl md:text-3xl font-bold text-ink mt-1">{product.name}</h1>

          <div className="flex items-center gap-2 mt-3 text-sm text-slate-450">
            <div className="flex items-center gap-1">
              <Star size={15} className="fill-glow text-glow" />
              {product.rating}
            </div>
            <span>·</span>
            <span>{product.reviews} reviews</span>
          </div>

          <div className="flex items-baseline gap-3 mt-5">
            <span className="text-3xl font-bold text-ink">{formatPKR(product.price)}</span>
            {discount > 0 && (
              <>
                <span className="text-base text-slate-400 line-through">{formatPKR(product.originalPrice)}</span>
                <span className="text-sm font-bold text-glow-deep bg-glow/15 px-2 py-0.5 rounded-full">
                  -{discount}%
                </span>
              </>
            )}
          </div>

          <p className={`mt-2 text-sm font-medium ${product.stock > 0 ? "text-spark-deep" : "text-red-400"}`}>
            {product.stock > 0 ? `In stock — ${product.stock} units available` : "Currently out of stock"}
          </p>

          <p className="mt-5 text-sm text-slate-450 leading-relaxed">{product.description}</p>

          {product.specs?.length > 0 && (
            <ul className="mt-5 space-y-2">
              {product.specs.map((spec) => (
                <li key={spec} className="flex items-center gap-2 text-sm text-ink">
                  <span className="w-1.5 h-1.5 rounded-full bg-glow shrink-0" />
                  {spec}
                </li>
              ))}
            </ul>
          )}

          {/* Quantity selector */}
          <div className="flex items-center gap-4 mt-7">
            <span className="text-sm font-semibold text-ink">Quantity</span>
            <div className="flex items-center border border-slate-200 rounded-full">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="p-2.5 hover:text-glow-deep"
                aria-label="Decrease quantity"
              >
                <Minus size={14} />
              </button>
              <span className="w-8 text-center text-sm font-semibold">{qty}</span>
              <button
                onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
                className="p-2.5 hover:text-glow-deep"
                aria-label="Increase quantity"
              >
                <Plus size={14} />
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 mt-6">
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="flex-1 flex items-center justify-center gap-2 bg-ink hover:bg-ink2 text-white font-semibold px-6 py-3.5 rounded-full disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ShoppingCart size={18} />
              {added ? "Added to Cart ✓" : "Add to Cart"}
            </button>
            <a
              href={buildWhatsAppUrl(singleProductMessage(product))}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 bg-spark-deep hover:opacity-90 text-white font-semibold px-6 py-3.5 rounded-full transition-opacity"
            >
              <MessageCircle size={18} />
              Order on WhatsApp
            </a>
          </div>

          <div className="flex flex-wrap gap-6 mt-7 pt-6 border-t border-slate-100">
            <div className="flex items-center gap-2 text-xs text-slate-450">
              <Truck size={16} className="text-glow-deep" /> Fast nationwide delivery
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-450">
              <ShieldCheck size={16} className="text-glow-deep" /> 100% genuine, warranty included
            </div>
          </div>
        </div>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <div className="mt-16">
          <h2 className="text-xl md:text-2xl font-bold text-ink mb-6">You may also like</h2>
          <ProductGrid products={related} />
        </div>
      )}
    </div>
  );
}
