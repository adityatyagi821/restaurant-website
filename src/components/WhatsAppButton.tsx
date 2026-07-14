import { MessageCircle } from "lucide-react";
import { CONTACT } from "@/data/siteData";

export function WhatsAppButton() {
  const message = encodeURIComponent("Hi Om Mannat Dhaba, I would like to know more about your menu and table booking.");
  const link = `https://wa.me/${CONTACT.whatsapp}?text=${message}`;

  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 left-5 z-50 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-white shadow-lg shadow-black/20 transition-transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#25D366]"
      aria-label="Chat with us on WhatsApp"
    >
      <MessageCircle size={22} fill="currentColor" />
      <span className="hidden text-sm font-semibold sm:inline">WhatsApp Us</span>
    </a>
  );
}
