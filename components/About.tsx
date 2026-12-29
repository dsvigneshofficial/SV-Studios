import Image from "next/image";
import { Diamond, Heart, Users } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";

const trustPoints = [
  {
    icon: Diamond,
    title: "Creative",
    title2: "Storytelling",
  },
  {
    icon: Users,
    title: "Experienced",
    title2: "Team",
  },
  {
    icon: Heart,
    title: "A Personalised",
    title2: "Experience",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative scroll-mt-24 overflow-hidden"
    >
      {/* Full-bleed background image */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <Image
          src="/images/about.png"
          alt="SV Studios wedding photography team at work in Avadi, Chennai"
          width={2078}
          height={757}
          sizes="100vw"
          className="h-full w-full object-cover object-left sm:object-center"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1320px] px-5 py-20 sm:px-8 sm:py-24 lg:py-28">
        <div className="max-w-2xl">
          {/* Left content */}
          <div>
            <Reveal>
              <p className="mb-5 inline-flex items-center gap-4 text-[12px] font-bold uppercase tracking-[0.3em] text-sv-charcoal">
                About SV Studios
                <span className="h-px w-16 bg-sv-orange" aria-hidden="true" />
              </p>
            </Reveal>

            <Reveal>
              <h2 className="font-display text-4xl font-medium leading-[1.05] text-sv-charcoal sm:text-5xl lg:text-[56px]">
                Turning Moments
                <br />
                into{" "}
                <em className="font-display italic text-sv-orange">
                  Timeless Stories
                </em>
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="mt-6 max-w-md text-base leading-relaxed text-sv-text sm:text-[17px]">
                At SV Studios, we believe every celebration has a story. With a
                passionate team and creative vision, we capture the real
                moments, emotions and details that make your day truly special.
              </p>
            </Reveal>

            <Reveal delay={0.16} className="mt-9">
              <Button
                href="#contact"
                variant="outline"
                size="lg"
                className="border-sv-orange text-sv-orange hover:bg-sv-orange hover:text-white"
                showArrow
                ariaLabel="Read our story"
              >
                Our Story
              </Button>
            </Reveal>

            <Reveal delay={0.24} className="mt-12 flex max-w-md flex-wrap items-start gap-0">
              {trustPoints.map((point, i) => (
                <div
                  key={point.title}
                  className={`flex min-w-[110px] flex-1 flex-col items-center gap-3 px-3 text-center sm:min-w-0 ${
                    i > 0 ? "border-l border-sv-charcoal/25" : ""
                  }`}
                >
                  <point.icon
                    className="h-7 w-7 text-sv-charcoal"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <p className="text-[13px] font-semibold leading-tight text-sv-charcoal">
                    {point.title}
                    <br />
                    {point.title2}
                  </p>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}