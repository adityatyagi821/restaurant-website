import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/utils/cn";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Why Us", href: "#why-us" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed left-0 right-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/90 py-3 shadow-lg backdrop-blur-md"
          : "bg-gradient-to-b from-black/60 to-transparent py-5"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          className={cn(
            "flex items-center gap-2 font-serif text-xl font-bold tracking-tight transition-colors sm:text-2xl",
            scrolled ? "text-brand-green" : "text-white"
          )}
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand-orange text-sm text-white sm:h-10 sm:w-10">
            OM
          </span>
          <span>
            Mannat <span className="font-light">Dhaba</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                scrolled
                  ? "text-slate-700 hover:bg-brand-green/10 hover:text-brand-green"
                  : "text-white/90 hover:bg-white/20 hover:text-white"
              )}
            >
              {link.label}
            </a>
          ))}
          <a
            href="tel:+917497096715"
            className="ml-3 rounded-full bg-brand-orange px-5 py-2 text-sm font-semibold text-white shadow-md transition-colors hover:bg-brand-orange-dark focus:outline-none focus:ring-2 focus:ring-brand-orange focus:ring-offset-2"
          >
            Call Now
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className={cn(
            "rounded-full p-2 lg:hidden",
            scrolled ? "text-brand-green hover:bg-slate-100" : "text-white hover:bg-white/20"
          )}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-slate-100 bg-white px-4 pb-5 pt-3 shadow-xl lg:hidden">
          <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-3 text-base font-medium text-slate-700 transition-colors hover:bg-brand-green/10 hover:text-brand-green"
              >
                {link.label}
              </a>
            ))}
            <a
              href="tel:+917497096715"
              className="mt-2 rounded-xl bg-brand-orange px-4 py-3 text-center text-base font-semibold text-white hover:bg-brand-orange-dark"
            >
              Call Now
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
