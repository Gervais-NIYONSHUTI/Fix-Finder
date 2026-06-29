import { Link } from "react-router-dom";
import {
  Zap, Droplet, Wrench, Sparkles, PaintBucket, Hammer,
  BrickWall, Flame, Trees, Wind, type LucideIcon,
} from "lucide-react";
import type { Category } from "../../types";

const iconMap: Record<string, LucideIcon> = {
  Zap, Droplet, Wrench, Sparkles, PaintBucket, Hammer, Bricks: BrickWall, Flame, Trees, Wind,
};

export function CategoryCard({ category }: { category: Category }) {
  const Icon = iconMap[category.icon] ?? Wrench;

  return (
    <Link
      to={`/search?category=${encodeURIComponent(category.name)}`}
      className="group flex flex-col gap-3 p-5 rounded-2xl bg-white border border-border
        shadow-soft hover:shadow-lifted hover:-translate-y-1 hover:border-primary/30
        transition-all duration-300 ease-out"
    >
      <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl
        bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white
        transition-colors duration-300">
        <Icon size={20} strokeWidth={2} />
      </span>
      <div>
        <h3 className="font-display font-semibold text-ink text-[15px]">{category.name}s</h3>
        <p className="text-sm text-ink-faint mt-0.5">{category.workerCount} pros nearby</p>
      </div>
    </Link>
  );
}
