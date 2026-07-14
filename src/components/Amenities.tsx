import { Armchair, Bath, Car, Route, ShoppingBag, Snowflake, Sun, Wifi } from "lucide-react";
import { AmenityCard } from "@/components/AmenityCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Amenity } from "@/data/siteData";

const amenities: Amenity[] = [
  { title: "Parking", icon: <Car size={24} /> },
  { title: "Family Seating", icon: <Armchair size={24} /> },
  { title: "AC Hall", icon: <Snowflake size={24} /> },
  { title: "Outdoor Seating", icon: <Sun size={24} /> },
  { title: "Washroom", icon: <Bath size={24} /> },
  { title: "Free WiFi", icon: <Wifi size={24} /> },
  { title: "Takeaway", icon: <ShoppingBag size={24} /> },
  { title: "Highway Location", icon: <Route size={24} /> },
];

export function Amenities() {
  return (
    <section id="amenities" className="relative overflow-hidden bg-brand-orange py-20 sm:py-28">
      {/* Decorative pattern */}
      <div className="pointer-events-none absolute inset-0 opacity-10" aria-hidden="true">
        <div className="absolute left-10 top-10 h-40 w-40 rounded-full border-2 border-white" />
        <div className="absolute bottom-10 right-10 h-60 w-60 rounded-full border-2 border-white" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Facilities"
          title="Amenities for Every Traveller"
          subtitle="Everything your family needs for a comfortable and refreshing highway break."
          light
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {amenities.map((amenity, index) => (
            <AmenityCard key={amenity.title} amenity={amenity} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
