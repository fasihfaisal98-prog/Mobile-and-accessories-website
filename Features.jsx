import { Truck, MessageCircle, ShieldCheck, Smartphone, DollarSign, Headphones } from "lucide-react";

const FEATURES = [
  { icon: Truck, title: "Fast Delivery", desc: "Nationwide shipping, delivered to your doorstep quickly." },
  { icon: MessageCircle, title: "Easy WhatsApp Ordering", desc: "Order in seconds — no forms, just a chat." },
  { icon: ShieldCheck, title: "Trusted Products", desc: "100% genuine devices and accessories, every time." },
  { icon: Smartphone, title: "Latest Technology", desc: "New arrivals from all major brands, always in stock." },
  { icon: DollarSign, title: "Best Prices", desc: "Competitive pricing with regular deals and discounts." },
  { icon: Headphones, title: "Premium Accessories", desc: "Curated earbuds, watches, and charging gear." },
];

export default function Features() {
  return (
    <section className="bg-mist">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-14">
        <div className="text-center mb-10">
          <p className="text-xs font-semibold text-glow-deep uppercase tracking-wide">The Jugnu difference</p>
          <h2 className="text-2xl md:text-3xl font-bold text-ink mt-1">Why Choose Jugnu Web?</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="bg-white rounded-2xl border border-slate-100 shadow-card hover:shadow-cardHover transition-shadow p-5 md:p-6"
            >
              <span className="flex items-center justify-center w-11 h-11 rounded-full bg-glow/15 mb-4">
                <Icon size={20} className="text-glow-deep" />
              </span>
              <h3 className="font-semibold text-ink text-sm md:text-base">{title}</h3>
              <p className="text-xs md:text-sm text-slate-450 mt-1">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
