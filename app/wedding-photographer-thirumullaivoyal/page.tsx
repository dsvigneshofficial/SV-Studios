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
  title: "Wedding Photographer in Thirumullaivoyal | SV Studios, Avadi Chennai",
  description:
    "Wedding photographer for Thirumullaivoyal weddings, based minutes away in Avadi. Two-session packages from ₹27,500, Classic photo + video + album ₹46,500. Photos in 2 days, album in 15 days after selection.",
  keywords: [
    "wedding photographer in Thirumullaivoyal",
    "wedding photography Thirumullaivoyal Chennai",
    "marriage photographer near Thirumullaivoyal",
    "wedding videographer Thirumullaivoyal",
  ],
  alternates: { canonical: "/wedding-photographer-thirumullaivoyal" },
  openGraph: {
    title: "Wedding Photographer in Thirumullaivoyal | SV Studios",
    description:
      "Classic two-session photo, video and album ₹46,500. Photos in 2 days, album in 15 days. Based in Avadi, covering Thirumullaivoyal.",
    url: "https://www.svstudios.co.in/wedding-photographer-thirumullaivoyal",
    type: "website",
  },
};

const faqs: FaqItem[] = [
  {
    question: "How close are you to Thirumullaivoyal venues?",
    answer:
      "Very close. Our studio is in Paruthipattu, Avadi, so halls in Thirumullaivoyal, Thiruninravur side and along the Chennai-Tiruvallur road are an easy reach for our team. We arrive early enough to set lighting before the first guests walk in.",
  },
  {
    question: "What does wedding photography cost in Thirumullaivoyal?",
    answer:
      "Same pricing as Avadi, with no separate travel charge for Thirumullaivoyal. Single session from ₹13,500, two sessions from ₹27,500, and Classic with traditional photo, video and album for 2 sessions is ₹46,500.",
  },
  {
    question: "When will we see our photos and album?",
    answer:
      "Photos within 2 days after the event for your selection, and the finished album within 15 days after you give us the selection. You will not be chasing us for months.",
  },
];

export default function ThirumullaivoyalPage() {
  return (
    <SeoPageShell>
      <PageHero
        eyebrow="Thirumullaivoyal weddings"
        title={
          <>
            Wedding photographer in{" "}
            <em className="italic text-sv-orange">Thirumullaivoyal</em>
          </>
        }
        intro="SV Studios is based in Avadi, right next to Thirumullaivoyal, and covers weddings in the halls and temples around here every season. Traditional and candid photo and video, photos within 2 days, album within 15 days after selection. Couples rate us 4.8 on Google."
      />

      <section className="bg-sv-beige py-16 sm:py-24">
        <div className="mx-auto grid max-w-[1320px] gap-12 px-5 sm:px-8 lg:grid-cols-2">
          <Reveal>
            <h2 className="font-display text-4xl text-sv-charcoal sm:text-5xl">
              Your neighbours, <em className="italic text-sv-orange">not strangers</em>
            </h2>
            <p className="mt-5 leading-relaxed text-sv-text">
              Thirumullaivoyal families usually want one thing after the wedding: the album,
              without ten follow-up calls. Because we are based in nearby Avadi, you can walk in,
              see album samples, discuss your selection in person, and hold us to a fixed
              timeline. Photos in 2 days for selection, album in 15 days after you choose.
            </p>
            <p className="mt-4 leading-relaxed text-sv-text">
              Most two-event weddings here take Classic at ₹46,500: traditional photography and
              videography for both sessions, edited photos and video, and a standard album. If
              you want candid coverage of the muhurtham and reception moments, Premium adds that
              with drone shots.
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
