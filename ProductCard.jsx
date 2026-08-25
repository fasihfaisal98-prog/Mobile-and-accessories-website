import { Link } from "react-router-dom";
import { Star, ShoppingCart, MessageCircle } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function ProductCard({
  id,
  name,
  brand,
  image,
  price,
  originalPrice,
  rating,
  reviews,
  stock,
  whatsappNumber,
}) {
  const { addToCart } = useCart();

  const discount =
    originalPrice > price
      ? Math.round(((originalPrice - price) / originalPrice) * 100)
      : 0;

  const inStock = stock > 0;

  // Product object for cart
  const product = {
    id,
    name,
    brand,
    image,
    price,
    originalPrice,
    rating,
    reviews,
    stock,
  };

  // WhatsApp message
  const message = `Hello! I want to order this product:

Product: ${name}
Brand: ${brand}
Price: Rs. ${price}

Please provide more details.`;

  const whatsappUrl = `https://wa.me/${923353428993}?text=${encodeURIComponent(
    message
  )}`;

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-lg transition-shadow duration-300 hover:shadow-xl">

      {/* Discount */}
      {discount > 0 && (
        <span className="absolute left-3 top-3 z-10 rounded-full bg-yellow-400 px-3 py-1 text-xs font-bold text-gray-900">
          -{discount}%
        </span>
      )}

      {/* Out of Stock */}
      {!inStock && (
        <span className="absolute right-3 top-3 z-10 rounded-full bg-red-500 px-3 py-1 text-xs font-semibold text-white">
          Out of Stock
        </span>
      )}

      {/* Product Image */}
      <Link
        to={`/product/${id}`}
        className="block aspect-square overflow-hidden bg-gray-100"
      >
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </Link>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-4">

        {/* Brand */}
        <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
          {brand}
        </p>

        {/* Product Name */}
        <Link to={`/product/${id}`}>
          <h3 className="mt-1 min-h-[2.5rem] text-sm font-semibold text-gray-900 hover:text-blue-600">
            {name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="mt-2 flex items-center gap-1 text-sm">
          <Star
            size={15}
            className="fill-yellow-400 text-yellow-400"
          />

          <span>{rating}</span>

          <span className="text-gray-400">
            ({reviews})
          </span>
        </div>

        {/* Price */}
        <div className="mt-2 flex items-center gap-2">
          <span className="text-lg font-bold text-gray-900">
            Rs. {price.toLocaleString()}
          </span>

          {originalPrice > price && (
            <span className="text-xs text-gray-400 line-through">
              Rs. {originalPrice.toLocaleString()}
            </span>
          )}
        </div>

        {/* Stock */}
        <p
          className={`mt-1 text-xs font-medium ${
            inStock ? "text-green-600" : "text-red-500"
          }`}
        >
          {inStock
            ? `In Stock (${stock})`
            : "Currently Unavailable"}
        </p>

        {/* Buttons */}
        <div className="mt-4">

          <div className="flex gap-2">

            {/* View Details */}
            <Link
              to={`/product/${id}`}
              className="flex flex-1 items-center justify-center rounded-full border border-gray-300 py-2 text-xs font-semibold transition hover:bg-gray-100"
            >
              View Details
            </Link>

            {/* Add to Cart */}
            <button
              onClick={() => addToCart(product, 1)}
              disabled={!inStock}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ShoppingCart size={16} />
            </button>

          </div>

          {/* WhatsApp Button */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-full border border-green-400 py-2 text-xs font-semibold text-green-600 transition hover:bg-green-50"
          >
            <MessageCircle size={16} />

            Order on WhatsApp
          </a>

        </div>
      </div>
    </div>
  );
}