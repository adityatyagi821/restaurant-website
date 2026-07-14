import { FadeIn } from "@/components/animations/FadeIn";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

export function SectionHeading({ eyebrow, title, subtitle, centered = true, light = false }: SectionHeadingProps) {
  return (
    <FadeIn className={centered ? "text-center" : ""}>
      {eyebrow && (
        <span className="mb-3 inline-block rounded-full bg-brand-orange/10 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-brand-orange">
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-serif text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl ${
          light ? "text-white" : "text-brand-green"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mx-auto mt-4 max-w-2xl text-base sm:text-lg ${light ? "text-white/80" : "text-slate-600"}`}>
          {subtitle}
        </p>
      )}
    </FadeIn>
  );
}
