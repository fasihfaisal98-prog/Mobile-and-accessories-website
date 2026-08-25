# Jugnu Web 🪲✨

A modern, fully responsive e-commerce frontend for mobile phones, smartwatches,
earbuds, and mobile accessories — built with React, Vite, Tailwind CSS, and
WhatsApp-based ordering (no payment gateway, no checkout forms).

## Getting Started

```bash
npm install
npm run dev
```

Then open the URL shown in your terminal (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Configure your WhatsApp number

Open `src/utils/whatsapp.js` and update:

```js
export const WHATSAPP_NUMBER = "923001234567";
```

Use your real WhatsApp Business number in the format `<country code><number>`
with no `+`, spaces, or leading zeros.

## Project Structure

```
src/
├── components/     Reusable UI: Navbar, Hero, ProductCard, WhatsAppButton, etc.
├── pages/          Route-level views: Home, Products, ProductDetails, Cart, etc.
├── context/        CartContext.jsx — global cart state + localStorage persistence
├── data/           products.js — dummy product catalog (swap with real API/backend later)
├── utils/          whatsapp.js — WhatsApp message builders
├── App.jsx         Routes + shared layout (TopBar, Navbar, Footer, WhatsApp button)
└── main.jsx        App entry point
```

## Notes

- **Ordering flow:** every "Add to Cart" and "Order on WhatsApp" action is wired
  up. Checkout is deliberately WhatsApp-only — there's no payment gateway or
  order form, per the project brief.
- **Product images** use placeholder photography (picsum.photos) seeded per
  product so they stay consistent across reloads. Replace `image` / `gallery`
  URLs in `src/data/products.js` with real product photos before going live.
- **Cart persistence** uses `localStorage`, so items survive a page refresh.
- **Design system:** the "firefly glow" theme (deep navy `#0B1220` + amber
  glow `#FFC93C` + soft green `#7CFF6B`) lives in `tailwind.config.js` —
  adjust the `glow` / `spark` / `ink` color tokens to reskin the whole site.
- To connect a real backend later, replace `src/data/products.js` with API
  calls (e.g. inside a `useEffect` + `fetch`), and keep the same product
  shape (`id`, `name`, `brand`, `category`, `price`, `image`, etc.) so no
  component code needs to change.

© 2026 Jugnu Web. All Rights Reserved.
