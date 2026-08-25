import { Link } from "react-router-dom";
import { Minus, Plus, Trash2, MessageCircle, ShoppingBag, ArrowLeft } from "lucide-react";
import { useCart } from "../context/CartContext";
import { formatPKR, buildWhatsAppUrl, cartOrderMessage } from "../utils/whatsapp";

export default function Cart() {
  const { cartItems, removeFromCart, increaseQuantity, decreaseQuantity, getCartTotal } = useCart();
  const total = getCartTotal();

  if (cartItems.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-24 text-center">
        <span className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-mist mb-5">
          <ShoppingBag size={28} className="text-slate-450" />
        </span>
        <h1 className="text-2xl font-bold text-ink">Your cart is empty</h1>
        <p className="text-slate-450 mt-2">Looks like you haven't added anything yet.</p>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 mt-6 bg-ink hover:bg-ink2 text-white font-semibold px-6 py-3 rounded-full transition-colors"
        >
          <ArrowLeft size={16} /> Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 md:px-6 py-10">
      <h1 className="text-2xl md:text-3xl font-bold text-ink mb-8">Your Cart</h1>

      <div className="grid lg:grid-cols-[1fr_340px] gap-8">
        {/* Items */}
        <div className="space-y-4">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-4 bg-white border border-slate-100 rounded-2xl p-4 shadow-card"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-20 rounded-xl object-cover bg-mist shrink-0"
              />
              <div className="flex-1 min-w-0">
                <p className="text-[11px] text-slate-450 uppercase tracking-wide">{item.brand}</p>
                <h3 className="text-sm font-semibold text-ink line-clamp-1">{item.name}</h3>
                <p className="text-sm font-bold text-ink mt-1">{formatPKR(item.price)}</p>
              </div>

              <div className="flex items-center border border-slate-200 rounded-full shrink-0">
                <button
                  onClick={() => decreaseQuantity(item.id)}
                  className="p-2 hover:text-glow-deep"
                  aria-label="Decrease quantity"
                >
                  <Minus size={14} />
                </button>
                <span className="w-7 text-center text-sm font-semibold">{item.quantity}</span>
                <button
                  onClick={() => increaseQuantity(item.id)}
                  className="p-2 hover:text-glow-deep"
                  aria-label="Increase quantity"
                >
                  <Plus size={14} />
                </button>
              </div>

              <p className="hidden sm:block w-28 text-right text-sm font-bold text-ink shrink-0">
                {formatPKR(item.price * item.quantity)}
              </p>

              <button
                onClick={() => removeFromCart(item.id)}
                aria-label="Remove item"
                className="p-2 text-slate-400 hover:text-red-500 transition-colors shrink-0"
              >
                <Trash2 size={17} />
              </button>
            </div>
          ))}

          <Link to="/products" className="inline-flex items-center gap-2 text-sm font-semibold text-glow-deep mt-2">
            <ArrowLeft size={15} /> Continue Shopping
          </Link>
        </div>

        {/* Summary */}
        <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-card h-fit sticky top-24">
          <h2 className="text-lg font-bold text-ink mb-4">Order Summary</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-slate-450">
              <span>Items</span>
              <span>{cartItems.reduce((n, i) => n + i.quantity, 0)}</span>
            </div>
            <div className="flex justify-between text-slate-450">
              <span>Delivery</span>
              <span>Confirmed on WhatsApp</span>
            </div>
          </div>
          <div className="flex justify-between items-baseline mt-4 pt-4 border-t border-slate-100">
            <span className="font-semibold text-ink">Total</span>
            <span className="text-xl font-bold text-ink">{formatPKR(total)}</span>
          </div>

          <a
            href={buildWhatsAppUrl(cartOrderMessage(cartItems, total))}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 w-full flex items-center justify-center gap-2 bg-spark-deep hover:opacity-90 text-white font-semibold px-6 py-3.5 rounded-full transition-opacity"
          >
            <MessageCircle size={18} />
            Order Complete Cart on WhatsApp
          </a>
          <p className="text-[11px] text-slate-400 mt-3 text-center">
            All orders are confirmed directly with our team over WhatsApp — no online payment required.
          </p>
        </div>
      </div>
    </div>
  );
}
