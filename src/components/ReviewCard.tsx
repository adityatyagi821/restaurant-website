import { Star } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import type { Review } from "@/data/siteData";

interface ReviewCardProps {
  review: Review;
  index: number;
}

export function ReviewCard({ review, index }: ReviewCardProps) {
  const initials = review.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <FadeIn delay={index * 0.1}>
      <div className="h-full rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-7">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-green font-semibold text-white">
            {initials}
          </div>
          <div>
            <h4 className="font-semibold text-slate-900">{review.name}</h4>
            <p className="text-xs text-slate-500">{review.date}</p>
          </div>
        </div>
        <div className="mb-3 flex gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              size={16}
              className={i < review.rating ? "fill-brand-gold text-brand-gold" : "fill-slate-200 text-slate-200"}
              aria-hidden="true"
            />
          ))}
        </div>
        <p className="text-sm leading-relaxed text-slate-600 sm:text-base">&ldquo;{review.text}&rdquo;</p>
      </div>
    </FadeIn>
  );
}
