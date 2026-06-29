import { BadgeCheck, MessageSquareText, Clock3 } from "lucide-react";
import { Reveal } from "../ui/Reveal";
import { AnimatedCounter } from "../ui/AnimatedCounter";
import { SectionHeading } from "../ui/Card";

const points = [
  {
    icon: BadgeCheck,
    title: "ID-checked, every time",
    description: "Every verified professional submits a national ID and proof of experience before the badge appears on their profile.",
  },
  {
    icon: MessageSquareText,
    title: "Reviews you can't fake",
    description: "Ratings come only from households who actually booked a job, so the trust ring on a profile reflects real work.",
  },
  {
    icon: Clock3,
    title: "Know before you call",
    description: "See response time, availability, and starting price upfront — no awkward back-and-forth before you even know the cost.",
  },
];

const stats = [
  { value: 500, suffix: "+", label: "Verified professionals" },
  { value: 12, suffix: "", label: "Trades covered" },
  { value: 4800, suffix: "+", label: "Reviews from real clients" },
  { value: 30, suffix: " sectors", label: "Across Kigali" },
];

export function WhyTrustSection() {
  return (
    <section className="bg-white border-y border-border">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <Reveal>
          <SectionHeading
            eyebrow="Why people trust FixFinder"
            title="The ring around every photo means something"
            description="We built one signal that's hard to fake: a verified professional's trust ring fills in proportion to their real rating, drawn fresh from real reviews — not a generic checkmark anyone could add."
          />
        </Reveal>

        <div className="mt-12 grid sm:grid-cols-3 gap-6">
          {points.map((p, i) => (
            <Reveal key={p.title} delay={i * 100}>
              <div className="flex flex-col gap-4">
                <span className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-primary/10 text-primary">
                  <p.icon size={22} strokeWidth={2} />
                </span>
                <h3 className="font-display font-semibold text-lg text-ink">{p.title}</h3>
                <p className="text-ink-soft leading-relaxed text-[15px]">{p.description}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <div className="mt-16 rounded-3xl bg-bg border border-border p-8 sm:p-10 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="font-display font-extrabold text-3xl sm:text-4xl text-primary flex items-center justify-center gap-0.5">
                  <AnimatedCounter target={s.value} suffix={s.suffix} />
                </div>
                <p className="text-sm text-ink-soft mt-1.5">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
