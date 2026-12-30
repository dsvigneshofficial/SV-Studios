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
  title: "Wedding Photographer in Poonamallee | SV Studios, Avadi Chennai",
  description:
    "Wedding photographer for Poonamallee weddings, based in Avadi. Two-session packages from ₹27,500, Classic photo + video + album ₹46,500. Photos in 2 days, album in 15 days after selection.",
  keywords: [
    "wedding photographer in Poonamallee",
    "wedding photography Poonamallee Chennai",
    "marriage photographer near Poonamallee",
    "wedding videographer Poonamallee",
  ],
  alternates: { canonical: "/wedding-photographer-poonamallee" },
  openGraph: {
    title: "Wedding Photographer in Poonamallee | SV Studios",
    description:
      "Classic two-session photo, video and album ₹46,500. Photos in 2 days, album in 15 days. Based in Avadi, covering Poonamallee.",
    url: "https://www.svstudios.co.in/wedding-photographer-poonamallee",
    type: "website",
  },
};

const faqs: FaqItem[] = [
  {
    question: "Do you cover weddings in Poonamallee and nearby areas?",
    answer:
      "Yes. From our Avadi studio we regularly cover Poonamallee, Mangadu, Kumananchavadi and the halls along the Chennai-Bengaluru highway side. Tell us your venue and date on WhatsApp and we will confirm availability.",
  },
  {
    question: "How much does wedding photography cost in Poonamallee?",
    answer:
      "Single session from ₹13,500, two sessions from ₹27,500, and Classic with traditional photo, video and album for 2 sessions is ₹46,500. That is our Avadi pricing, with no separate travel charge for Poonamallee.",
  },
  {
    question: "How soon do we get the photos and album?",
    answer:
      "Photos within 2 days after the event for your selection, and the finished album within 15 days after you give us the selection.",
  },
];

export default function PoonamalleePage() {
  return (
    <SeoPageShell>
      <PageHero
        eyebrow="Poonamallee weddings"
        title={
          <>
            Wedding photographer in{" "}
            <em className="italic text-sv-orange">Poonamallee</em>
          </>
        }
        intro="SV Studios is based in Avadi and covers weddings across Poonamallee, Mangadu and the highway-side halls. Traditional and candid photo and video, photos in your hands within 2 days, album within 15 days after selection. Couples rate us 4.8 on Google."
      />

      <section className="bg-sv-beige py-16 sm:py-24">
        <div className="mx-auto grid max-w-[1320px] gap-12 px-5 sm:px-8 lg:grid-cols-2">
          <Reveal>
            <h2 className="font-display text-4xl text-sv-charcoal sm:text-5xl">
              Big hall, <em className="italic text-sv-orange">covered properly</em>
            </h2>
            <p className="mt-5 leading-relaxed text-sv-text">
              Poonamallee weddings often mean large halls and large guest lists. That needs a
              team that plans positions before the muhurtham, not one photographer running
              between the stage and the dining hall. We set up early, cover the rituals,
              family portraits and reception moments, and keep the day moving.
            </p>
            <p className="mt-4 leading-relaxed text-sv-text">
              For a two-event wedding, Classic at ₹46,500 covers traditional photography and
              videography for both sessions with edited photos, video and a standard album.
              Photos reach you in 2 days for selection, and the album follows within 15 days
              of your selection.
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
