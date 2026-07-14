import { MapPin, Phone } from "lucide-react";
import { CONTACT } from "@/data/siteData";

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" width="18" height="18">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" width="18" height="18">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-green-dark text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 pb-24 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <a href="#home" className="inline-flex items-center gap-2 font-serif text-2xl font-bold">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-orange text-sm">
                OM
              </span>
              <span>
                Mannat <span className="font-light">Dhaba</span>
              </span>
            </a>
            <p className="text-sm leading-relaxed text-white/70">
              Authentic North Indian highway dining experience. Fresh, hygienic and full of traditional flavours for
              every traveller and family.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 font-serif text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <a href="#home" className="transition-colors hover:text-brand-orange">
                  Home
                </a>
              </li>
              <li>
                <a href="#menu" className="transition-colors hover:text-brand-orange">
                  Menu
                </a>
              </li>
              <li>
                <a href="#gallery" className="transition-colors hover:text-brand-orange">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#about" className="transition-colors hover:text-brand-orange">
                  About Us
                </a>
              </li>
              <li>
                <a href="#contact" className="transition-colors hover:text-brand-orange">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="mb-4 font-serif text-lg font-semibold">Legal</h3>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <a href="#" className="transition-colors hover:text-brand-orange">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-brand-orange">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-brand-orange">
                  Cancellation Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 font-serif text-lg font-semibold">Contact</h3>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-2">
                <MapPin size={18} className="mt-0.5 shrink-0 text-brand-orange" />
                <span>{CONTACT.address}</span>
              </li>
              <li>
                <a href={CONTACT.phoneHref} className="flex items-center gap-2 transition-colors hover:text-brand-orange">
                  <Phone size={18} className="text-brand-orange" />
                  <span>{CONTACT.phone}</span>
                </a>
              </li>
            </ul>
            <div className="mt-5 flex gap-3">
              <a
                href="https://facebook.com/HaridwarRoad"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-white/10 p-2.5 transition-colors hover:bg-brand-orange"
                aria-label="Facebook"
              >
                <FacebookIcon className="h-[18px] w-[18px]" />
              </a>
              <a
                href="#"
                className="rounded-full bg-white/10 p-2.5 transition-colors hover:bg-brand-orange"
                aria-label="Instagram"
              >
                <InstagramIcon className="h-[18px] w-[18px]" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-center text-sm text-white/60 sm:text-left">
            © {currentYear} Om Mannat Dhaba. All rights reserved.
          </p>
          <p className="text-center text-sm text-white/60 sm:text-right">
            Crafted with ❤️ for every highway traveller.
          </p>
        </div>
      </div>
    </footer>
  );
}
