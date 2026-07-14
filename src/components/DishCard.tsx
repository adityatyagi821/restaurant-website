import { FadeIn } from "@/components/animations/FadeIn";
import { CONTACT } from "@/data/siteData";
import type { Dish } from "@/data/siteData";

interface DishCardProps {
  dish: Dish;
  index: number;
}

export function DishCard({ dish, index }: DishCardProps) {
  const message = encodeURIComponent(
    `Hi Om Mannat Dhaba, I would like to order ${dish.name}.`
  );
  const whatsappLink = `https://wa.me/${CONTACT.whatsapp}?text=${message}`;

  return (
    <FadeIn delay={index * 0.08}>
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={dish.image}
            alt={dish.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute left-0 top-0 h-full w-full bg-gradient-to-t from-black/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <div className="absolute right-3 top-3 rounded-full bg-white/95 px-3 py-1 text-sm font-bold text-brand-green shadow backdrop-blur-sm">
            ₹{dish.price}
          </div>
        </div>
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="mb-2 flex items-start justify-between gap-3">
            <h3 className="font-serif text-xl font-semibold text-brand-green">{dish.name}</h3>
          </div>
          <p className="mb-5 flex-1 text-sm leading-relaxed text-slate-600 sm:text-base">{dish.description}</p>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center rounded-xl bg-brand-orange px-4 py-2.5 text-sm font-semibold text-white shadow-md transition-colors duration-200 hover:bg-brand-orange-dark focus:outline-none focus:ring-2 focus:ring-brand-orange focus:ring-offset-2"
            aria-label={`Order ${dish.name} on WhatsApp`}
          >
            Order Now
          </a>
        </div>
      </article>
    </FadeIn>
  );
}
