import { BadgeCheck } from "lucide-react";
import type { StudioPackage } from "@/data/packages";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";

interface PackageCardProps {
  pkg: StudioPackage;
  index: number;
}

export default function PackageCard({ pkg, index }: PackageCardProps) {
  const { name, price, subtitle, popular, features } = pkg;

  return (
    <Reveal delay={0.08 * index} y={26} className="h-full">
      <article
        className={`relative flex h-full flex-col rounded-[24px] p-8 transition-all duration-300 hover:-translate-y-2 ${
          popular
            ? "border-2 border-sv-orange bg-white shadow-[0_40px_90px_-45px_rgba(241,90,36,0.55)]"
            : "border border-sv-border bg-white hover:shadow-[0_40px_70px_-50px_rgba(37,37,37,0.4)]"
        }`}
      >
        {popular && (
          <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-sv-orange px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-white shadow-lg">
            Most Popular
          </span>
        )}

        <header className="mb-6 text-center">
          <p
            className={`text-[11px] font-bold uppercase tracking-[0.3em] ${
              popular ? "text-sv-orange" : "text-sv-charcoal/70"
            }`}
          >
            {subtitle}
          </p>
          <h3 className="mt-2 font-display text-3xl font-medium text-sv-charcoal">{name}</h3>
          <p className="mt-4 font-sans text-[34px] font-extrabold leading-none tracking-tight text-sv-charcoal not-italic">
            {price}
          </p>
        </header>

        <span className="mx-auto mb-6 block h-px w-12 bg-sv-charcoal/20" aria-hidden="true" />

        <ul className="flex-1 space-y-3.5">
          {features.map((feature) => (
            <li key={feature} className="flex items-start gap-3 text-[15px] font-medium leading-relaxed text-sv-text">
              <BadgeCheck
                className={`mt-0.5 h-5 w-5 shrink-0 ${
                  popular ? "text-sv-orange" : "text-sv-charcoal"
                }`}
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <div className="mt-8">
          <Button
            bookingTrigger
            bookingLabel={`package_${pkg.id}`}
            packageId={pkg.id}
            variant={popular ? "primary" : "outline"}
            className="w-full"
          >
            Book This Package
          </Button>
        </div>
      </article>
    </Reveal>
  );
}