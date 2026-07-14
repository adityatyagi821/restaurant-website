import { ReviewCard } from "@/components/ReviewCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { REVIEWS } from "@/data/siteData";

export function Reviews() {
  return (
    <section id="reviews" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title="What Our Guests Say"
          subtitle="Real reviews from travellers and families who made Om Mannat Dhaba their favourite highway stop."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {REVIEWS.map((review, index) => (
            <ReviewCard key={review.name} review={review} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
