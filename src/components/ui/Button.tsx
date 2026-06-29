import { type ButtonHTMLAttributes, type ReactNode, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "accent";
  size?: "sm" | "md" | "lg";
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  fullWidth?: boolean;
}

const variantClasses: Record<string, string> = {
  primary:
    "bg-primary text-white hover:bg-primary-dark shadow-glow-primary/0 hover:shadow-glow-primary active:scale-[0.98]",
  secondary:
    "bg-secondary text-white hover:bg-secondary-dark hover:shadow-glow-secondary active:scale-[0.98]",
  outline:
    "bg-white text-ink border border-border hover:border-ink-faint hover:bg-slate-50 active:scale-[0.98]",
  ghost: "bg-transparent text-ink hover:bg-slate-100 active:scale-[0.98]",
  accent:
    "bg-accent text-white hover:bg-accent-dark active:scale-[0.98]",
};

const sizeClasses: Record<string, string> = {
  sm: "text-sm px-4 py-2 gap-1.5",
  md: "text-[15px] px-5 py-2.5 gap-2",
  lg: "text-base px-7 py-3.5 gap-2.5",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      icon,
      iconPosition = "left",
      fullWidth,
      className = "",
      children,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        className={`relative inline-flex items-center justify-center font-display font-semibold rounded-xl
          transition-all duration-200 ease-out cursor-pointer select-none
          disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-none disabled:active:scale-100
          ${variantClasses[variant]} ${sizeClasses[size]} ${fullWidth ? "w-full" : ""} ${className}`}
        {...props}
      >
        {icon && iconPosition === "left" && <span className="shrink-0">{icon}</span>}
        {children}
        {icon && iconPosition === "right" && <span className="shrink-0">{icon}</span>}
      </button>
    );
  }
);
Button.displayName = "Button";
