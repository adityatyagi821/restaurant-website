import { Phone } from "lucide-react";
import { CONTACT } from "@/data/siteData";

export function CallButton() {
  return (
    <a
      href={CONTACT.phoneHref}
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-brand-green px-4 py-3 text-white shadow-lg shadow-black/20 transition-transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-brand-green"
      aria-label="Call Om Mannat Dhaba"
    >
      <Phone size={22} />
      <span className="hidden text-sm font-semibold sm:inline">Call Now</span>
    </a>
  );
}
