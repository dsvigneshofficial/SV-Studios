import Reveal from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionHeading";
import PackageCard from "@/components/PackageCard";
import { packages } from "@/data/packages";

export default function Packages() {
  return (
    <section id="packages" className="scroll-mt-24 bg-sv-beige py-20 sm:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <Reveal className="text-center">
          <Eyebrow className="justify-center">Wedding Packages</Eyebrow>
          <h2 className="font-display text-4xl leading-[1.08] text-sv-charcoal sm:text-5xl">
            Starting from <em className="italic text-sv-orange">₹27,500/-</em>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base font-medium leading-relaxed text-sv-text">
            Honest, all-inclusive coverage with no hidden surprises. Every
            package is a starting point — we tailor it to your celebration.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-8 pt-4 lg:grid-cols-3 lg:gap-6 xl:gap-8">
          {packages.map((pkg, i) => (
            <PackageCard key={pkg.id} pkg={pkg} index={i} />
          ))}
        </div>

        <Reveal delay={0.2} className="mt-12 text-center">
          <p className="text-base text-sv-text">
            See single session, Luxury and Royal prices on our{" "}
            <a
              href="/packages"
              className="font-semibold text-sv-orange underline-offset-4 hover:underline"
            >
              full packages page
            </a>
            . Not sure which one fits?{" "}
            <a
              href="#contact"
              className="font-semibold text-sv-orange underline-offset-4 hover:underline"
            >
              Talk to us on WhatsApp
            </a>{" "}
            and we&apos;ll help you choose.
          </p>
        </Reveal>
      </div>
    </section>
  );
}