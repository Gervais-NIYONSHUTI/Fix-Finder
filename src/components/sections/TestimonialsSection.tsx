import testimonialsData from "../../data/testimonials.json";
import type { Testimonial } from "../../types";
import { SectionHeading } from "../ui/Card";
import { RatingStars } from "../ui/RatingStars";
import { Reveal } from "../ui/Reveal";
import { Quote } from "lucide-react";

const testimonials = testimonialsData as Testimonial[];

export function TestimonialsSection() {
  return (
    <section className="bg-white border-y border-border">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="What Kigali is saying"
            title="Real households, real jobs, real relief"
            className="mx-auto"
          />
        </Reveal>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {testimonials.map((t, i) => (
            <Reveal key={t.id} delay={i * 80}>
              <div className="bg-bg rounded-2xl border border-border p-6 h-full flex flex-col">
                <Quote size={24} className="text-primary/30 mb-3" fill="currentColor" />
                <p className="text-[15px] text-ink-soft leading-relaxed flex-1">"{t.quote}"</p>
                <div className="flex items-center gap-3 mt-5 pt-5 border-t border-border">
                  <img
                    src={t.photo}
                    alt={t.name}
                    className="w-10 h-10 rounded-full object-cover"
                    loading="lazy"
                  />
                  <div>
                    <p className="font-display font-semibold text-sm text-ink">{t.name}</p>
                    <p className="text-xs text-ink-faint">{t.role}</p>
                  </div>
                </div>
                <div className="mt-3">
                  <RatingStars rating={t.rating} showNumber={false} size={13} />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
