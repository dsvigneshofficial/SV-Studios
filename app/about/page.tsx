import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "About SV Studios | Wedding Photography Studio in Avadi, Chennai",
  description:
    "SV Studios is a wedding photography and videography studio in Paruthipattu, Avadi, Chennai, operating since 2017 and rated 4.8 from 37 Google reviews. Packages from ₹13,500, photos in 2 days, album in 15 days.",
  keywords: [
    "SV Studios Avadi",
    "about SV Studios",
    "wedding photography studio Avadi",
    "SV Studios Chennai reviews",
  ],
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About SV Studios | Avadi, Chennai",
    description:
      "Wedding photography and videography in Avadi since 2017. Rated 4.8 on Google. Frames Your Forever.",
    url: "https://www.svstudios.co.in/about",
    type: "website",
  },
};

const faqs: FaqItem[] = [
  {
    question: "Where is SV Studios located?",
    answer:
      "Tower-K, Mahindra Happinest, Paruthipattu, Avadi, Chennai 600071. Our nearby areas are Avadi, Chennai, Poonamallee and Porur, and we cover weddings across Tamil Nadu from our Avadi base. Travel terms are confirmed at booking.",
  },
  {
    question: "How long has SV Studios been operating?",
    answer:
      "Since 2017. Our Google profile is rated 4.8 out of 5 from 37 reviews, and couples book us mainly for clear package pricing and fast delivery: photos in 2 days, album in 15 days after selection.",
  },
  {
    question: "How do I contact SV Studios?",
    answer:
      "WhatsApp or call +91 88387 52277 with your wedding date and venue. We confirm availability first, then a small advance blocks the date. You can also see our work on Instagram at @svstudios3.",
  },
];

const aboutSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": "https://www.svstudios.co.in/about#webpage",
  url: "https://www.svstudios.co.in/about",
  name: "About SV Studios",
  mainEntity: { "@id": "https://www.svstudios.co.in/#business" },
};

export default function AboutPage() {
  return (
    <SeoPageShell>
      <BreadcrumbSchema name="About SV Studios" path="/about" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />
      <PageHero
        eyebrow="About SV Studios"
        title={
          <>
            A wedding studio in Avadi,{" "}
            <em className="italic text-sv-orange">since 2017</em>
          </>
        }
        intro="SV Studios is a wedding photography and videography team based in Paruthipattu, Avadi, Chennai. Our line is simple: Frames Your Forever. Clear prices on the page, one team for photo and video, and delivery you do not have to chase. Our office is in Chennai and we cover weddings across Tamil Nadu."
      />
      <QuickAnswer text="SV Studios is a wedding photography and videography studio in Paruthipattu, Avadi, Chennai, operating since 2017 and rated 4.8 out of 5 from 37 Google reviews. Packages start at ₹13,500 for a single session; the most booked Classic two-session package with photo, video and album is ₹46,500. Photos are delivered in 2 days after the event and the album in 15 days after selection. Contact: WhatsApp +91 88387 52277." />
      <section className="bg-sv-cream py-16 sm:py-24">
        <div className="mx-auto max-w-[900px] space-y-6 px-5 leading-relaxed text-sv-text sm:px-8">
          <h2 className="font-display text-4xl text-sv-charcoal">
            Who we are
          </h2>
          <p>
            We shoot weddings the way families here actually celebrate them:
            rituals in order, stage and family group photos done properly, and
            the in-between moments nobody posed for. Traditional coverage,
            candid photography, videography and drone are handled by one
            coordinated team, so you are not managing separate vendors on your
            wedding day.
          </p>
          <p>
            Our studio is in Avadi, and most of our weddings are in Avadi,
            Ambattur, Thirumullaivoyal, Pattabiram and Poonamallee, with
            regular venues across Chennai including Anna Nagar, and travel across Tamil Nadu for booked weddings. Being based in Chennai
            means we know the halls, the light and the travel time, and couples
            can reach us easily after the wedding too.
          </p>
          <h2 className="font-display text-4xl text-sv-charcoal">
            What couples book us for
          </h2>
          <p>
            Two things come up again and again: the price is clear before you
            call, and delivery is fast. Single-session packages start at
            ₹13,500 and two sessions at ₹27,500. The package most couples
            take, Classic at ₹46,500, covers traditional photography and
            videography for two sessions with edited photos, edited video and
            a standard album. Premium adds candid coverage and drone, and
            Luxury and Royal add pre-wedding shoots and films. Every package
            and price is listed on our{" "}
            <Link href="/packages" className="font-semibold text-sv-orange">
              packages page
            </Link>
            .
          </p>
          <p>
            After the event, your photos reach you within 2 days so selection
            can start right away. Once you give us your selection, the
            finished album is delivered within 15 days. No waiting for months,
            no chasing us on calls.
          </p>
          <h2 className="font-display text-4xl text-sv-charcoal">
            Rated 4.8 by our couples
          </h2>
          <p>
            SV Studios is rated 4.8 out of 5 from 37 reviews on Google. If you
            have a wedding date in mind, send it on WhatsApp and we will
            confirm availability before anything else. A small advance blocks
            the date for our team, and the exact advance is told to you before
            you pay.
          </p>
          <WhatsAppCta />
        </div>
      </section>
      <FaqSection items={faqs} />
      <InternalLinks />
    </SeoPageShell>
  );
}
