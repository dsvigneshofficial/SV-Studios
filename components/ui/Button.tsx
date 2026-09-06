"use client";

import { ArrowRight, Phone } from "lucide-react";

type ButtonVariant = "primary" | "outline" | "dark" | "cream";
type ButtonSize = "md" | "lg";

interface ButtonProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  className?: string;
  /** Render as a booking-popup trigger (works from server components too). */
  bookingTrigger?: boolean;
  packageId?: string;
  bookingLabel?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  type?: "button" | "submit";
  ariaLabel?: string;
  showArrow?: boolean;
  phone?: boolean;
}

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-sv-orange text-sv-white hover:bg-sv-orange-dark shadow-[0_10px_30px_-12px_rgba(241,90,36,0.7)]",
  outline:
    "border border-sv-charcoal/20 text-sv-charcoal hover:border-sv-orange hover:text-sv-orange bg-transparent",
  dark: "bg-sv-charcoal text-sv-cream hover:bg-black",
  cream: "bg-sv-cream text-sv-charcoal hover:bg-sv-white",
};

const sizes: Record<ButtonSize, string> = {
  md: "h-11 px-6 text-sm",
  lg: "h-13 px-8 text-[15px]",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  className = "",
  bookingTrigger = false,
  packageId,
  bookingLabel,
  onClick,
  type = "button",
  ariaLabel,
  showArrow = false,
  phone = false,
}: ButtonProps) {
  const base = `group inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-wide transition-all duration-300 ${variants[variant]} ${sizes[size]} ${className}`;

  const content = (
    <>
      {phone && <Phone className="h-4 w-4" />}
      <span>{children}</span>
      {showArrow && (
        <ArrowRight
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </>
  );

  if (bookingTrigger) {
    return (
      <button
        type={type}
        data-booking-trigger="true"
        data-package-id={packageId ?? undefined}
        data-booking-label={bookingLabel ?? undefined}
        aria-label={ariaLabel}
        className={base}
        onClick={onClick}
      >
        {content}
      </button>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        aria-label={ariaLabel}
        className={base}
        onClick={onClick}
        {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      aria-label={ariaLabel}
      className={base}
      onClick={onClick}
      data-package-id={packageId ?? undefined}
    >
      {content}
    </button>
  );
}