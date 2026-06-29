import type { ReactNode, HTMLAttributes } from "react";

export function Card({
  children,
  className = "",
  hover = false,
  ...props
}: { children: ReactNode; hover?: boolean } & HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`bg-white rounded-2xl border border-border shadow-card
        ${hover ? "transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lifted hover:border-slate-300" : ""}
        ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={`${align === "center" ? "text-center mx-auto" : ""} max-w-2xl ${className}`}>
      {eyebrow && (
        <span className="inline-block text-sm font-semibold text-primary tracking-wide mb-3">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink text-balance leading-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-lg text-ink-soft leading-relaxed text-balance">{description}</p>
      )}
    </div>
  );
}
