import { FadeIn } from "@/components/animations/FadeIn";
import type { Amenity } from "@/data/siteData";

interface AmenityCardProps {
  amenity: Amenity;
  index: number;
}

export function AmenityCard({ amenity, index }: AmenityCardProps) {
  return (
    <FadeIn delay={index * 0.06}>
      <div className="flex flex-col items-center rounded-2xl border border-white/20 bg-white/10 p-5 text-center shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white/20 hover:shadow-lg sm:p-6">
        <div className="mb-3 inline-flex rounded-full bg-brand-gold/20 p-3 text-brand-gold">
          {amenity.icon}
        </div>
        <h3 className="font-serif text-base font-semibold text-white sm:text-lg">{amenity.title}</h3>
      </div>
    </FadeIn>
  );
}
