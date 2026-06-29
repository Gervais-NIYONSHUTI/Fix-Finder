import { useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import {
  MapPin, Clock, Phone, MessageCircle, CheckCircle2,
  Calendar, Languages, ArrowLeft, X,
} from "lucide-react";
import workersData from "../data/workers.json";
import type { Worker } from "../types";
import { TrustRing } from "../components/ui/TrustRing";
import { RatingStars } from "../components/ui/RatingStars";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { ReviewCard } from "../components/cards/ReviewCard";
import { Reveal } from "../components/ui/Reveal";
import { WorkerCard } from "../components/cards/WorkerCard";

const workers = workersData as Worker[];

export default function WorkerProfile() {
  const { id } = useParams();
  const worker = workers.find((w) => w.id === id);
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  if (!worker) return <Navigate to="/search" replace />;

  const similarWorkers = workers
    .filter((w) => w.profession === worker.profession && w.id !== worker.id)
    .slice(0, 3);

  const availabilityColor =
    worker.availability === "Available now"
      ? "text-secondary-dark bg-secondary/10"
      : worker.availability === "Available this week"
      ? "text-accent-dark bg-accent/10"
      : "text-ink-soft bg-slate-100";

  return (
    <div className="bg-bg min-h-screen">
      {/* Cover / hero */}
      <div className="relative h-56 sm:h-72 overflow-hidden">
        <img src={worker.coverPhoto} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-night/70 via-night/10 to-transparent" />
        <Link
          to="/search"
          className="absolute top-5 left-5 sm:left-8 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full
            bg-white/90 backdrop-blur text-ink text-sm font-medium shadow-soft hover:bg-white transition-colors"
        >
          <ArrowLeft size={15} /> Back to search
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-3 gap-8 -mt-16 relative">
          {/* Main column */}
          <div className="lg:col-span-2">
            <Reveal>
              <div className="bg-white rounded-2xl border border-border shadow-lifted p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row gap-5 sm:items-center">
                  <TrustRing
                    src={worker.photo}
                    alt={worker.name}
                    verified={worker.verified}
                    rating={worker.rating}
                    size="xl"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h1 className="font-display font-bold text-2xl sm:text-3xl text-ink">{worker.name}</h1>
                      {worker.verified && (
                        <Badge variant="verified" icon={<CheckCircle2 size={13} />}>
                          Verified
                        </Badge>
                      )}
                    </div>
                    <p className="text-primary font-semibold mt-1">{worker.profession}</p>

                    <div className="flex items-center gap-4 mt-3 flex-wrap text-sm text-ink-soft">
                      <RatingStars rating={worker.rating} reviewCount={worker.reviewCount} />
                      <span className="flex items-center gap-1.5">
                        <MapPin size={14} /> {worker.sector}, {worker.location}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock size={14} /> {worker.yearsExperience} yrs experience
                      </span>
                    </div>
                  </div>
                </div>

                <p className="mt-6 text-ink-soft leading-relaxed">{worker.longBio}</p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {worker.skills.map((skill) => (
                    <Badge key={skill} variant="neutral" size="md">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Portfolio */}
            <Reveal delay={80}>
              <section className="mt-8">
                <h2 className="font-display font-bold text-xl text-ink mb-4">Recent work</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {worker.portfolio.map((item, i) => (
                    <button
                      key={i}
                      onClick={() => setLightboxImg(item.url)}
                      className="group relative aspect-[4/3] rounded-xl overflow-hidden border border-border"
                    >
                      <img
                        src={item.url}
                        alt={item.caption}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-night/0 group-hover:bg-night/30 transition-colors flex items-end p-3">
                        <span className="text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                          {item.caption}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            </Reveal>

            {/* Reviews */}
            <Reveal delay={120}>
              <section className="mt-8">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-display font-bold text-xl text-ink">
                    Reviews <span className="text-ink-faint font-normal">({worker.reviewCount})</span>
                  </h2>
                  <RatingStars rating={worker.rating} />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  {worker.reviews.map((review) => (
                    <ReviewCard key={review.id} review={review} />
                  ))}
                </div>
              </section>
            </Reveal>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Reveal delay={60}>
              <div className="bg-white rounded-2xl border border-border shadow-lifted p-6 sticky top-24">
                <div>
                  <span className="text-sm text-ink-faint">Starting at</span>
                  <p className="font-display font-extrabold text-3xl text-ink mt-0.5">
                    {worker.startingPrice.toLocaleString()} RWF
                  </p>
                  <p className="text-xs text-ink-faint mt-1">Final price depends on job scope</p>
                </div>

                <div className={`mt-5 inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium ${availabilityColor}`}>
                  <Calendar size={15} />
                  {worker.availability}
                </div>

                <div className="mt-5 space-y-3 text-sm text-ink-soft">
                  <div className="flex items-center gap-2.5">
                    <Clock size={15} className="text-ink-faint shrink-0" />
                    {worker.responseTime}
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Languages size={15} className="text-ink-faint shrink-0" />
                    {worker.languages.join(", ")}
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 size={15} className="text-ink-faint shrink-0" />
                    {worker.completedJobs} jobs completed
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-3">
                  <Button variant="primary" fullWidth icon={<Phone size={16} />}>
                    Call now
                  </Button>
                  <Button variant="outline" fullWidth icon={<MessageCircle size={16} />}>
                    Message on WhatsApp
                  </Button>
                </div>
                <p className="text-xs text-ink-faint text-center mt-4">
                  Contact details are shared after you tap to connect
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Similar professionals */}
        {similarWorkers.length > 0 && (
          <Reveal delay={100} className="mt-16 pb-16">
            <h2 className="font-display font-bold text-xl text-ink mb-5">
              More {worker.profession.toLowerCase()}s nearby
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {similarWorkers.map((w) => (
                <WorkerCard key={w.id} worker={w} />
              ))}
            </div>
          </Reveal>
        )}
      </div>

      {/* Lightbox */}
      {lightboxImg && (
        <div
          className="fixed inset-0 z-[60] bg-night/90 backdrop-blur-sm flex items-center justify-center p-6 animate-fade-in"
          onClick={() => setLightboxImg(null)}
        >
          <button
            className="absolute top-5 right-5 text-white/80 hover:text-white p-2"
            onClick={() => setLightboxImg(null)}
            aria-label="Close"
          >
            <X size={26} />
          </button>
          <img
            src={lightboxImg}
            alt="Portfolio item"
            className="max-w-full max-h-full rounded-2xl shadow-lifted"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
