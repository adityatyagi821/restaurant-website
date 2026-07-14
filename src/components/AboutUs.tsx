import { FadeIn } from "@/components/animations/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Award, Heart, History } from "lucide-react";

export function AboutUs() {
  return (
    <section id="about" className="relative overflow-hidden bg-brand-green py-20 text-white sm:py-28">
      {/* Decorative shapes */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/5" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-brand-orange/10" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Story"
          title="About Om Mannat Dhaba"
          subtitle="More than a meal — a warm tradition of taste, trust and true Indian hospitality on the highway."
          light
        />

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <FadeIn direction="right">
            <div className="relative">
              <div className="overflow-hidden rounded-3xl shadow-2xl">
                <img
                  src="/images/hero.jpg"
                  alt="Om Mannat Dhaba family dining"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 hidden rounded-2xl bg-brand-orange p-6 shadow-xl lg:block">
                <p className="font-serif text-3xl font-bold">10+</p>
                <p className="text-sm font-medium text-white/90">Years of Serving</p>
              </div>
            </div>
          </FadeIn>

          <FadeIn direction="left">
            <div className="space-y-6">
              <p className="text-lg leading-relaxed text-white/90">
                Nestled on the bustling Delhi-Haridwar highway (NH 58) at Barla, Muzaffarnagar, Om Mannat Dhaba began
                with a simple dream — to serve honest, homestyle North Indian food to every traveller who walks through
                our doors.
              </p>
              <p className="leading-relaxed text-white/80">
                From humble beginnings as a roadside eatery, we have grown into a trusted family restaurant known for
                creamy Dal Makhani, rich Butter Chicken, soft Tandoori Rotis and refreshing Lassi. Every dish is cooked
                in traditional style with hand-ground spices, farm-fresh produce and no artificial colours.
              </p>

              <div className="grid gap-4 pt-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-white/10 p-4 text-center backdrop-blur-sm">
                  <History className="mx-auto mb-2 text-brand-gold" size={28} />
                  <p className="text-sm font-medium">Since Years</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/10 p-4 text-center backdrop-blur-sm">
                  <Heart className="mx-auto mb-2 text-brand-gold" size={28} />
                  <p className="text-sm font-medium">Made with Love</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/10 p-4 text-center backdrop-blur-sm">
                  <Award className="mx-auto mb-2 text-brand-gold" size={28} />
                  <p className="text-sm font-medium">Trusted Quality</p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
