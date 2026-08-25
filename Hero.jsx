import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, Truck, Zap } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink">
      {/* Drifting firefly glow orbs — signature motif */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="firefly-dot absolute w-24 h-24 top-10 left-[8%] opacity-70 animate-drift" />
        <div className="firefly-dot absolute w-16 h-16 top-1/3 left-[70%] opacity-60 animate-drift [animation-delay:2s]" />
        <div className="firefly-dot absolute w-10 h-10 bottom-10 left-[35%] opacity-50 animate-drift [animation-delay:4s]" />
        <div className="firefly-dot absolute w-8 h-8 top-16 right-[15%] opacity-40 animate-blink" />
        <div className="firefly-dot absolute w-6 h-6 bottom-24 right-[28%] opacity-50 animate-blink [animation-delay:1.2s]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 md:px-6 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-glow bg-white/5 border border-white/10 rounded-full px-3 py-1 mb-5">
            <Zap size={12} /> Flash deals live now
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight">
            Latest Technology
            <br />
            <span className="text-glow">Best Prices.</span>
          </h1>
          <p className="mt-5 text-white/70 text-base md:text-lg max-w-md">
            Shop smartphones and premium mobile accessories at Jugnu Web —
            genuine products, fast delivery, and instant ordering on WhatsApp.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 bg-glow hover:bg-glow-deep text-ink font-semibold px-6 py-3 rounded-full shadow-glow transition-colors"
            >
              Shop Now <ArrowRight size={18} />
            </Link>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 border border-white/20 text-white hover:border-glow hover:text-glow font-semibold px-6 py-3 rounded-full transition-colors"
            >
              Explore Products
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4 max-w-md">
            <div className="flex items-center gap-2 text-white/70 text-xs">
              <Truck size={16} className="text-glow" /> Fast Delivery
            </div>
            <div className="flex items-center gap-2 text-white/70 text-xs">
              <ShieldCheck size={16} className="text-glow" /> 100% Genuine
            </div>
            <div className="flex items-center gap-2 text-white/70 text-xs">
              <Zap size={16} className="text-glow" /> Instant Order
            </div>
          </div>
        </div>

        {/* Visual side */}
        <div className="relative hidden md:block">
        
          <div className="relative mx-auto w-72 h-[420px] rounded-[2.5rem] bg-gradient-to-br from-ink2 to-ink border border-white/10 shadow-2xl p-3">
            <div className="w-full h-full rounded-[2rem] bg-gradient-to-br from-glow/20 via-transparent to-spark/10 flex items-center justify-center">
              <div className="w-24 h-24 rounded-full bg-glow/20 blur-2xl absolute" />
              <span className="relative w-16 h-16 rounded-full bg-glow shadow-glow flex items-center justify-center">
                <Zap size={28} className="text-ink" />
                
              </span>
            
            </div>
          </div>
          
          <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-cardHover px-4 py-3 w-44">
            <p className="text-[11px] text-slate-450">Trending now</p>
            <p className="text-sm font-semibold text-ink">iPhone 17 Pro Max</p>
            <p className="text-xs text-glow-deep font-bold">Rs. 385,000</p>
          </div>
        </div>
      </div>
    </section>
  );
}
