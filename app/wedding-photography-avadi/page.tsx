import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import {
  BreadcrumbSchema,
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
  title: "Best Wedding Photographer in Avadi | SV Studios, Chennai",
  description:
    "SV Studios is a wedding photography and videography team in Avadi, Chennai, rated 4.8 on Google. Two-session packages from ₹27,500, Classic photo + video + album ₹46,500. Photos in 2 days, album in 15 days.",
  keywords: [
    "best wedding photographer in Avadi",
    "wedding photography in Avadi",
    "marriage photographer near Avadi",
    "wedding photographer near me Avadi",
  ],
  alternates: { canonical: "/wedding-photography-avadi" },
  openGraph: {
    title: "Best Wedding Photographer in Avadi | SV Studios",
    description:
      "Wedding photo and video in Avadi, Chennai. 4.8 on Google reviews. Packages from ₹13,500.",
    url: "https://www.svstudios.co.in/wedding-photography-avadi",
    type: "website",
  },
};

const faqs: FaqItem[] = [
  {
    question: "Where in Avadi is SV Studios located?",
    answer:
      "K Block, Mahindra Happinest, Paruthipattu, Avadi, Chennai. Most of our weddings are in Avadi, Ambattur, Thirumullaivoyal, Pattabiram and Poonamallee, so reaching your venue on time is never a drama.",
  },
  {
    question: "How much does a wedding photographer charge in Avadi?",
    answer:
      "Our single session packages start at ₹13,500. For a full wedding with two sessions, photography with album starts at ₹27,500 and photo plus video with album is ₹46,500. All prices are on our packages page, nothing hidden.",
  },
  {
    question: "Do you cover both the wedding and the reception?",
    answer:
      "Yes. That is exactly what the two session packages are for. One team covers both events, so the photos and video look like one story, not two different studios.",
  },
  {
    question: "How early should we book a wedding photographer in Avadi?",
    answer:
      "Good dates in wedding season go first, especially weekends and muhurtham-heavy months. Send your date on WhatsApp as soon as your hall is fixed. We confirm availability first, and a small advance blocks the date for our team.",
  },
  {
    question: "Do you shoot candid photos along with traditional coverage?",
    answer:
      "Yes. Classic covers traditional photo and video for two sessions at ₹46,500. Premium at ₹1,05,000 adds a candid team and drone, so the posed family photos and the unposed moments are both covered.",
  },
  {
    question: "Can we see album samples before booking?",
    answer:
      "Yes. We are based in Paruthipattu, Avadi, so you can meet us, see album samples in person and ask questions before paying any advance. Message us on WhatsApp to fix a time.",
  },
];

