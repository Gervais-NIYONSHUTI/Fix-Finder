import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "verified" | "neutral" | "accent" | "outline";
  icon?: ReactNode;
  size?: "sm" | "md";
}

const variantClasses: Record<string, string> = {
  verified: "bg-secondary/10 text-secondary-dark",
  neutral: "bg-slate-100 text-ink-soft",
  accent: "bg-accent/10 text-accent-dark",
  outline: "bg-white text-ink-soft border border-border",
};

export function Badge({ children, variant = "neutral", icon, size = "sm" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full font-medium whitespace-nowrap
        ${size === "sm" ? "text-xs px-2.5 py-1" : "text-sm px-3 py-1.5"}
        ${variantClasses[variant]}`}
    >
      {icon}
      {children}
    </span>
  );
}
