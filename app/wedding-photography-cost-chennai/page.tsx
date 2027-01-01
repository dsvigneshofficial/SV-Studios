import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import {
  BreadcrumbSchema,
  FaqSection,
  FeatureList,
  InternalLinks,
  PageHero,
  QuickAnswer,
  SeoPageShell,
  WhatsAppCta,
  type FaqItem,
} from "@/components/SeoBlocks";

export const metadata: Metadata = {
  title: "Wedding Photography Cost in Chennai 2027 | Real Prices — SV Studios",
  description:
    "Wedding photography cost in Chennai explained with real prices. SV Studios packages from ₹13,500 single session, Classic ₹46,500 for two sessions with photo, video and album. Photos in 2 days, album in 15 days.",
  keywords: [
    "wedding photography cost in Chennai",
    "wedding photography price in Chennai",
    "marriage photography cost Chennai",
    "wedding photographer charges Chennai",
    "candid wedding photography cost Chennai",
  ],
  alternates: { canonical: "/wedding-photography-cost-chennai" },
  openGraph: {
    title: "Wedding Photography Cost in Chennai | Real Prices — SV Studios",
    description:
      "What wedding photography actually costs in Chennai, with all 8 SV Studios package prices printed and public competitor ranges labelled.",
    url: "https://www.svstudios.co.in/wedding-photography-cost-chennai",
    type: "website",
  },
};

const faqs: FaqItem[] = [
  {
    question: "How much does wedding photography cost in Chennai?",
    answer:
      "It depends on sessions and team. With SV Studios, a single session starts at ₹13,500. Two sessions start at ₹27,500, and Classic with photo, video and album is ₹46,500. Premium with candid and drone is ₹1,05,000 for two sessions. Public listings for bigger Chennai studios commonly show ₹85,000 to ₹1,65,000 for two-day coverage.",
  },
  {
    question: "Why do Chennai wedding photography quotes vary so much?",
    answer:
      "Because the product varies. One photographer with soft copies only is not the same as photo plus video plus printed album, and candid coverage needs extra team members working at the same time. Always compare sessions, team size, album, edited video and delivery time, not only the headline price.",
  },
  {
    question: "What is the best value wedding package in Chennai?",
    answer:
      "For most couples, Classic at ₹46,500 for two sessions is the best value: traditional photography, traditional videography, edited photos and video, and a standard album, with photos in 2 days and album in 15 days after selection. This is our best price and we never compromise on quality to go lower. If budget is smaller, Essential at ₹27,500 is the honest step down.",
  },
  {
    question: "How much advance is needed to book a wedding date?",
    answer:
      "Send your date and venue on WhatsApp to 88387 52277. We confirm availability first, then the package and the advance that blocks your date. No advance, no date block, so your muhurtham date is never double-booked.",
  },
  {
    question: "Do you charge extra for travel within Tamil Nadu?",
    answer:
      "We are based in Avadi, Chennai, and cover weddings across all of Tamil Nadu. Travel terms for venues outside Chennai are confirmed at booking, in writing, before any advance. There are no surprise charges after the wedding.",
  },
];

const rows = [
  ["Essential — single session", "₹13,500", "Traditional photography, edited photos, standard album"],
  ["Classic — single session", "₹22,000", "Traditional photo + video, edited files, standard album"],
  ["Premium — single session", "₹59,500", "Candid + traditional photo and video, drone, premium album"],
  ["Essential — two sessions", "₹27,500", "Traditional photography for 2 sessions, edited photos, album"],
  ["Classic — two sessions (most booked)", "₹46,500", "Traditional photo + video for 2 sessions, edited files, album"],
  ["Premium — two sessions", "₹1,05,000", "Candid + traditional, drone, premium album"],
  ["Luxury — two sessions", "₹1,35,000", "Pre-wedding shoot, highlight film, 2 reels, premium album, ₹15,000 honeymoon voucher"],
  ["Royal — two sessions", "₹1,65,000", "Pre-wedding song, teaser, save-the-date, 4 reels, 2 premium albums, ₹15,000 honeymoon voucher"],
];

