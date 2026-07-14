import { DishCard } from "@/components/DishCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DISHES } from "@/data/siteData";

export function PopularDishes() {
  return (
    <section id="menu" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Menu"
          title="Popular Dishes"
          subtitle="Handpicked favourites crafted with traditional recipes, rich spices and lots of love."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DISHES.map((dish, index) => (
            <DishCard key={dish.id} dish={dish} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
