import type { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline" | "danger";
  icon?: ReactNode;
}

const VARIANT_CLASSES: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-primary-container text-on-primary-container hover:brightness-110",
  secondary:
    "bg-card border border-card-border text-on-surface hover:bg-surface-container-high",
  outline:
    "border-2 border-primary text-primary hover:bg-primary/10",
  danger:
    "bg-error-container text-on-error-container hover:brightness-110",
};

export function Button({
  children,
  variant = "primary",
  icon,
  className = "",
  ...rest
}: ButtonProps) {
  return (
    <button
      className={`w-full h-touch rounded-xl font-semibold text-base flex items-center justify-center gap-2 transition-all duration-200 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none ${VARIANT_CLASSES[variant]} ${className}`}
      {...rest}
    >
      {icon}
      {children}
    </button>
  );
}