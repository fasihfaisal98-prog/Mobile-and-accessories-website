import { MessageCircle, User, Sparkles } from "lucide-react";
import { WHATSAPP_NUMBER, buildWhatsAppUrl, genericInquiryMessage } from "../utils/whatsapp";

export default function TopBar() {
  return (
    <div className="hidden md:block bg-ink text-white/80 text-xs">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-9">
        <p className="flex items-center gap-1.5">
          <Sparkles size={12} className="text-glow" />
          Welcome to Jugnu Web — light up your tech, delivered across Pakistan.
        </p>
        <div className="flex items-center gap-5">
          <a
            href={buildWhatsAppUrl(genericInquiryMessage())}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-glow transition-colors"
          >
            <MessageCircle size={13} />
            Chat on WhatsApp: +{WHATSAPP_NUMBER}
          </a>
          <span className="text-white/20">|</span>
          <a href="#" className="hover:text-glow transition-colors">
            Customer Support
          </a>
          <span className="text-white/20">|</span>
          <button className="flex items-center gap-1.5 hover:text-glow transition-colors">
            <User size={13} />
            Login / Account
          </button>
        </div>
      </div>
    </div>
  );
}
