import type { Metadata } from "next";
import PackageCard from "@/components/PackageCard";
import Reveal from "@/components/ui/Reveal";
import Link from "next/link";
import {
  BreadcrumbSchema,
  FaqSection,
  InternalLinks,
  PageHero,
  QuickAnswer,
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
      "We are based in Paruthipattu, Avadi. Our nearby areas are Avadi, Chennai, Poonamallee and Porur, and we cover weddings across Tamil Nadu. Tell us your venue and travel terms are confirmed at booking.",
  },
  {
    question: "What is the difference between traditional and candid photography?",
    answer:
      "Traditional photography covers the stage, the rituals and family group photos, properly posed. Candid photography catches what happens in between: your mother's reaction, friends laughing, the small moments nobody posed for. Classic covers traditional photo and video. Premium and above add a candid team.",
  },
  {
    question: "What is included in the Classic package at ₹46,500?",
    answer:
      "Traditional photography and traditional videography for two sessions, edited photos, edited video and a standard album. It is the package most of our couples take because it covers the wedding and reception completely without paying for extras they may not need.",
  },
  {
    question: "Can we add candid, drone or a pre-wedding shoot later?",
    answer:
      "Candid and drone are included in Premium and above, and the pre-wedding shoot is included in Luxury and Royal. If you have booked Classic and want to add something, message us before the wedding and we will confirm what can be added for your date and venue.",
  },
  {
    question: "Do you charge extra for travel within Chennai?",
    answer:
      "Our office is in Avadi, Chennai, with nearby coverage in Poonamallee, Porur, Ambattur and Anna Nagar, and we cover weddings across Tamil Nadu. Tell us your venue while booking and travel terms are confirmed clearly before any advance is paid.",
  },
];

export default function PackagesPage() {
  return (
    <SeoPageShell>
      <BreadcrumbSchema name="Wedding Photography Packages in Chennai" path="/packages" />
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
      <QuickAnswer text="SV Studios in Avadi, Chennai offers wedding photography packages from ₹13,500 for a single session and ₹27,500 for two sessions. The most booked package, Classic at ₹46,500, covers traditional photography and videography for two sessions with edited photos, edited video and a standard album. Photos are delivered in 2 days for selection and the album in 15 days after selection. SV Studios is rated 4.8 out of 5 from 37 Google reviews." />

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


      <section className="bg-sv-cream py-16 sm:py-24">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <Reveal>
            <h2 className="font-display text-4xl text-sv-charcoal sm:text-5xl">
              How booking and delivery <em className="italic text-sv-orange">actually work</em>
            </h2>
            <p className="mt-5 leading-relaxed text-sv-text">
              First, send your wedding date and venue on WhatsApp to 88387 52277. We check whether
              our team is free that day before talking about packages, because a price means
              nothing if the date is gone. If the date is available, we suggest the smallest
              package that honestly covers your events. A single-session wedding does not need a
              two-session package, and we will say so. A small advance then blocks your date for
              our team. No advance, no date block. That keeps it fair for every couple who asks.
            </p>
            <p className="mt-4 leading-relaxed text-sv-text">
              On the wedding day, one SV Studios team handles photo and video together, so nobody
              blocks anybody's shot during the muhurtham. We reach the venue early, check the hall
              lighting, and plan camera positions before guests fill the stage area. Traditional
              coverage records the rituals and family group photos in order. In Premium and above,
              a candid team and{" "}
              <Link href="/drone-wedding-coverage-chennai" className="font-semibold text-sv-orange hover:underline">
                drone coverage
              </Link>{" "}
              are added for the in-between moments and aerial venue shots. Luxury and Royal also
              include a{" "}
              <Link href="/pre-wedding-shoot-chennai" className="font-semibold text-sv-orange hover:underline">
                pre-wedding shoot
              </Link>
              , so your album starts before the wedding day itself.
            </p>
            <p className="mt-4 leading-relaxed text-sv-text">
              After the event, the timeline is fixed. Your photos reach you within 2 days for
              selection, while the wedding is still fresh and family is asking to see them. Once
              you give us your selection, we design the album and deliver it within 15 days. The
              edited video is delivered online for easy sharing. This is the part couples mention
              most in our Google reviews, where we are rated 4.8: the price was clear before
              booking, and the delivery happened when we said it would. If you are comparing
              studios in Avadi or Chennai, compare those two things first, then the sample albums.
            </p>
            <p className="mt-4 leading-relaxed text-sv-text">
              Not sure whether you need{" "}
              <Link href="/wedding-videography-chennai" className="font-semibold text-sv-orange hover:underline">
                wedding videography
              </Link>{" "}
              with your photography, or planning an{" "}
              <Link href="/engagement-photography-avadi" className="font-semibold text-sv-orange hover:underline">
                engagement in Avadi
              </Link>{" "}
              before the wedding? Read those pages, then message us your date. We would rather
              answer ten questions on WhatsApp than sell you a package that does not fit.
            </p>
          </Reveal>
        </div>
      </section>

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

      <section className="bg-sv-cream py-16">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <h2 className="font-display text-4xl text-sv-charcoal">Comparing wedding photography prices in Chennai?</h2>
          <p className="mt-5 leading-relaxed text-sv-text">
            Read our <Link href="/wedding-photography-cost-chennai" className="font-semibold text-sv-orange hover:underline">wedding photography cost guide for Chennai</Link> for all eight package prices in one table, what pushes a quote up or down, and public price ranges from bigger studios. Then see <Link href="/wedding-photography-chennai" className="font-semibold text-sv-orange hover:underline">wedding photography in Chennai</Link> and <Link href="/candid-wedding-photography-chennai" className="font-semibold text-sv-orange hover:underline">candid wedding photography in Chennai</Link> before you decide.
          </p>
        </div>
      </section>
      <FaqSection items={faqs} />
      <InternalLinks />
    </SeoPageShell>
  );
}
