import Image from "next/image";
import { BookOpen, Camera, Clapperboard, Plane, Video } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { services } from "@/data/services";

const icons: Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  photography: Camera,
  videography: Video,
  drone: Plane,
  albums: BookOpen,
  editing: Clapperboard,
};

export default function Services() {
  return (
    <section
      id="services"
      className="relative scroll-mt-24 overflow-hidden bg-sv-cream"
    >
      {/* Full-bleed background image */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <Image
          src="/images/service-page-bg.png"
          alt="Wedding photography, videography, candid and drone coverage services in Chennai"
          width={2079}
          height={756}
          sizes="100vw"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1320px] px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        {/* Top — heading block */}
        <Reveal className="max-w-2xl">
          <p className="mb-5 text-[12px] font-bold uppercase tracking-[0.32em] text-sv-charcoal">
            Our Services
          </p>
          <h2 className="font-display text-4xl font-medium leading-[1.05] text-sv-charcoal sm:text-5xl lg:text-[64px]">
            Complete Coverage
            <br />
            for{" "}
            <em className="font-display italic text-sv-orange">Your Special Day</em>
          </h2>
          <span
            className="mt-6 block h-[3px] w-16 rounded-full bg-sv-orange"
            aria-hidden="true"
          />
        </Reveal>

        {/* Bottom — services row aligned under the heading */}
        <div className="mt-14 lg:mt-20">
          <ul className="grid max-w-3xl grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
            {services.map((service, i) => {
              const Icon = icons[service.id];
              return (
                <Reveal key={service.id} delay={0.08 * i} y={16}>
                  <li
                    className={`flex flex-col items-center px-4 text-center lg:border-r lg:border-sv-charcoal/20 lg:px-2 lg:last:border-r-0 ${
                      (i + 1) % 3 === 0 ? "lg:border-r-0" : ""
                    }`}
                  >
                    <span className="mb-5 flex h-12 w-12 items-center justify-center text-sv-charcoal">
                      {Icon && <Icon className="h-9 w-9" strokeWidth={1.5} />}
                    </span>
                    <h3 className="font-display text-xl text-sv-charcoal">
                      {service.title}
                    </h3>
                    <p className="mt-1 text-sm text-sv-muted">
                      {service.detail}
                    </p>
                  </li>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}