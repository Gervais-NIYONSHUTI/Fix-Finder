import { ShieldCheck, Star } from "lucide-react";
import { SearchBar } from "./SearchBar";
import { TrustRing } from "../ui/TrustRing";
import workersData from "../../data/workers.json";
import type { Worker } from "../../types";

const workers = workersData as Worker[];
const heroFaces = workers.filter((w) => w.verified).slice(0, 4);

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Ambient gradient mesh background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-bg" />
        <div
          className="absolute -top-32 -left-32 w-[36rem] h-[36rem] rounded-full opacity-30 blur-3xl"
          style={{ background: "radial-gradient(circle, var(--color-primary-light), transparent 70%)" }}
        />
        <div
          className="absolute top-20 -right-40 w-[40rem] h-[40rem] rounded-full opacity-25 blur-3xl animate-float"
          style={{ background: "radial-gradient(circle, var(--color-secondary), transparent 70%)" }}
        />
        <div
          className="absolute bottom-0 left-1/3 w-[30rem] h-[30rem] rounded-full opacity-20 blur-3xl"
          style={{ background: "radial-gradient(circle, var(--color-accent), transparent 70%)" }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 sm:pt-24 pb-20 sm:pb-28 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-border shadow-soft text-sm font-medium text-ink-soft mb-7 animate-fade-up">
          <ShieldCheck size={15} className="text-secondary" />
          Every professional is verified before you ever call
        </div>

        <h1
          className="font-display font-extrabold text-ink text-balance leading-[1.05] mx-auto
            text-[2.5rem] sm:text-6xl lg:text-[4.25rem] max-w-4xl animate-fade-up"
          style={{ animationDelay: "80ms" }}
        >
          Find trusted help,
          <br />
          without asking <span className="text-primary">around</span>.
        </h1>

        <p
          className="mt-6 text-lg sm:text-xl text-ink-soft max-w-xl mx-auto leading-relaxed text-balance animate-fade-up"
          style={{ animationDelay: "160ms" }}
        >
          Electricians, plumbers, mechanics, and more — verified, rated, and
          ready across Kigali. No more group chats asking for a number.
        </p>

        <div className="mt-10 animate-fade-up" style={{ animationDelay: "240ms" }}>
          <SearchBar variant="hero" />
        </div>

        <div
          className="mt-10 flex items-center justify-center gap-4 flex-wrap animate-fade-up"
          style={{ animationDelay: "320ms" }}
        >
          <div className="flex items-center -space-x-3">
            {heroFaces.map((w) => (
              <TrustRing key={w.id} src={w.photo} alt={w.name} verified={w.verified} rating={w.rating} size="sm" />
            ))}
          </div>
          <div className="text-left">
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={14} className="text-accent" fill="currentColor" />
              ))}
            </div>
            <p className="text-sm text-ink-soft">
              <span className="font-semibold text-ink">500+</span> verified professionals in Kigali
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
