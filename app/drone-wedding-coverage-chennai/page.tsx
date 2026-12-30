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
  title: "Drone Wedding Coverage in Chennai | SV Studios Avadi",
  description:
    "Drone wedding coverage in Chennai by SV Studios, Avadi. Aerial venue and baraat shots included in Premium and above packages. Photo, video and album from \u20b927,500 for two sessions.",
  keywords: [
    "drone wedding coverage in Chennai",
    "drone photography for wedding Avadi",
    "aerial wedding videography Chennai",
    "wedding drone shots package Chennai",
  ],
  alternates: { canonical: "/drone-wedding-coverage-chennai" },
  openGraph: {
    title: "Drone Wedding Coverage in Chennai | SV Studios",
    description:
      "Drone wedding coverage in Chennai by SV Studios, Avadi. Aerial venue and baraat shots included in Premium and above packages. Photo, video and album from \u20b927,500 for two sessions.",
    url: "https://www.svstudios.co.in/drone-wedding-coverage-chennai",
    type: "website",
  },
};

const faqs: FaqItem[] = [
  {
    question: "Is drone coverage included in your wedding packages?",
    answer:
      "Yes, drone is included in Premium (\u20b91,05,000), Luxury (\u20b91,35,000) and Royal (\u20b91,65,000). For Classic, ask us on WhatsApp with your venue.",
  },
  {
    question: "Can you fly a drone at any wedding venue in Chennai?",
    answer:
      "No, and we will tell you before booking. It depends on the venue, open space and local restrictions. Indoor halls and restricted zones may not allow flying.",
  },
  {
    question: "When do you fly the drone during the wedding?",
    answer:
      "At planned moments: venue establishing shot, outdoor couple entry, and a dusk shot of the decorated venue. Never over the stage during rituals.",
  },
  {
    question: "What do we receive from the drone coverage?",
    answer:
      "The aerial footage is edited into your wedding film, along with traditional and candid coverage depending on your package.",
  },
  {
    question: "Which areas do you cover?",
    answer:
      "We are based in Avadi and cover Ambattur, Pattabiram, Thirumullaivoyal, Poonamallee, Anna Nagar and weddings across Chennai.",
  },
];

export default function DroneWeddingCoverageChennaiPage() {
  return (
    <SeoPageShell>
      <BreadcrumbSchema name="Drone Wedding Coverage in Chennai" path="/drone-wedding-coverage-chennai" />
      <PageHero
        eyebrow="Drone wedding coverage in Chennai"
        title={
          <>
            Drone wedding coverage in 
            <em className="italic text-sv-orange">Chennai</em>
          </>
        }
        intro="Some wedding moments only make sense from above: the full hall glowing at dusk, the baraat turning into your street, hundreds of guests under one roof. SV Studios adds drone wedding coverage in Chennai as part of our Premium and above packages, shot by the same team covering your photo and video."
      />

      <section className="bg-sv-beige py-16 sm:py-24">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <Reveal>
            <h2 className="font-display text-4xl text-sv-charcoal sm:text-5xl">
              What drone shots <em className="italic text-sv-orange">add to your film</em>
            </h2>
              <p className="mt-5 leading-relaxed text-sv-text">
                A drone opening changes how your wedding film feels. Instead of starting inside a crowded hall, the film opens with your venue, your area, the lights coming on, then moves into the celebration. For outdoor receptions, lawn weddings and large halls around Poonamallee, Ambattur and the Chennai outskirts, aerial frames show the scale your family worked so hard to create.
              </p>
              <p className="mt-4 leading-relaxed text-sv-text">
                It is also practical. Group photos of a very large family, the full stage decoration, and the crowd during the reception are frames a ground camera simply cannot fit. We plan drone moments in advance with you, usually the venue establishing shot, the couple entry if it is outdoors, and a dusk shot of the decorated venue, so flying never interrupts the rituals.
              </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-sv-cream py-16 sm:py-24">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <Reveal>
            <h2 className="font-display text-4xl text-sv-charcoal sm:text-5xl">
              Safety and permission, <em className="italic text-sv-orange">handled plainly</em>
            </h2>
              <p className="mt-5 leading-relaxed text-sv-text">
                Drone flying depends on the venue and local restrictions, and we will tell you honestly before booking whether your location allows it. Indoor halls, crowded streets and restricted zones near sensitive areas are not places to force a flight. Where flying is not possible, we say so upfront instead of promising aerial shots and quietly skipping them on the day.
              </p>
              <p className="mt-4 leading-relaxed text-sv-text">
                When we do fly, it is brief and planned: short, controlled flights at agreed moments, away from guests' heads, never hovering over the stage during the thaali tying. Your guests should remember the wedding, not a buzzing machine over the ceremony. The drone footage is then edited into your wedding film along with the traditional and candid coverage.
              </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-sv-beige py-16 sm:py-24">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <Reveal>
            <h2 className="font-display text-4xl text-sv-charcoal sm:text-5xl">
              Included in Premium <em className="italic text-sv-orange">and above</em>
            </h2>
              <p className="mt-5 leading-relaxed text-sv-text">
                Drone coverage is included in our Premium two-session package at ₹1,05,000, which also adds candid photography and videography to the traditional coverage and album. Luxury at ₹1,35,000 and Royal at ₹1,65,000 include drone as well, along with pre-wedding shoot, highlight film and premium albums. If you are taking Classic at ₹46,500 and want drone added, ask us on WhatsApp with your venue name and we will confirm if it can be added for your date.
              </p>
              <p className="mt-4 leading-relaxed text-sv-text">
                Whichever package you take, the delivery promise stays the same: photos within 2 days after the event for selection, album within 15 days after selection, edited video delivered online. We are based in Paruthipattu, Avadi, and cover Chennai. Couples rate us 4.8 on Google reviews.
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
              Drone is included in Premium at ₹1,05,000, Luxury at ₹1,35,000 and Royal at ₹1,65,000, so there is no separate drone charge in those packages. Two-session packages start at ₹27,500 and Classic photo plus video plus album is ₹46,500. If you want drone with Classic, send your venue on WhatsApp and we will confirm availability and price clearly.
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
                    "Drone included in Premium \u20b91,05,000 and above",
                    "Aerial venue, entry and dusk shots",
                    "Edited into your wedding film",
                    "Venue permission checked before booking",
                    "Classic \u20b946,500: ask about adding drone",
                    "Photos in 2 days, album in 15 days after selection",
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