export default function WeddingPhotographyCostChennaiPage() {
  return (
    <SeoPageShell>
      <BreadcrumbSchema name="Wedding photography cost in Chennai" path="/wedding-photography-cost-chennai" />
      <PageHero
        eyebrow="Wedding photography cost in Chennai"
        title={<>Wedding photography cost in <em className="italic text-sv-orange">Chennai</em>, with real prices</>}
        intro="Every couple asks the same first question: how much does wedding photography cost in Chennai? The honest answer is that quotes range from ₹30,000 to more than ₹3,00,000, because the product behind the number is different. This guide prints all eight SV Studios prices, explains what pushes a quote up or down, and shows public price ranges from bigger studios, labelled as public listings, so you can compare fairly before paying any advance."
      />
      <QuickAnswer text="Wedding photography in Chennai with SV Studios, Avadi, since 2017: single session from ₹13,500; two sessions from ₹27,500; Classic two-session photo, video and album ₹46,500; Premium with candid and drone ₹1,05,000; Luxury ₹1,35,000; Royal ₹1,65,000. Rated 4.8 from 37 Google reviews. Photos in 2 days, album in 15 days after selection. WhatsApp +91 88387 52277." />

      <section className="bg-sv-beige py-16 sm:py-24">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <Reveal>
            <h2 className="font-display text-4xl text-sv-charcoal sm:text-5xl">
              SV Studios prices, <em className="italic text-sv-orange">all eight packages</em>
            </h2>
            <p className="mt-5 leading-relaxed text-sv-text">
              These are the same prices printed on our packages page and quoted on WhatsApp. No
              separate price for people who negotiate harder.
            </p>
            <div className="mt-8 overflow-x-auto rounded-[24px] border border-sv-border bg-white">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-sv-border">
                    <th className="p-4 font-semibold text-sv-charcoal">Package</th>
                    <th className="p-4 font-semibold text-sv-charcoal">Price</th>
                    <th className="p-4 font-semibold text-sv-charcoal">What is included</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={row[0]} className="border-b border-sv-border last:border-0">
                      <td className="p-4 font-medium text-sv-charcoal">{row[0]}</td>
                      <td className="p-4 font-semibold text-sv-orange">{row[1]}</td>
                      <td className="p-4 text-sv-text">{row[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-5 leading-relaxed text-sv-text">
              Every package includes photos delivered within 2 days after the event for selection
              and the album within 15 days after selection. Full details are on the{" "}
              <Link href="/packages" className="font-semibold text-sv-orange hover:underline">
                packages page
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-sv-cream py-16 sm:py-24">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <Reveal>
            <h2 className="font-display text-4xl text-sv-charcoal sm:text-5xl">
              What bigger Chennai studios charge, <em className="italic text-sv-orange">from public listings</em>
            </h2>
            <p className="mt-5 leading-relaxed text-sv-text">
              Based on public listings and published package pages we checked, well-known Chennai
              wedding studios commonly list two-day coverage around ₹85,000 to ₹1,65,000, and
              premium candid teams go higher, with albums, films and reels often added separately.
              Those studios have bigger teams and bigger portfolios, and for some couples that is
              worth paying for. We say that honestly.
            </p>
            <p className="mt-4 leading-relaxed text-sv-text">
              SV Studios is smaller. We are based in Paruthipattu, Avadi, shooting since 2017,
              rated 4.8 out of 5 from 37 Google reviews, with limited public portfolio because we
              respect client privacy. What we offer instead is a printed price, one team
              responsible for photo and video, and delivery in days: photos in 2 days, album in 15
              days after selection. Classic at ₹46,500 is our best price for two sessions, and we
              never compromise on quality to go below it.
            </p>
            <p className="mt-4 leading-relaxed text-sv-text">
              If you are comparing specific studios, our comparison pages explain the trade-offs
              plainly, including where the bigger studio is stronger. Start with{" "}
              <Link href="/wedding-photography-chennai" className="font-semibold text-sv-orange hover:underline">
                wedding photography in Chennai
              </Link>{" "}
              and{" "}
              <Link href="/candid-wedding-photography-chennai" className="font-semibold text-sv-orange hover:underline">
                candid wedding photography in Chennai
              </Link>
              , then decide with real numbers in front of you.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-sv-beige py-16 sm:py-24">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <Reveal>
            <h2 className="font-display text-4xl text-sv-charcoal sm:text-5xl">
              What pushes a wedding photography quote <em className="italic text-sv-orange">up or down</em>
            </h2>
            <p className="mt-5 leading-relaxed text-sv-text">
              Sessions come first. A morning muhurtham plus evening reception is two sessions, and
              an engagement on a separate day adds another. Team size comes next: candid coverage
              means extra photographers and videographers working at the same time as the
              traditional team. Then deliverables: printed album quality, edited film, teaser,
              reels, drone and pre-wedding shoot each add real work.
            </p>
            <p className="mt-4 leading-relaxed text-sv-text">
              The cheapest quote is often cheap because something is missing: no video, no album,
              one person doing photo and video, or delivery with no committed date. Before paying
              advance to any studio in Chennai, get five answers in writing: sessions and hours,
              team size, when you see photos, when the album arrives after selection, and backup
              plan if a camera or person fails on the day.
            </p>
            <p className="mt-4 leading-relaxed text-sv-text">
              We cover weddings across Chennai from Avadi, including Ambattur, Poonamallee, Porur
              and Anna Nagar, and across all of Tamil Nadu. Travel terms outside Chennai are
              confirmed at booking, before advance, so the price you agree is the price you pay.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-sv-cream py-16 sm:py-24">
        <div className="mx-auto grid max-w-[1320px] gap-12 px-5 sm:px-8 lg:grid-cols-2">
          <Reveal>
            <h2 className="font-display text-4xl text-sv-charcoal sm:text-5xl">
              Check your date, <em className="italic text-sv-orange">get an exact quote</em>
            </h2>
            <p className="mt-5 leading-relaxed text-sv-text">
              Send your date and venue on WhatsApp to 88387 52277. We confirm availability first,
              then the package that fits your sessions and the advance that blocks the date. Jan
              to Mar muhurtham dates fill early, so checking costs one message.
            </p>
            <div className="mt-8">
              <WhatsAppCta />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-[24px] border border-sv-border bg-white p-8">
              <h3 className="font-display text-3xl text-sv-charcoal">At a glance</h3>
              <div className="mt-6">
                <FeatureList
                  features={[
                    "Single session from ₹13,500",
                    "Classic two sessions ₹46,500 — photo, video, album",
                    "Premium candid + drone ₹1,05,000 for two sessions",
                    "Photos in 2 days, album in 15 days after selection",
                    "Since 2017, rated 4.8 from 37 Google reviews",
                    "Avadi, Chennai base — covering all Tamil Nadu",
                  ]}
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <FaqSection items={faqs} />
      <InternalLinks />
    </SeoPageShell>
  );
}
