import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, genericInquiryMessage } from "../utils/whatsapp";

export default function WhatsAppButton() {
  return (
    <a
      href={buildWhatsAppUrl(genericInquiryMessage())}
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-2 bg-spark-deep hover:bg-spark-deep text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 pl-3 pr-3 py-3 hover:pr-5"
      aria-label="Order on WhatsApp"
    >
      <MessageCircle size={24} className="shrink-0" />
      <span className="max-w-0 overflow-hidden group-hover:max-w-[140px] transition-all duration-300 whitespace-nowrap text-sm font-semibold">
        Order on WhatsApp
      </span>
    </a>
  );
}
