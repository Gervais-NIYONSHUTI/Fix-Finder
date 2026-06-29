import { Check } from "lucide-react";

interface TrustRingProps {
  src: string;
  alt: string;
  verified: boolean;
  size?: "sm" | "md" | "lg" | "xl";
  rating?: number;
}

const sizeMap = {
  sm: { box: 56, ring: 2.5, badge: 16, iconSize: 9 },
  md: { box: 80, ring: 3, badge: 22, iconSize: 12 },
  lg: { box: 112, ring: 3.5, badge: 28, iconSize: 15 },
  xl: { box: 160, ring: 4, badge: 36, iconSize: 19 },
};

/**
 * The signature visual motif of FixFinder: a circular "trust ring" that
 * wraps a professional's photo. For verified workers, the ring is drawn
 * as a complete emerald arc proportional to their rating (out of 5),
 * with a small check badge — a deliberate alternative to a generic
 * checkmark overlay, since the ring itself encodes the trust signal.
 */
export function TrustRing({ src, alt, verified, size = "md", rating = 5 }: TrustRingProps) {
  const { box, ring, badge, iconSize } = sizeMap[size];
  const radius = box / 2 - ring;
  const circumference = 2 * Math.PI * radius;
  const fraction = Math.min(rating / 5, 1);
  const offset = circumference * (1 - fraction);

  return (
    <div className="relative shrink-0" style={{ width: box, height: box }}>
      {verified && (
        <svg
          width={box}
          height={box}
          viewBox={`0 0 ${box} ${box}`}
          className="absolute inset-0 -rotate-90"
          aria-hidden="true"
        >
          <circle
            cx={box / 2}
            cy={box / 2}
            r={radius}
            fill="none"
            stroke="var(--color-border)"
            strokeWidth={ring}
          />
          <circle
            cx={box / 2}
            cy={box / 2}
            r={radius}
            fill="none"
            stroke="var(--color-secondary)"
            strokeWidth={ring}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{
              transition: "stroke-dashoffset 1s cubic-bezier(0.65,0,0.35,1)",
            }}
          />
        </svg>
      )}
      <img
        src={src}
        alt={alt}
        className="absolute rounded-full object-cover bg-slate-100"
        style={{
          inset: verified ? ring + 3 : 0,
          width: verified ? box - (ring + 3) * 2 : box,
          height: verified ? box - (ring + 3) * 2 : box,
        }}
        loading="lazy"
      />
      {verified && (
        <span
          className="absolute flex items-center justify-center rounded-full bg-secondary text-white ring-2 ring-white shadow-soft"
          style={{
            width: badge,
            height: badge,
            bottom: -2,
            right: -2,
          }}
          title="Verified professional"
        >
          <Check size={iconSize} strokeWidth={3} />
        </span>
      )}
    </div>
  );
}
