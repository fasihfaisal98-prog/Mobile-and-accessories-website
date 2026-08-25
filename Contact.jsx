import { MessageCircle, Mail, MapPin, Clock } from "lucide-react";
import { WHATSAPP_NUMBER, buildWhatsAppUrl, genericInquiryMessage } from "../utils/whatsapp";

const CARDS = [
  {
    icon: MessageCircle,
    title: "WhatsApp",
    value: `+${WHATSAPP_NUMBER}`,
    action: { label: "Chat now", href: buildWhatsAppUrl(genericInquiryMessage()) },
  },
  { icon: Mail, title: "Email", value: "support@jugnuweb.pk" },
  { icon: MapPin, title: "Location", value: "Karachi, Pakistan" },
  { icon: Clock, title: "Support Hours", value: "Mon – Sat, 10:00 AM – 9:00 PM" },
];

export default function Contact() {
  return (
    <div className="max-w-5xl mx-auto px-4 md:px-6 py-14">
      <div className="text-center mb-10">
        <p className="text-xs font-semibold text-glow-deep uppercase tracking-wide">We're here to help</p>
        <h1 className="text-3xl md:text-4xl font-bold text-ink mt-1">Contact Us</h1>
        <p className="text-slate-450 mt-3 max-w-lg mx-auto">
          Have a question about a product or an existing order? Reach out on WhatsApp for the fastest
          response, or use the details below.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-5 mb-12">
        {CARDS.map(({ icon: Icon, title, value, action }) => (
          <div key={title} className="bg-white border border-slate-100 rounded-2xl p-6 shadow-card">
            <span className="flex items-center justify-center w-11 h-11 rounded-full bg-glow/15 mb-4">
              <Icon size={20} className="text-glow-deep" />
            </span>
            <h3 className="font-semibold text-ink text-sm">{title}</h3>
            <p className="text-sm text-slate-450 mt-1">{value}</p>
            {action && (
              <a
                href={action.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-3 text-xs font-semibold text-spark-deep hover:underline"
              >
                {action.label} →
              </a>
            )}
          </div>
        ))}
      </div>

      <div className="bg-ink rounded-3xl p-8 md:p-10 text-center relative overflow-hidden">
        <div className="firefly-dot absolute w-20 h-20 -top-6 left-10 opacity-40 animate-drift" />
        <div className="firefly-dot absolute w-14 h-14 bottom-0 right-16 opacity-30 animate-drift [animation-delay:3s]" />
        <h2 className="relative text-xl md:text-2xl font-bold text-white">Prefer to just chat?</h2>
        <p className="relative text-white/70 text-sm mt-2 max-w-md mx-auto">
          Message us on WhatsApp and our team will help you find the right product or track an order.
        </p>
        <a
          href={buildWhatsAppUrl(genericInquiryMessage())}
          target="_blank"
          rel="noopener noreferrer"
          className="relative inline-flex items-center gap-2 mt-6 bg-glow hover:bg-glow-deep text-ink font-semibold px-6 py-3 rounded-full transition-colors"
        >
          <MessageCircle size={18} /> Message Us on WhatsApp
        </a>
      </div>
    </div>
  );
}
