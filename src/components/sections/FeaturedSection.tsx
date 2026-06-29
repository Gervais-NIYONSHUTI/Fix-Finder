import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import workersData from "../../data/workers.json";
import type { Worker } from "../../types";
import { WorkerCard } from "../cards/WorkerCard";
import { SectionHeading } from "../ui/Card";
import { Reveal } from "../ui/Reveal";

const workers = workersData as Worker[];
const featured = [...workers]
  .filter((w) => w.verified)
  .sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount)
  .slice(0, 6);

export function FeaturedSection() {
  return (
    <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
      <Reveal>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <SectionHeading
            eyebrow="Featured professionals"
            title="Kigali's highest-rated this month"
            description="A snapshot of professionals with the strongest track record right now, across every trade."
          />
          <Link
            to="/search"
            className="inline-flex items-center gap-1.5 text-primary font-semibold text-sm shrink-0 hover:gap-2.5 transition-all"
          >
            View all professionals <ArrowRight size={16} />
          </Link>
        </div>
      </Reveal>

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {featured.map((worker, i) => (
          <Reveal key={worker.id} delay={i * 60}>
            <WorkerCard worker={worker} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
