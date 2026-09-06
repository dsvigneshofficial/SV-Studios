interface EyebrowProps {
  children: React.ReactNode;
  className?: string;
}

export function Eyebrow({ children, className = "" }: EyebrowProps) {
  return (
    <p
      className={`mb-4 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.3em] text-sv-orange ${className}`}
    >
      <span className="h-px w-8 bg-sv-orange/60" aria-hidden="true" />
      {children}
    </p>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  heading: React.ReactNode;
  sub?: React.ReactNode;
  className?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  heading,
  sub,
  className = "",
  align = "left",
}: SectionHeadingProps) {
  return (
    <div
      className={`${align === "center" ? "mx-auto text-center" : ""} max-w-2xl ${className}`}
    >
      <Eyebrow className={align === "center" ? "justify-center" : ""}>{eyebrow}</Eyebrow>
      <h2 className="font-display text-4xl leading-[1.08] text-sv-charcoal sm:text-5xl">
        {heading}
      </h2>
      {sub ? (
        <p className="mt-5 text-base leading-relaxed text-sv-muted">{sub}</p>
      ) : null}
    </div>
  );
}