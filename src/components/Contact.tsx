import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CONTACT } from "@/data/siteData";

export function Contact() {
  return (
    <section id="contact" className="bg-brand-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get in Touch"
          title="Visit Us Today"
          subtitle="We are always open and ready to serve you the best North Indian flavours on the highway."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {/* Contact Info Cards */}
          <FadeIn className="space-y-4 lg:col-span-1">
            <a
              href={CONTACT.directions}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-4 rounded-2xl bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="rounded-xl bg-brand-green/10 p-3 text-brand-green group-hover:bg-brand-orange group-hover:text-white">
                <MapPin size={22} />
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold text-brand-green">Address</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{CONTACT.address}</p>
              </div>
            </a>

            <a
              href={CONTACT.phoneHref}
              className="group flex items-start gap-4 rounded-2xl bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="rounded-xl bg-brand-green/10 p-3 text-brand-green group-hover:bg-brand-orange group-hover:text-white">
                <Phone size={22} />
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold text-brand-green">Phone</h3>
                <p className="mt-1 text-sm text-slate-600">{CONTACT.phone}</p>
              </div>
            </a>

            <a
              href={`mailto:${CONTACT.email}`}
              className="group flex items-start gap-4 rounded-2xl bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="rounded-xl bg-brand-green/10 p-3 text-brand-green group-hover:bg-brand-orange group-hover:text-white">
                <Mail size={22} />
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold text-brand-green">Email</h3>
                <p className="mt-1 text-sm text-slate-600">{CONTACT.email}</p>
              </div>
            </a>

            <div className="flex items-start gap-4 rounded-2xl bg-white p-5 shadow-sm">
              <div className="rounded-xl bg-brand-green/10 p-3 text-brand-green">
                <Clock size={22} />
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold text-brand-green">Opening Hours</h3>
                <p className="mt-1 text-sm text-slate-600">{CONTACT.hours}</p>
              </div>
            </div>
          </FadeIn>

          {/* Map */}
          <FadeIn className="lg:col-span-2" direction="left">
            <div className="h-full overflow-hidden rounded-3xl border border-slate-200 bg-white p-2 shadow-lg">
              <iframe
                title="Om Mannat Dhaba Location"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(
                  "Om Mannat Dhaba, NH 58, Vill Barla, Muzaffarnagar, Uttar Pradesh, 251307"
                )}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                className="h-80 w-full rounded-2xl sm:h-96 lg:h-full"
                style={{ minHeight: "24rem" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
