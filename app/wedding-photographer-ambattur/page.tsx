import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import {
  FaqSection,
  FeatureList,
  InternalLinks,
  PageHero,
  SeoPageShell,
  WhatsAppCta,
  type FaqItem,
} from "@/components/SeoBlocks";

export const metadata: Metadata = {
  title: "Wedding Photographer in Ambattur | SV Studios, Avadi Chennai",
  description:
    "Wedding photographer for Ambattur weddings, based nearby in Avadi. Two-session packages from ₹27,500, Classic photo + video + album ₹46,500. Photos in 2 days, album in 15 days after selection.",
  keywords: [
    "wedding photographer in Ambattur",
    "wedding photography Ambattur Chennai",
    "marriage photographer near Ambattur",
    "wedding videographer Ambattur",
  ],
  alternates: { canonical: "/wedding-photographer-ambattur" },
  openGraph: {
    title: "Wedding Photographer in Ambattur | SV Studios",
    description:
      "Classic two-session photo, video and album ₹46,500. Photos in 2 days, album in 15 days. Based in Avadi, covering Ambattur.",
    url: "https://www.svstudios.co.in/wedding-photographer-ambattur",
    type: "website",
  },
};

const faqs: FaqItem[] = [
  {
    question: "Do you travel to Ambattur for weddings?",
    answer:
      "Yes. Our studio is in Paruthipattu, Avadi, and Ambattur is a short drive for our team. We reach the venue early, set up lighting before guests arrive, and stay through the main rituals and reception moments in your package.",
  },
  {
    question: "How much is wedding photography for an Ambattur wedding?",
    answer:
      "The same as our Avadi pricing, no separate travel charge inside this area. Single session from ₹13,500, two sessions from ₹27,500, and Classic with traditional photo, video and album for 2 sessions is ₹46,500.",
  },
  {
    question: "How fast do we get the album?",
    answer:
      "Photos within 2 days after the event for your selection, and the finished album within 15 days after you give us the selection.",
  },
];

export default function AmbatturPage() {
  return (
    <SeoPageShell>
      <PageHero
        eyebrow="Ambattur weddings"
        title={
          <>
            Wedding photographer in{" "}
            <em className="italic text-sv-orange">Ambattur</em>
          </>
        }
        intro="SV Studios is based in Avadi and covers weddings across Ambattur and the halls along the Chennai-Tiruvallur road. Traditional and candid photo and video, photos in your hands within 2 days, album within 15 days after selection. Couples rate us 4.8 on Google."
      />

      <section className="bg-sv-beige py-16 sm:py-24">
        <div className="mx-auto grid max-w-[1320px] gap-12 px-5 sm:px-8 lg:grid-cols-2">
          <Reveal>
            <h2 className="font-display text-4xl text-sv-charcoal sm:text-5xl">
              Nearby team, <em className="italic text-sv-orange">no chasing</em>
            </h2>
            <p className="mt-5 leading-relaxed text-sv-text">
              Many Ambattur families book a studio from the other side of Chennai and then spend
              weeks following up for photos. We are close by in Avadi. You can meet us, see album
              samples in person, and after the wedding your selection and album move on a fixed
              timeline: photos in 2 days, album in 15 days after selection.
            </p>
            <p className="mt-4 leading-relaxed text-sv-text">
              For most two-event weddings here, couples take Classic at ₹46,500. That covers
              traditional photography and videography for both sessions, edited photos and video,
              and a standard album.
            </p>
            <div className="mt-8">
              <WhatsAppCta />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-[24px] border border-sv-border bg-white p-8">
              <h3 className="font-display text-3xl text-sv-charcoal">Prices, upfront</h3>
              <div className="mt-6">
                <FeatureList
                  features={[
                    "Single session from ₹13,500",
                    "Two sessions Essential ₹27,500",
                    "Classic photo + video + album, 2 sessions, ₹46,500",
                    "Premium with candid and drone ₹1,05,000",
                    "Photos in 2 days, album in 15 days after selection",
                  ]}
                />
              </div>
              <p className="mt-6 text-sm leading-relaxed text-sv-muted">
                Full details are on the{" "}
                <Link href="/packages" className="font-semibold text-sv-orange hover:underline">
                  packages page
                </Link>
                .
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <FaqSection items={faqs} />
      <InternalLinks />
    </SeoPageShell>
  );
}
