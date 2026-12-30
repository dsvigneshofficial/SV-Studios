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
  title: "Wedding Photographer in Anna Nagar | SV Studios, Avadi Chennai",
  description:
    "Wedding photographer for Anna Nagar weddings, based in Avadi. Two-session packages from ₹27,500, Classic photo + video + album ₹46,500. Photos in 2 days, album in 15 days after selection.",
  keywords: [
    "wedding photographer in Anna Nagar",
    "wedding photography Anna Nagar Chennai",
    "marriage photographer near Anna Nagar",
    "wedding videographer Anna Nagar",
  ],
  alternates: { canonical: "/wedding-photographer-anna-nagar" },
  openGraph: {
    title: "Wedding Photographer in Anna Nagar | SV Studios",
    description:
      "Classic two-session photo, video and album ₹46,500. Photos in 2 days, album in 15 days. Based in Avadi, covering Anna Nagar.",
    url: "https://www.svstudios.co.in/wedding-photographer-anna-nagar",
    type: "website",
  },
};

const faqs: FaqItem[] = [
  {
    question: "Do you travel to Anna Nagar for weddings?",
    answer:
      "Yes. Our studio is in Paruthipattu, Avadi, and we cover Anna Nagar, Mogappair, Thirumangalam and the venues along the 100 Feet Road side. We plan travel so the team is set up well before guests arrive.",
  },
  {
    question: "What does wedding photography cost for an Anna Nagar wedding?",
    answer:
      "Single session from ₹13,500, two sessions from ₹27,500, and Classic with traditional photo, video and album for 2 sessions is ₹46,500. Many Anna Nagar quotes start far higher for the same coverage, so compare what is actually included.",
  },
  {
    question: "How fast will we get our album?",
    answer:
      "Photos within 2 days after the event for your selection, and the finished album within 15 days after you give us the selection.",
  },
];

export default function AnnaNagarPage() {
  return (
    <SeoPageShell>
      <PageHero
        eyebrow="Anna Nagar weddings"
        title={
          <>
            Wedding photographer in{" "}
            <em className="italic text-sv-orange">Anna Nagar</em>
          </>
        }
        intro="SV Studios is based in Avadi and covers weddings across Anna Nagar, Mogappair and Thirumangalam. Traditional and candid photo and video at honest prices, photos within 2 days, album within 15 days after selection. Couples rate us 4.8 on Google."
      />

      <section className="bg-sv-beige py-16 sm:py-24">
        <div className="mx-auto grid max-w-[1320px] gap-12 px-5 sm:px-8 lg:grid-cols-2">
          <Reveal>
            <h2 className="font-display text-4xl text-sv-charcoal sm:text-5xl">
              Anna Nagar venue, <em className="italic text-sv-orange">Avadi price</em>
            </h2>
            <p className="mt-5 leading-relaxed text-sv-text">
              Anna Nagar couples are often quoted premium rates just because of the pin code.
              Our pricing does not change with your venue. Classic covers traditional
              photography and videography for 2 sessions, edited photos and video, and a
              standard album for ₹46,500, and we never compromise on quality to hit that price.
            </p>
            <p className="mt-4 leading-relaxed text-sv-text">
              Want the unposed moments too? Premium adds candid coverage and drone shots for
              ₹1,05,000 across 2 sessions. Either way, photos reach you in 2 days for
              selection and the album within 15 days after you choose.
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
