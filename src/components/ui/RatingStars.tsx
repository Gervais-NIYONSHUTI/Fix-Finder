import { Star } from "lucide-react";

interface RatingStarsProps {
  rating: number;
  reviewCount?: number;
  size?: number;
  showNumber?: boolean;
  className?: string;
}

export function RatingStars({
  rating,
  reviewCount,
  size = 14,
  showNumber = true,
  className = "",
}: RatingStarsProps) {
  return (
    <div className={`inline-flex items-center gap-1.5 ${className}`}>
      <div className="inline-flex items-center" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, i) => {
          const fill = Math.min(Math.max(rating - i, 0), 1);
          return (
            <span key={i} className="relative inline-block" style={{ width: size, height: size }}>
              <Star size={size} className="absolute text-slate-200" fill="currentColor" />
              {fill > 0 && (
                <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
                  <Star size={size} className="text-accent" fill="currentColor" />
                </span>
              )}
            </span>
          );
        })}
      </div>
      {showNumber && (
        <span className="text-sm font-semibold text-ink tabular-nums">{rating.toFixed(1)}</span>
      )}
      {reviewCount !== undefined && (
        <span className="text-sm text-ink-faint">({reviewCount})</span>
      )}
      <span className="sr-only">{rating.toFixed(1)} out of 5 stars</span>
    </div>
  );
}
