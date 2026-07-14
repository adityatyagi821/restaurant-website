import { FadeIn } from "@/components/animations/FadeIn";
import type { Feature } from "@/data/siteData";

interface FeatureCardProps {
  feature: Feature;
  index: number;
}

export function FeatureCard({ feature, index }: FeatureCardProps) {
  return (
    <FadeIn delay={index * 0.08}>
      <div className="group relative overflow-hidden rounded-2xl border border-brand-green/10 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-orange/30 hover:shadow-xl sm:p-8">
        <div className="mb-5 inline-flex rounded-xl bg-brand-green/10 p-3 text-brand-green transition-colors duration-300 group-hover:bg-brand-orange group-hover:text-white">
          {feature.icon}
        </div>
        <h3 className="mb-2 font-serif text-xl font-semibold text-brand-green">{feature.title}</h3>
        <p className="text-sm leading-relaxed text-slate-600 sm:text-base">{feature.description}</p>
      </div>
    </FadeIn>
  );
}
