import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import {
  BreadcrumbSchema,
  FaqSection,
  FeatureList,
  InternalLinks,
  PageHero,
  SeoPageShell,
  WhatsAppCta,
  type FaqItem,
} from "@/components/SeoBlocks";

export const metadata: Metadata = {
  title: "Engagement Photography in Avadi | SV Studios Chennai",
  description:
    "Engagement photography in Avadi by SV Studios. Single session from \u20b913,500, photo and video with album. Photos in 2 days, album in 15 days after selection. Based in Paruthipattu, Avadi.",
  keywords: [
    "engagement photography in Avadi",
    "engagement photographer Avadi Chennai",
    "nichayathartham photography Avadi",
    "engagement photo video package Avadi",
  ],
  alternates: { canonical: "/engagement-photography-avadi" },
  openGraph: {
    title: "Engagement Photography in Avadi | SV Studios",
    description:
      "Engagement photography in Avadi by SV Studios. Single session from \u20b913,500, photo and video with album. Photos in 2 days, album in 15 days after selection. Based in Paruthipattu, Avadi.",
    url: "https://www.svstudios.co.in/engagement-photography-avadi",
    type: "website",
  },
};

const faqs: FaqItem[] = [
  {
    question: "How much does engagement photography cost in Avadi?",
    answer:
      "Our single session packages start at \u20b913,500. The exact package depends on whether you want photo only or photo plus video with album. Send your date on WhatsApp for a clear quote.",
  },
  {
    question: "Do you cover nichayathartham functions at home?",
    answer:
      "Yes, home functions and hall functions both. We reach early and plan lighting for smaller spaces too.",
  },
  {
    question: "When do we get the engagement photos?",
    answer:
      "Within 2 days after the event for selection. The album is delivered within 15 days after you give us your selection.",
  },
  {
    question: "Can we book you for engagement and wedding together?",
    answer:
      "Yes, many couples do. The same team covers both, so we already know your family and preferences by the wedding day.",
  },
  {
    question: "Which areas do you cover from Avadi?",
    answer:
      "Avadi, Ambattur, Thirumullaivoyal, Pattabiram, Poonamallee, Anna Nagar and across Chennai.",
  },
];

export default function EngagementPhotographyAvadiPage() {
  return (
    <SeoPageShell>
      <BreadcrumbSchema name="Engagement Photography in Avadi" path="/engagement-photography-avadi" />
      <PageHero
        eyebrow="Engagement photography in Avadi"
        title={
          <>
            Engagement photography in 
            <em className="italic text-sv-orange">Avadi</em>
          </>
        }
        intro="The engagement is where two families officially become one story, and it deserves better than phone photos from the third row. SV Studios covers engagement photography and videography in Avadi and nearby areas, with single session packages starting at \u20b913,500 and your photos in your hands within 2 days."
      />

      <section className="bg-sv-beige py-16 sm:py-24">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <Reveal>
            <h2 className="font-display text-4xl text-sv-charcoal sm:text-5xl">
              Small function, <em className="italic text-sv-orange">big moments</em>
            </h2>
              <p className="mt-5 leading-relaxed text-sv-text">
                An engagement or nichayathartham moves fast: the plate exchange, ring exchange, blessings, and then a long line of family group photos. Our team reaches early, checks the hall lighting, and plans where to stand so the important frames are clean even when relatives crowd around the stage. Traditional coverage makes sure every family combination is recorded, which is what parents actually ask for later.
              </p>
              <p className="mt-4 leading-relaxed text-sv-text">
                We also watch for the unposed side: the couple's first look in matching outfits, parents laughing during the exchange, friends teasing during the ring moment. Those frames are usually the ones couples frame at home, long after the formal group photos go into the album.
              </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-sv-cream py-16 sm:py-24">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <Reveal>
            <h2 className="font-display text-4xl text-sv-charcoal sm:text-5xl">
              Photo, video and album <em className="italic text-sv-orange">in one team</em>
            </h2>
              <p className="mt-5 leading-relaxed text-sv-text">
                Most Avadi families take photo and video together for the engagement, because the function is short and there is no second chance at the ring exchange. One SV Studios team means the photographer and videographer work around each other instead of blocking each other's shots. You receive edited photos, the edited video online, and a printed album your family can hold.
              </p>
              <p className="mt-4 leading-relaxed text-sv-text">
                If your wedding is also coming up, tell us while booking the engagement. Many couples book us for both, and having the same team means we already know your family, your hall and how you like your photos. It also makes the wedding day calmer, because you are not meeting strangers with cameras on the biggest morning of your life.
              </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-sv-beige py-16 sm:py-24">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <Reveal>
            <h2 className="font-display text-4xl text-sv-charcoal sm:text-5xl">
              Fast delivery, <em className="italic text-sv-orange">said upfront</em>
            </h2>
              <p className="mt-5 leading-relaxed text-sv-text">
                Waiting months for engagement photos kills the excitement, especially when you want to share them while the news is fresh. Our timeline is fixed: photos within 2 days after the event for your selection, and the finished album within 15 days after you give us the selection. No chasing, no vague promises.
              </p>
              <p className="mt-4 leading-relaxed text-sv-text">
                We are based in Paruthipattu, Avadi, and cover engagements across Ambattur, Thirumullaivoyal, Pattabiram, Poonamallee and Chennai. Couples rate us 4.8 on Google reviews. Send your engagement date and venue on WhatsApp to 88387 52277 and we will confirm availability before you pay any advance.
              </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-sv-beige py-16 sm:py-24">
        <div className="mx-auto grid max-w-[1320px] gap-12 px-5 sm:px-8 lg:grid-cols-2">
          <Reveal>
            <h2 className="font-display text-4xl text-sv-charcoal sm:text-5xl">
              Price, <em className="italic text-sv-orange">said plainly</em>
            </h2>
            <p className="mt-5 leading-relaxed text-sv-text">
              Single session packages start at ₹13,500, which suits most engagement functions. If you are planning the engagement and wedding together, two-session wedding packages start at ₹27,500 and Classic with photo, video and album for both wedding sessions is ₹46,500. Tell us your date and venue on WhatsApp and we will confirm the right package honestly.
            </p>
            <p className="mt-4 leading-relaxed text-sv-text">
              Send your date and venue on WhatsApp to 88387 52277. We confirm availability first,
              then the exact package and advance. No advance, no date block, so nobody is left
              guessing. If a smaller package covers your event, we will say so honestly.
            </p>
            <div className="mt-8">
              <WhatsAppCta />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-[24px] border border-sv-border bg-white p-8">
              <h3 className="font-display text-3xl text-sv-charcoal">What you get</h3>
              <div className="mt-6">
                <FeatureList
                  features={[
                    "Single session packages from \u20b913,500",
                    "Traditional photo and video coverage",
                    "Edited photos and video, printed album",
                    "Photos in 2 days, album in 15 days after selection",
                    "Same team available for your wedding",
                    "Based in Avadi, covering Chennai",
                  ]}
                />
              </div>
              <p className="mt-6 text-sm leading-relaxed text-sv-muted">
                Full details are on the{" "}
                <Link href="/packages" className="font-semibold text-sv-orange hover:underline">
                  packages page
                </Link>
                . Based in Paruthipattu, Avadi, covering Chennai.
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
