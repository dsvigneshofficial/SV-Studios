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
  title: "Wedding Photography Across Tamil Nadu | SV Studios — Classic ₹46,500",
  description:
    "SV Studios covers weddings across Tamil Nadu from our Avadi, Chennai base — Madurai, Coimbatore, Trichy, Salem, Thanjavur and more. Classic two-session photo + video + album ₹46,500. Photos in 2 days, album in 15 days. Since 2017, rated 4.8 from 37 Google reviews.",
  keywords: [
    "wedding photography Tamil Nadu",
    "wedding photographer Madurai",
    "wedding photographer Coimbatore",
    "wedding photographer Trichy",
    "destination wedding photography Tamil Nadu",
    "Tamil wedding photography price",
  ],
  alternates: { canonical: "/wedding-photography-tamil-nadu" },
  openGraph: {
    title: "Wedding Photography Across Tamil Nadu | SV Studios — Classic ₹46,500",
    description:
      "Weddings covered across Tamil Nadu from our Avadi, Chennai base. Classic ₹46,500 for two sessions, photos in 2 days, album in 15 days after selection.",
    url: "https://www.svstudios.co.in/wedding-photography-tamil-nadu",
    type: "website",
  },
};

const faqs: FaqItem[] = [
  {
    question: "Do you cover weddings outside Chennai?",
    answer:
      "Yes. Our office is in Paruthipattu, Avadi, Chennai, and our service area is all of Tamil Nadu. We regularly shoot nearby in Avadi, Chennai, Poonamallee and Porur, and we travel across the state for booked weddings — Madurai, Coimbatore, Trichy, Salem, Tirunelveli, Thanjavur, Kanchipuram, Vellore and nearby Pondicherry included.",
  },
  {
    question: "How much does wedding photography cost in Tamil Nadu with SV Studios?",
    answer:
      "Two sessions start at ₹27,500 for Essential with traditional photography and album. Classic, our most booked package, is ₹46,500 for two sessions with photo, video, edited files and album. Premium with candid and drone is ₹1,05,000, Luxury is ₹1,35,000 and Royal is ₹1,65,000. Single session packages start at ₹13,500.",
  },
  {
    question: "What about travel and stay for outstation weddings?",
    answer:
      "Travel and stay terms depend on the venue and dates, so they are confirmed clearly at booking, before any advance is paid. Send your venue and date on WhatsApp to 88387 52277 and we will tell you the full terms plainly, with no surprises later.",
  },
  {
    question: "How fast will we get our photos and album if the wedding is outstation?",
    answer:
      "The same timeline as a Chennai wedding: photos within 2 days after the event for selection, and the album within 15 days after you give us your selection. Edited files are delivered online, so distance does not slow anything down.",
  },
  {
    question: "How do we book a date in Madurai, Coimbatore or another city?",
    answer:
      "Send your date and venue on WhatsApp to 88387 52277. We confirm availability first, then the package, travel terms and advance. Your date is blocked only after the advance, so popular muhurtham dates are worth checking early.",
  },
];

