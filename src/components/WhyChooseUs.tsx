import { Car, Clock, Leaf, MapPin, ShieldCheck, Users } from "lucide-react";
import { FeatureCard } from "@/components/FeatureCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Feature } from "@/data/siteData";

const features: Feature[] = [
  {
    title: "Fresh Ingredients",
    description: "We source farm-fresh vegetables, premium dairy and authentic spices every single day.",
    icon: <Leaf size={24} strokeWidth={2} />,
  },
  {
    title: "Hygienic Kitchen",
    description: "Our kitchen follows strict cleanliness protocols so your family enjoys safe, healthy meals.",
    icon: <ShieldCheck size={24} strokeWidth={2} />,
  },
  {
    title: "Family Restaurant",
    description: "Spacious, comfortable seating designed for families, kids and large groups alike.",
    icon: <Users size={24} strokeWidth={2} />,
  },
  {
    title: "Highway Stop",
    description: "Conveniently located on NH 58 — the perfect refreshing break on your road journey.",
    icon: <MapPin size={24} strokeWidth={2} />,
  },
  {
    title: "Fast Service",
    description: "Hot, flavorful food served quickly so you can get back on the road without the wait.",
    icon: <Clock size={24} strokeWidth={2} />,
  },
  {
    title: "Spacious Parking",
    description: "Ample secure parking space for cars, buses and two-wheelers right beside the dhaba.",
    icon: <Car size={24} strokeWidth={2} />,
  },
];

export function WhyChooseUs() {
  return (
    <section id="why-us" className="relative bg-brand-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="The Mannat Experience"
          subtitle="A premium highway dhaba where authentic taste, hygiene and hospitality come together for your family."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
