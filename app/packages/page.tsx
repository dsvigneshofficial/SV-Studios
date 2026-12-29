import type { Metadata } from "next";
import PackageCard from "@/components/PackageCard";
import Reveal from "@/components/ui/Reveal";
import {
  FaqSection,
  InternalLinks,
  PageHero,
  SeoPageShell,
  WhatsAppCta,
  type FaqItem,
} from "@/components/SeoBlocks";
import { packageGroups } from "@/data/packages";

export const metadata: Metadata = {
  title: "Wedding Photography Packages in Chennai with Price | SV Studios Avadi",
  description:
    "Wedding photography packages in Chennai with clear prices. Single session from ₹13,500, two sessions from ₹27,500, Classic photo + video + album ₹46,500. Photos in 2 days, album in 15 days after selection.",
  keywords: [
    "wedding photography packages in Chennai with price",
    "wedding photography package price in Avadi",
    "two session wedding photography package Chennai",
    "single session wedding photography price Chennai",
  ],
  alternates: { canonical: "/packages" },
  openGraph: {
    title: "Wedding Photography Packages in Chennai with Price | SV Studios",
    description:
      "Single session from ₹13,500. Two-session Classic with photo, video and album ₹46,500. Avadi, Chennai.",
    url: "https://www.svstudios.co.in/packages",
    type: "website",
  },
};

const faqs: FaqItem[] = [
  {
    question: "How much does wedding photography cost in Chennai for 2 sessions?",
    answer:
      "With us, two sessions start at ₹27,500 for traditional photography with album. The package most couples take is Classic at ₹46,500: traditional photography and videography for both sessions, edited photos and video, and a standard album. Premium with candid coverage and drone is ₹1,05,000.",
  },
  {
    question: "How many days will it take to get our wedding album?",
    answer:
      "You get your photos within 2 days after the event, so you can start selecting. Once you give us your selection, we deliver the finished album within 15 days. No waiting for months and no chasing us on calls.",
  },
  {
    question: "When do we get the photos after the wedding?",
    answer:
      "Within 2 days after the event. We share the photos for selection first, then design the album from the photos you pick.",
  },
  {
    question: "How much advance do we pay to book our date?",
    answer:
      "A small advance blocks your date for our team. Send your wedding date on WhatsApp to 88387 52277 and we will confirm availability and the exact advance amount before you pay anything. No advance, no date block. That keeps it fair for everyone.",
  },
  {
    question: "Which areas do you cover?",
    answer:
      "We are based in Paruthipattu, Avadi. We regularly cover Avadi, Ambattur, Thirumullaivoyal, Pattabiram and Poonamallee, and weddings across Chennai. Tell us your venue and we will confirm travel before booking.",
  },
  {
    question: "What is the difference between traditional and candid photography?",
    answer:
      "Traditional photography covers the stage, the rituals and family group photos, properly posed. Candid photography catches what happens in between: your mother's reaction, friends laughing, the small moments nobody posed for. Classic covers traditional photo and video. Premium and above add a candid team.",
  },
];

export default function PackagesPage() {
  return (
    <SeoPageShell>
      <PageHero
        eyebrow="Packages and prices"
        title={
          <>
            Wedding photography packages in Chennai,{" "}
            <em className="italic text-sv-orange">with the price upfront</em>
          </>
        }
        intro="No 'call for price' games. Single session packages start at ₹13,500. Two sessions, which is what most weddings need, start at ₹27,500. Our Classic package at ₹46,500 covers photo, video and album for both sessions. You get your photos within 2 days after the event and your album within 15 days after you select the photos."
      />

      {packageGroups.map((group, groupIndex) => (
        <section
          key={group.id}
          className={groupIndex % 2 === 0 ? "bg-sv-beige py-16 sm:py-24" : "bg-sv-cream py-16 sm:py-24"}
        >
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
            <Reveal className="max-w-2xl">
              <h2 className="font-display text-4xl text-sv-charcoal sm:text-5xl">{group.title}</h2>
              <p className="mt-4 leading-relaxed text-sv-text">{group.note}</p>
            </Reveal>
            <div
              className={`mt-14 grid gap-8 pt-4 md:grid-cols-2 ${
                group.packages.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2"
              }`}
            >
              {group.packages.map((pkg, i) => (
                <PackageCard key={pkg.id} pkg={pkg} index={i} />
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="bg-sv-charcoal py-16 text-sv-cream sm:py-20">
        <div className="mx-auto max-w-[900px] px-5 text-center sm:px-8">
          <Reveal>
            <h2 className="font-display text-4xl sm:text-5xl">
              Not sure which package fits <em className="italic text-sv-orange">your wedding?</em>
            </h2>
            <p className="mx-auto mt-5 max-w-xl leading-relaxed text-sv-cream/70">
              Send us your date and venue on WhatsApp. We will tell you honestly which package
              covers it. If the smaller one is enough, we will say so.
            </p>
            <div className="mt-8">
              <WhatsAppCta />
            </div>
          </Reveal>
        </div>
      </section>

      <FaqSection items={faqs} />
      <InternalLinks />
    </SeoPageShell>
  );
}