export default function WeddingPhotographyTamilNaduPage() {
  return (
    <SeoPageShell>
      <BreadcrumbSchema name="Wedding photography across Tamil Nadu" path="/wedding-photography-tamil-nadu" />
      <PageHero
        eyebrow="Wedding photography in Tamil Nadu"
        title={<>Wedding photography across <em className="italic text-sv-orange">Tamil Nadu</em></>}
        intro="SV Studios is based in Paruthipattu, Avadi, Chennai — but Chennai is our base, not our boundary. We cover weddings across Tamil Nadu: Madurai, Coimbatore, Trichy, Salem, Tirunelveli, Thanjavur, Kanchipuram, Vellore and nearby Pondicherry. Our most booked package, Classic, is ₹46,500 for two sessions with traditional photography, traditional videography, edited photos and video, and a standard album. The price is printed here, and it is the same price we quote on WhatsApp, wherever in Tamil Nadu your wedding is."
      />
      <QuickAnswer text="SV Studios covers weddings across Tamil Nadu from its base in Avadi, Chennai, operating since 2017 and rated 4.8 out of 5 from 37 Google reviews. Nearby areas are Avadi, Chennai, Poonamallee and Porur; the team also travels to Madurai, Coimbatore, Trichy, Salem, Tirunelveli, Thanjavur, Kanchipuram, Vellore and Pondicherry. Classic is ₹46,500 for two sessions with photo, video and album. Photos in 2 days, album in 15 days after selection. Travel terms are confirmed at booking. WhatsApp +91 88387 52277 to check your date." />

      <section className="bg-sv-beige py-16 sm:py-24">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <Reveal>
            <h2 className="font-display text-4xl text-sv-charcoal sm:text-5xl">
              One team, <em className="italic text-sv-orange">the whole state</em>
            </h2>
            <p className="mt-5 leading-relaxed text-sv-text">
              Many couples book us in Chennai and then hold the wedding in their home town — a muhurtham in Madurai, a reception in Coimbatore, a temple wedding near Thanjavur. Others find us from the other direction: the family is in Trichy or Salem and wants a Chennai team with clear prices and fast delivery. Either way, the arrangement is the same. You tell us the date and venue, we confirm availability and travel terms at booking, and the same SV Studios team that quoted you is the team that shows up.
            </p>
            <p className="mt-4 leading-relaxed text-sv-text">
              That matters more than it sounds. With local freelancers arranged at the last minute, nobody owns the delivery. With us, one team handles photography and videography together, plans positions before the muhurtham starts, and stays responsible until your album is in your hands. Since 2017 we have covered Tamil Hindu weddings, Christian weddings, Muslim nikahs and simple registered celebrations followed by a reception, and each one runs on a different clock. A Brahmin muhurtham can finish before breakfast; a Madurai evening reception can run past midnight. We plan for the wedding you are actually having.
            </p>
            <p className="mt-4 leading-relaxed text-sv-text">
              Our nearby areas — Avadi, Chennai, Poonamallee, Porur, Ambattur and Anna Nagar — are where we shoot most weekends. But if your hall is in Kanchipuram or Vellore, or your family home is in Tirunelveli, do not assume we will say no. Send the location and ask. The answer is usually yes, with travel terms stated clearly before you pay anything.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-sv-cream py-16 sm:py-24">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <Reveal>
            <h2 className="font-display text-4xl text-sv-charcoal sm:text-5xl">
              City weddings and <em className="italic text-sv-orange">destination weddings</em>
            </h2>
            <p className="mt-5 leading-relaxed text-sv-text">
              A wedding in Coimbatore or Madurai is not a smaller version of a Chennai wedding. The halls are different, the light is different, and family groups are often bigger because everyone lives nearby. Traditional photography earns its place here: every ritual in order, every relative photographed with the couple, nobody missed. That is the backbone of our Classic package at ₹46,500 for two sessions, and it is what most families open the album to see years later.
            </p>
            <p className="mt-4 leading-relaxed text-sv-text">
              Destination-style weddings — a resort near Pondicherry, a heritage property in Thanjavur, a hill venue above Salem — ask for the other half of coverage. Candid photography catches your mother adjusting your saree and your friends laughing through the garland exchange. Premium at ₹1,05,000 adds candid photo and video plus drone coverage where the venue allows it. Luxury at ₹1,35,000 adds a pre-wedding shoot, highlight film and two reels, and Royal at ₹1,65,000 goes further with a pre-wedding song shoot, teaser, save-the-date, four reels and two premium albums. Luxury and Royal also include a ₹15,000 MakeMyTrip honeymoon voucher.
            </p>
            <p className="mt-4 leading-relaxed text-sv-text">
              Whichever city you choose, tell us the venue name and timing on WhatsApp. We will tell you plainly how many sessions you need instead of selling you the biggest package by default. A single-session engagement in Trichy starts at ₹13,500; a two-session wedding with morning muhurtham and evening reception is where Classic fits.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-sv-beige py-16 sm:py-24">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <Reveal>
            <h2 className="font-display text-4xl text-sv-charcoal sm:text-5xl">
              Delivery in days, <em className="italic text-sv-orange">wherever you marry</em>
            </h2>
            <p className="mt-5 leading-relaxed text-sv-text">
              The complaint we hear most about wedding studios is not photo quality. It is waiting — paying in full, then chasing the studio for months to see your own wedding photos. Our timeline is fixed before you book and does not change with distance: photos within 2 days after the event, sent to you for selection, and the album delivered within 15 days after you give us that selection. The edited video comes online, ready to download and share with family in any city.
            </p>
            <p className="mt-4 leading-relaxed text-sv-text">
              Fast delivery is possible because editing is planned, not postponed. Cards are backed up the same night, shortlisting happens while the day is fresh, and selection stays simple — you choose favourites, not sort through thousands of duplicates. Couples rate SV Studios 4.8 out of 5 from 37 Google reviews. We will not pretend that is a thousand reviews; it is 37 real families, and most mention the same two things: a calm team on the day, and delivery when promised.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-sv-cream py-16 sm:py-24">
        <div className="mx-auto grid max-w-[1320px] gap-12 px-5 sm:px-8 lg:grid-cols-2">
          <Reveal>
            <h2 className="font-display text-4xl text-sv-charcoal sm:text-5xl">
              Price, <em className="italic text-sv-orange">said plainly</em>
            </h2>
            <p className="mt-5 leading-relaxed text-sv-text">
              Classic at ₹46,500 is our best price for two sessions with photo, video and album, and we never compromise on quality to go lower. If your budget is smaller, Essential at ₹27,500 or a single session from ₹13,500 will serve you better than a discounted package with corners cut. Travel and stay terms for outstation venues are confirmed at booking, clearly, before any advance.
            </p>
            <p className="mt-4 leading-relaxed text-sv-text">
              Send your date and venue on WhatsApp to 88387 52277. We confirm availability first, then the package and advance. No advance, no date block, so nobody is left guessing. Jan to Mar muhurtham dates fill early across Tamil Nadu, so checking your date costs you one message.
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
                    "Classic ₹46,500: photo + video + album, 2 sessions",
                    "Essential two sessions from ₹27,500",
                    "Premium ₹1,05,000 with candid and drone",
                    "Photos in 2 days, album in 15 days after selection",
                    "Since 2017, rated 4.8 from 37 Google reviews",
                    "Based in Avadi, Chennai — covering all of Tamil Nadu",
                  ]}
                />
              </div>
              <p className="mt-6 text-sm leading-relaxed text-sv-muted">
                Full details are on the{" "}
                <Link href="/packages" className="font-semibold text-sv-orange hover:underline">
                  packages page
                </Link>
                . Chennai couples can also see our{" "}
                <Link href="/wedding-photography-chennai" className="font-semibold text-sv-orange hover:underline">
                  Chennai wedding photography page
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
