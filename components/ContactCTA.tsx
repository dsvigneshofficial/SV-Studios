import Image from "next/image";
import { MapPin, Phone } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { site } from "@/lib/site";
import { buildWhatsAppUrl, defaultMessages } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/icons";

export default function ContactCTA() {
  return (
    <section id="contact" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[28px] shadow-[0_50px_100px_-50px_rgba(37,37,37,0.6)]">
            <Image
              src="/images/contact/wedding-couple-02.png"
              alt="Cinematic wedding couple silhouette in warm light"
              width={1672}
              height={941}
              sizes="100vw"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              className="absolute inset-0 bg-sv-charcoal/80"
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 bg-gradient-to-b from-sv-charcoal/40 via-transparent to-sv-charcoal/90"
              aria-hidden="true"
            />

            <div className="relative px-6 py-16 text-center sm:px-14 sm:py-24">
              <Eyebrow className="justify-center text-sv-orange">
                Contact
              </Eyebrow>
              <h2 className="mx-auto max-w-2xl font-display text-4xl font-medium leading-[1.05] text-white sm:text-6xl">
                Ready to{" "}
                <em className="italic text-sv-orange">Book Your Date?</em>
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-base font-medium leading-relaxed text-white sm:text-lg">
                We&apos;d love to be a part of your special day. Get in touch with us
                today.
              </p>

              <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                <Button bookingTrigger bookingLabel="contact" size="lg" showArrow>
                  Book Now
                </Button>
                <Button
                  href={buildWhatsAppUrl(defaultMessages.contact)}
                  variant="cream"
                  size="lg"
                  className="min-w-[220px] sm:min-w-[260px]"
                  ariaLabel="Chat with SV Studios on WhatsApp"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <WhatsAppIcon className="h-[18px] w-[18px] shrink-0 self-center text-sv-charcoal" />
                    <span className="font-semibold">WhatsApp Us</span>
                  </span>
                </Button>
              </div>

              <div className="mx-auto mt-11 grid max-w-2xl gap-4 text-white sm:grid-cols-2">
                <a
                  href={site.phoneHref}
                  className="flex items-center justify-center gap-3 rounded-[16px] border border-white/25 bg-sv-charcoal/40 px-5 py-4 text-base backdrop-blur-sm transition-colors hover:border-sv-orange"
                >
                  <Phone className="h-4 w-4 text-sv-orange" aria-hidden="true" />
                  <span className="font-semibold">{site.phoneDisplay}</span>
                </a>
                <div className="flex items-center justify-center gap-3 rounded-[16px] border border-white/25 bg-sv-charcoal/40 px-5 py-4 text-base backdrop-blur-sm">
                  <MapPin className="h-4 w-4 shrink-0 text-sv-orange" aria-hidden="true" />
                  <span className="font-medium">{site.locationFull}</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}