export default function WeddingPhotographyAvadiPage() {
  return (
    <SeoPageShell>
      <BreadcrumbSchema name="Wedding Photography in Avadi" path="/wedding-photography-avadi" />
      <PageHero
        eyebrow="Wedding photography in Avadi"
        title={
          <>
            Looking for the best wedding photographer in{" "}
            <em className="italic text-sv-orange">Avadi?</em>
          </>
      <QuickAnswer text="SV Studios is a wedding photography and videography studio in Paruthipattu, Avadi, Chennai, operating since 2017 and rated 4.8 out of 5 from 37 Google reviews. Two-session packages start at ₹27,500; Classic photo + video + album is ₹46,500. Photos reach you in 2 days after the event and the album in 15 days after selection. To check your date, WhatsApp +91 88387 52277." />
        }
        intro="We are SV Studios, a wedding photography and videography team based in Paruthipattu, Avadi. Couples rate us 4.8 on Google. We shoot traditional and candid photo and video, give you the photos within 2 days after the event, and deliver your album within 15 days after you select the photos."
      />

      <section className="bg-sv-beige py-16 sm:py-24">
        <div className="mx-auto grid max-w-[1320px] gap-12 px-5 sm:px-8 lg:grid-cols-2">
          <Reveal>
            <h2 className="font-display text-4xl text-sv-charcoal sm:text-5xl">
              Why Avadi couples <em className="italic text-sv-orange">book us</em>
            </h2>
            <p className="mt-5 leading-relaxed text-sv-text">
              Because we are from here. We know the marriage halls around Avadi, Ambattur and
              Pattabiram, we reach before the muhurtham rush, and after the wedding you are not
              chasing a studio across the city for your album. Our price is also honest for this
              area: Classic photo, video and album for two sessions is ₹46,500, while many studios
              charge that much for a single day.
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
                    "Traditional photography and videography, 2 sessions",
                    "Candid photo and video in Premium and above",
                    "Photos within 2 days after the event, for selection",
                    "Album delivered within 15 days after selection",
                    "Drone coverage available",
                    "4.8 rating from Google reviews",
                  ]}
                />
              </div>
              <p className="mt-6 text-sm leading-relaxed text-sv-muted">
                Full prices are on the{" "}
                <Link href="/packages" className="font-semibold text-sv-orange hover:underline">
                  packages page
                </Link>
                . Single session from ₹13,500, two sessions from ₹27,500.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-sv-cream py-16 sm:py-24">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <Reveal>
            <h2 className="font-display text-4xl text-sv-charcoal sm:text-5xl">
              Areas we cover from <em className="italic text-sv-orange">Avadi</em>
            </h2>
            <p className="mt-5 leading-relaxed text-sv-text">
              Avadi, Ambattur, Thirumullaivoyal, Pattabiram, Poonamallee and the rest of Chennai.
              If your venue is outside Chennai, send us the location on WhatsApp and we will tell
              you straight whether we can cover it and what travel costs.
            </p>
          </Reveal>
        </div>
      </section>


      <section className="bg-sv-beige py-16 sm:py-24">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <Reveal>
            <h2 className="font-display text-4xl text-sv-charcoal sm:text-5xl">
              Shooting weddings in Avadi, <em className="italic text-sv-orange">week after week</em>
            </h2>
            <p className="mt-5 leading-relaxed text-sv-text">
              Avadi weddings have their own rhythm. Early muhurthams, families arriving from
              Ambattur, Pattabiram and Thirumullaivoyal, halls along the Chennai-Tiruvallur road
              filling up fast. Because our studio is in Paruthipattu, we reach these venues early
              without depending on cross-city traffic. We check the stage lighting, plan where the
              photo and video cameras will stand, and keep a clear path for the couple's entry
              before the crowd closes in. That preparation is invisible in the final album, but it
              is why the important frames are clean.
            </p>
            <p className="mt-4 leading-relaxed text-sv-text">
              Most couples here take our Classic package: traditional photography and{" "}
              <Link href="/wedding-videography-chennai" className="font-semibold text-sv-orange hover:underline">
                videography
              </Link>{" "}
              for two sessions, edited photos and video, and a standard album for ₹46,500. Many
              studios charge close to that for a single day, which is why our price is printed
              openly on the{" "}
              <Link href="/packages" className="font-semibold text-sv-orange hover:underline">
                packages page
              </Link>{" "}
              instead of hidden behind a phone call. If you want candid coverage and{" "}
              <Link href="/drone-wedding-coverage-chennai" className="font-semibold text-sv-orange hover:underline">
                drone shots
              </Link>
              , Premium at ₹1,05,000 adds both. Planning the function before the wedding? We also
              cover{" "}
              <Link href="/engagement-photography-avadi" className="font-semibold text-sv-orange hover:underline">
                engagement photography in Avadi
              </Link>{" "}
              from ₹13,500 for a single session.
            </p>
            <p className="mt-4 leading-relaxed text-sv-text">
              Delivery is where local really matters. Your photos reach you within 2 days after
              the event for selection, and your album is delivered within 15 days after you give
              us the selection. If you want to see album samples or discuss corrections, you are
              meeting a team from your own area, not chasing a studio across Chennai. Couples rate
              us 4.8 on Google reviews. Send your date and venue on WhatsApp to 88387 52277, and we
              will confirm availability before you pay any advance.
            </p>
          </Reveal>
        </div>
      </section>

      <FaqSection items={faqs} />
      <InternalLinks />
    </SeoPageShell>
  );
}
