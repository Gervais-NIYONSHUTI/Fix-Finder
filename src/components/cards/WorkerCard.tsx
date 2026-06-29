import { Link } from "react-router-dom";
import { MapPin, Clock } from "lucide-react";
import type { Worker } from "../../types";
import { TrustRing } from "../ui/TrustRing";
import { RatingStars } from "../ui/RatingStars";
import { Badge } from "../ui/Badge";

export function WorkerCard({ worker }: { worker: Worker }) {
  return (
    <Link
      to={`/professional/${worker.id}`}
      className="group block bg-white rounded-2xl border border-border shadow-card overflow-hidden
        transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-lifted hover:border-slate-300"
    >
      <div className="relative h-36 overflow-hidden">
        <img
          src={worker.coverPhoto}
          alt=""
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-night/40 via-transparent to-transparent" />
        <div className="absolute top-3 right-3">
          <Badge variant="outline" size="sm">{worker.availability}</Badge>
        </div>
      </div>

      <div className="px-5 pb-5 -mt-10 relative">
        <TrustRing
          src={worker.photo}
          alt={worker.name}
          verified={worker.verified}
          rating={worker.rating}
          size="lg"
        />

        <div className="mt-3">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display font-bold text-lg text-ink leading-snug">{worker.name}</h3>
          </div>
          <p className="text-sm font-medium text-primary mt-0.5">{worker.profession}</p>

          <div className="flex items-center gap-3 mt-2.5 flex-wrap">
            <RatingStars rating={worker.rating} reviewCount={worker.reviewCount} size={13} />
          </div>

          <div className="flex items-center gap-1.5 text-sm text-ink-faint mt-2">
            <MapPin size={14} />
            <span>{worker.sector}, {worker.location}</span>
          </div>

          <div className="flex items-center gap-1.5 text-sm text-ink-faint mt-1">
            <Clock size={14} />
            <span>{worker.yearsExperience} years experience</span>
          </div>

          <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
            <div>
              <span className="text-xs text-ink-faint block">Starting at</span>
              <span className="font-display font-bold text-ink">
                {worker.startingPrice.toLocaleString()} RWF
              </span>
            </div>
            <span className="text-sm font-semibold text-primary group-hover:underline">
              View profile →
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
