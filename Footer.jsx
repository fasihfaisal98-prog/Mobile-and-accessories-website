import { Link } from "react-router-dom";
import { MessageCircle, Mail, MapPin } from "lucide-react";
import { WHATSAPP_NUMBER, buildWhatsAppUrl, genericInquiryMessage } from "../utils/whatsapp";

// Lucide dropped brand icons — small inline glyphs kept consistent with the icon set.
const TikTokIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15" {...props}>
    <path d="M16.6 5.82c-.9-.87-1.4-2.06-1.4-3.32h-3.05v13.02c0 1.5-1.2 2.72-2.7 2.72-1.5 0-2.7-1.22-2.7-2.72 0-1.5 1.2-2.72 2.7-2.72.28 0 .55.04.8.12V9.85a5.86 5.86 0 0 0-.8-.06A5.75 5.75 0 0 0 3.7 15.5a5.75 5.75 0 0 0 5.75 5.74 5.75 5.75 0 0 0 5.75-5.74V9.1a8.5 8.5 0 0 0 4.8 1.48V7.55a5.4 5.4 0 0 1-3.4-1.73Z" />
  </svg>
);

const Facebook = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15" {...props}>
    <path d="M13.5 21v-7.6h2.55l.38-2.96h-2.93V8.55c0-.86.24-1.44 1.47-1.44h1.57V4.46A21 21 0 0 0 14.2 4.3c-2.24 0-3.78 1.37-3.78 3.87v2.16H7.86v2.96h2.56V21h3.08Z" />
  </svg>
);

const Instagram = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="15" height="15" {...props}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const Youtube = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16" {...props}>
    <path d="M22 12s0-3.2-.4-4.7c-.24-.87-.93-1.55-1.8-1.79C18.3 5.1 12 5.1 12 5.1s-6.3 0-7.8.4c-.87.24-1.56.92-1.8 1.8C2 8.8 2 12 2 12s0 3.2.4 4.7c.24.87.93 1.53 1.8 1.77 1.5.42 7.8.42 7.8.42s6.3 0 7.8-.4c.87-.24 1.56-.92 1.8-1.8.4-1.5.4-4.69.4-4.69ZM10 15V9l5.2 3-5.2 3Z" />
  </svg>
);

export default function Footer() {
  return (
    <footer className="bg-ink text-white/70">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-14 grid grid-cols-2 md:grid-cols-4 gap-10">
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <span className="relative flex items-center justify-center w-8 h-8 rounded-full bg-white/10">
              <span className="w-2 h-2 rounded-full bg-glow" />
            </span>
            <span className="font-display font-bold text-white text-lg">
              Jugnu<span className="text-glow">Web</span>
            </span>
          </div>
          <p className="text-sm leading-relaxed">
            Your trusted destination for the latest mobile phones and premium accessories.
          </p>
          <div className="flex items-center gap-3 mt-5">
            <a href="#" aria-label="Facebook" className="w-9 h-9 rounded-full bg-white/5 hover:bg-glow hover:text-ink flex items-center justify-center transition-colors">
              <Facebook size={15} />
            </a>
            <a href="#" aria-label="Instagram" className="w-9 h-9 rounded-full bg-white/5 hover:bg-glow hover:text-ink flex items-center justify-center transition-colors">
              <Instagram size={15} />
            </a>
            <a href="#" aria-label="TikTok" className="w-9 h-9 rounded-full bg-white/5 hover:bg-glow hover:text-ink flex items-center justify-center transition-colors">
              <TikTokIcon />
            </a>
            <a href="#" aria-label="YouTube" className="w-9 h-9 rounded-full bg-white/5 hover:bg-glow hover:text-ink flex items-center justify-center transition-colors">
              <Youtube size={15} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold text-sm mb-4">Quick Links</h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link to="/" className="hover:text-glow transition-colors">Home</Link></li>
            <li><Link to="/category/smartphones" className="hover:text-glow transition-colors">Mobiles</Link></li>
            <li><Link to="/category/covers" className="hover:text-glow transition-colors">Accessories</Link></li>
            <li><Link to="/category/smartwatches" className="hover:text-glow transition-colors">Smart Watches</Link></li>
            <li><Link to="/contact" className="hover:text-glow transition-colors">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold text-sm mb-4">Shop</h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link to="/category/earbuds" className="hover:text-glow transition-colors">Wireless Earbuds</Link></li>
            <li><Link to="/category/powerbanks" className="hover:text-glow transition-colors">Power Banks</Link></li>
            <li><Link to="/category/chargers" className="hover:text-glow transition-colors">Chargers</Link></li>
            <li><Link to="/category/cables" className="hover:text-glow transition-colors">Cables</Link></li>
            <li><Link to="/cart" className="hover:text-glow transition-colors">Your Cart</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold text-sm mb-4">Get in Touch</h4>
          <ul className="space-y-3 text-sm">
            <li>
              <a
                href={buildWhatsAppUrl(genericInquiryMessage())}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-glow transition-colors"
              >
                <MessageCircle size={15} /> +{WHATSAPP_NUMBER}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={15} /> support@jugnuweb.pk
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={15} /> Hyderabad
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-xs text-white/50">
        © 2026 Jugnu Web. All Rights Reserved.
      </div>
    </footer>
  );
}
