import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import {
  FeatureList,
  FaqSection,
  InternalLinks,
  PageHero,
  QuickAnswer,
  SeoPageShell,
  WhatsAppCta,
  type FaqItem,
} from "@/components/SeoBlocks";

export const metadata: Metadata = {
  title: "Candid Wedding Photographer in Chennai | SV Studios Avadi",
  description:
    "Candid wedding photography in Chennai by SV Studios, Avadi. Candid photo and video with traditional coverage, drone and premium album from ₹59,500 single session, ₹1,05,000 for two sessions.",
  keywords: [
    "candid wedding photographer in Chennai",
    "candid wedding photography Chennai",
    "candid photography price in Chennai",
    "best candid wedding photographer Chennai",
  ],
  alternates: { canonical: "/candid-wedding-photography-chennai" },
  openGraph: {
    title: "Candid Wedding Photographer in Chennai | SV Studios",
    description:
      "Real reactions, not stiff poses. Candid photo and video in Chennai from ₹59,500.",
    url: "https://www.svstudios.co.in/candid-wedding-photography-chennai",
    type: "website",
  },
};

const faqs: FaqItem[] = [
  {
    question: "How much does candid wedding photography cost in Chennai?",
    answer:
      "Our Premium package with candid photography, candid videography, traditional coverage and drone is ₹59,500 for a single session and ₹1,05,000 for two sessions. Luxury and Royal add pre-wedding shoots and films. Every price is listed on our packages page.",
  },
  {
    question: "Do we still get traditional photos and family group photos?",
    answer:
      "Yes. Candid does not replace traditional coverage with us. One team shoots the stage, rituals and family groups properly, and the candid team catches the reactions in between. Your parents get their album photos, you get the real moments.",
  },
  {
    question: "We are camera-shy. Will candid photography work for us?",
    answer:
      "That is exactly who candid is for. You do not pose or perform. You talk to your family, you laugh, you cry a little during the rituals. We stay out of the way and shoot what actually happens.",
  },
];

export default function CandidWeddingPhotographyChennaiPage() {
  return (
    <SeoPageShell>
      <PageHero
        eyebrow="Candid wedding photography, Chennai"
        title={
          <>
            Candid wedding photography in Chennai,{" "}
            <em className="italic text-sv-orange">without the stiff poses</em>
          </>
      <QuickAnswer text="SV Studios, based in Avadi, Chennai, provides candid wedding photography and videography together with traditional coverage, so family group photos and unposed moments are both covered. Candid is included in Premium at ₹59,500 for a single session and ₹1,05,000 for two sessions, with drone coverage and a premium album. The studio is rated 4.8 out of 5 from 37 Google reviews; photos are delivered in 2 days and the album in 15 days after selection." />
        }
        intro="The best photo from your wedding will not be the one where everyone stood straight and smiled at the camera. It will be your father wiping his eyes, or your friends losing it during the games. That is what our candid team shoots, across Chennai, from our base in Avadi."
      />

      <section className="bg-sv-beige py-16 sm:py-24">
        <div className="mx-auto grid max-w-[1320px] gap-12 px-5 sm:px-8 lg:grid-cols-2">
          <Reveal>
            <h2 className="font-display text-4xl text-sv-charcoal sm:text-5xl">
              Candid plus traditional, <em className="italic text-sv-orange">one team</em>
            </h2>
            <p className="mt-5 leading-relaxed text-sv-text">
              Many studios make you choose. We do not. In Premium, Luxury and Royal, the
              traditional team covers the muhurtham, the rituals and every family group photo your
              parents will ask for. At the same time, the candid photographers and videographers
              move around quietly and catch the real day. You get both albums worth of memories
              from one booking.
            </p>
            <div className="mt-8">
              <WhatsAppCta />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-[24px] border border-sv-border bg-white p-8">
              <h3 className="font-display text-3xl text-sv-charcoal">Candid packages</h3>
              <div className="mt-6">
                <FeatureList
                  features={[
                    "Premium single session — ₹59,500",
                    "Premium two sessions — ₹1,05,000",
                    "Luxury with pre-wedding shoot and highlight film — ₹1,35,000",
                    "Royal with teaser, reels and two premium albums — ₹1,65,000",
                    "Drone coverage included in Premium and above",
                    "Photos in 2 days, album in 15 days after selection",
                  ]}
                />
              </div>
              <p className="mt-6 text-sm leading-relaxed text-sv-muted">
                See everything included on the{" "}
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
