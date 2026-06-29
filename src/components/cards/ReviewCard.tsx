import type { Review } from "../../types";
import { RatingStars } from "../ui/RatingStars";

export function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="bg-white rounded-2xl border border-border p-5 shadow-soft">
      <div className="flex items-center gap-3">
        <img
          src={review.authorPhoto}
          alt={review.authorName}
          className="w-10 h-10 rounded-full object-cover"
          loading="lazy"
        />
        <div className="flex-1">
          <p className="font-display font-semibold text-ink text-sm">{review.authorName}</p>
          <p className="text-xs text-ink-faint">{review.date} · {review.jobType}</p>
        </div>
        <RatingStars rating={review.rating} showNumber={false} size={13} />
      </div>
      <p className="text-[15px] text-ink-soft leading-relaxed mt-3.5">{review.comment}</p>
    </div>
  );
}
