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
  title: "Wedding Photographer in Pattabiram | SV Studios, Avadi Chennai",
  description:
    "Wedding photographer for Pattabiram and Thirumullaivoyal weddings, based in nearby Avadi. Classic two-session photo, video and album ₹46,500. Photos in 2 days, album in 15 days after selection.",
  keywords: [
    "wedding photographer in Pattabiram",
    "wedding photography Pattabiram",
    "marriage photographer near Pattabiram",
    "wedding photographer Thirumullaivoyal",
  ],
  alternates: { canonical: "/wedding-photographer-pattabiram" },
  openGraph: {
    title: "Wedding Photographer in Pattabiram | SV Studios",
    description:
      "Two-session packages from ₹27,500, Classic ₹46,500 with album. Photos in 2 days, album in 15 days. Avadi studio covering Pattabiram.",
    url: "https://www.svstudios.co.in/wedding-photographer-pattabiram",
    type: "website",
  },
};

const faqs: FaqItem[] = [
  {
    question: "Is Pattabiram inside your regular coverage area?",
    answer:
      "Yes. We are in Paruthipattu, Avadi, and Pattabiram and Thirumullaivoyal are part of our regular wedding coverage. There is no extra travel charge for venues in this belt.",
  },
  {
    question: "What does a two-session wedding package cost?",
    answer:
      "Essential two sessions is ₹27,500 for traditional photography and album. Classic at ₹46,500 adds traditional videography and edited video, and is the package most couples here choose. Premium with candid photo, candid video and drone is ₹1,05,000.",
  },
  {
    question: "When do we receive photos and the album?",
    answer:
      "Photos within 2 days after the event so you can select. The album is delivered within 15 days after we receive your selection.",
  },
];

export default function PattabiramPage() {
  return (
    <SeoPageShell>
      <PageHero
        eyebrow="Pattabiram weddings"
        title={
          <>
            Wedding photographer in{" "}
            <em className="italic text-sv-orange">Pattabiram</em>
          </>
        }
        intro="Our studio sits in Paruthipattu, Avadi, minutes from Pattabiram and Thirumullaivoyal. We shoot traditional and candid wedding photo and video, share your photos within 2 days, and hand over the album within 15 days after selection."
      />

      <section className="bg-sv-beige py-16 sm:py-24">
        <div className="mx-auto grid max-w-[1320px] gap-12 px-5 sm:px-8 lg:grid-cols-2">
          <Reveal>
            <h2 className="font-display text-4xl text-sv-charcoal sm:text-5xl">
              Local studio, <em className="italic text-sv-orange">fixed timelines</em>
            </h2>
            <p className="mt-5 leading-relaxed text-sv-text">
              Pattabiram weddings often run on tight muhurtham timings with families arriving from
              Avadi, Thirumullaivoyal and beyond. Our team plans around that: early arrival,
              family group photos organised before the crowd builds, and both sessions covered by
              the same crew so nothing is repeated or missed between events.
            </p>
            <p className="mt-4 leading-relaxed text-sv-text">
              After the wedding, you are not waiting months. Photos come within 2 days, you pick
              your favourites, and the album is ready within 15 days of your selection.
            </p>
            <div className="mt-8">
              <WhatsAppCta />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-[24px] border border-sv-border bg-white p-8">
              <h3 className="font-display text-3xl text-sv-charcoal">What couples book</h3>
              <div className="mt-6">
                <FeatureList
                  features={[
                    "Classic: photo + video + album, 2 sessions, ₹46,500",
                    "Essential two sessions ₹27,500",
                    "Single session from ₹13,500",
                    "Premium candid + drone ₹1,05,000",
                    "4.8 rating on Google reviews",
                  ]}
                />
              </div>
              <p className="mt-6 text-sm leading-relaxed text-sv-muted">
                See every package on the{" "}
                <Link href="/packages" className="font-semibold text-sv-orange hover:underline">
                  packages page
                </Link>
                , or send your date on WhatsApp and we will check availability.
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
