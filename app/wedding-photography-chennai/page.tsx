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
  title: "Wedding Photography in Chennai | SV Studios Avadi — Classic ₹46,500",
  description:
    "Wedding photography in Chennai by SV Studios, Avadi since 2017. Two-session Classic photo + video + album ₹46,500. Photos in 2 days, album in 15 days after selection. Rated 4.8 from 37 Google reviews.",
  keywords: [
    "wedding photography in Chennai",
    "wedding photographer Chennai",
    "best wedding photographers in Chennai",
    "marriage photography Chennai price",
    "wedding photography packages Chennai",
  ],
  alternates: { canonical: "/wedding-photography-chennai" },
  openGraph: {
    title: "Wedding Photography in Chennai | SV Studios Avadi — Classic ₹46,500",
    description:
      "Wedding photography in Chennai by SV Studios, Avadi since 2017. Two-session Classic photo + video + album ₹46,500. Photos in 2 days, album in 15 days after selection. Rated 4.8 from 37 Google reviews.",
    url: "https://www.svstudios.co.in/wedding-photography-chennai",
    type: "website",
  },
};

const faqs: FaqItem[] = [
  {
    question: "How much does wedding photography cost in Chennai with SV Studios?",
    answer:
      "Two sessions start at ₹27,500 for Essential with traditional photography and album. Classic, our most booked package, is ₹46,500 for two sessions with photo, video, edited files and album. Premium with candid and drone is ₹1,05,000, Luxury is ₹1,35,000 and Royal is ₹1,65,000. Single session packages start at ₹13,500.",
  },
  {
    question: "Which areas of Chennai do you cover?",
    answer:
      "We are based in Avadi and regularly cover Ambattur, Thirumullaivoyal, Pattabiram, Poonamallee, Porur and Anna Nagar, along with weddings across Chennai. Our service area is all of Tamil Nadu, so if your venue is in Madurai, Coimbatore, Trichy or anywhere else in the state, send the location on WhatsApp and travel terms are confirmed at booking.",
  },
  {
    question: "How fast will we get our photos and album?",
    answer:
      "Your photos reach you within 2 days after the event for selection. Once you give us your selection, the album is delivered within 15 days. The edited video is delivered online, so you do not need to visit the studio to collect files.",
  },
  {
    question: "Do you shoot both traditional and candid wedding photography?",
    answer:
      "Yes. Classic covers traditional photography and videography, which records every ritual and guest properly. Premium and above add candid photo and video for the unposed moments, plus drone coverage where the venue allows it.",
  },
  {
    question: "How do we book our wedding date?",
    answer:
      "Send your date and venue on WhatsApp to 88387 52277. We confirm availability first, then the package and advance. Your date is blocked only after the advance, so please do not wait if your muhurtham date is a popular one.",
  },
];

export default function WeddingPhotographyChennaiPage() {
  return (
    <SeoPageShell>
      <BreadcrumbSchema name="Wedding photography in Chennai" path="/wedding-photography-chennai" />
      <PageHero
        eyebrow="Wedding photography in Chennai"
        title={<>Wedding photography in <em className="italic text-sv-orange">Chennai</em></>}
        intro="If you are searching for wedding photography in Chennai, you have probably seen two kinds of quotes: very high prices with everything added separately, or a low price that grows once you ask about video and album. SV Studios works differently. We are based in Paruthipattu, Avadi, we have been shooting weddings since 2017, and our most booked package, Classic, is ₹46,500 for two sessions with traditional photography, traditional videography, edited photos and video, and a standard album. That price is printed here, and it is the same price we quote on WhatsApp."
      />
      <QuickAnswer text="SV Studios is a wedding photography and videography studio in Avadi, Chennai, operating since 2017 and rated 4.8 out of 5 from 37 Google reviews. Two-session wedding packages start at ₹27,500. Classic at ₹46,500 covers traditional photography and videography for two sessions with edited photos, edited video and a standard album. Premium with candid coverage and drone is ₹1,05,000. Photos are delivered within 2 days after the event for selection, and the album within 15 days after selection. WhatsApp +91 88387 52277 to check your date." />

      <section className="bg-sv-beige py-16 sm:py-24">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <Reveal>
            <h2 className="font-display text-4xl text-sv-charcoal sm:text-5xl">
              A Chennai wedding needs <em className="italic text-sv-orange">two kinds of coverage</em>
            </h2>
              <p className="mt-5 leading-relaxed text-sv-text">
                Most Chennai weddings run over two sessions: the muhurtham in the morning and the reception in the evening, or an engagement and wedding on separate days. Traditional photography exists for a reason. Your parents want every ritual recorded in order, every relative photographed with the couple, and nothing important missed because the photographer was chasing an artistic shot. That is the backbone of our Classic package, and it is what most families actually open the album to see, years later.
              </p>
              <p className="mt-4 leading-relaxed text-sv-text">
                Candid photography does the other half. It catches your mother adjusting your saree, your friends laughing during the garland exchange, the look on the groom's face when he first sees the bride. Couples who want both take Premium at ₹1,05,000, which adds candid photo and video and drone coverage to the full traditional team. If budget matters more, Classic at ₹46,500 still gives you complete, honest coverage of both sessions without cutting corners on the album or the edited video.
              </p>
              <p className="mt-4 leading-relaxed text-sv-text">
                Because one SV Studios team handles photo and video together, we plan our positions before the muhurtham starts. The photographer and videographer are not blocking each other on stage, and nobody walks through the middle of your thaali moment holding a camera. It sounds like a small thing until you watch a wedding video ruined by exactly that.
              </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-sv-cream py-16 sm:py-24">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <Reveal>
            <h2 className="font-display text-4xl text-sv-charcoal sm:text-5xl">
              Based in Avadi, <em className="italic text-sv-orange">shooting across Tamil Nadu</em>
            </h2>
              <p className="mt-5 leading-relaxed text-sv-text">
                Our studio is at Tower-K, Mahindra Happinest, Paruthipattu, Avadi. From there we cover Ambattur, Thirumullaivoyal, Pattabiram and Poonamallee almost every wedding season, and we travel into Anna Nagar and the rest of Chennai for booked dates. Chennai is our base, not our boundary: we cover weddings across Tamil Nadu, from Kanchipuram and Vellore to Madurai, Coimbatore, Trichy, Salem, Thanjavur and Tirunelveli, with travel terms confirmed at booking. Being local matters in a practical way: we know the halls, we know how the light falls in them at 7 in the morning, and we reach on time even when Chennai traffic does what Chennai traffic does.
              </p>
              <p className="mt-4 leading-relaxed text-sv-text">
                Since 2017 we have covered Tamil Hindu weddings, Christian weddings, Muslim nikahs and simple registered celebrations followed by a reception. Each one runs differently. A Brahmin muhurtham can be over before breakfast, a Christian wedding needs quiet coverage inside the church, and a reception is mostly about family groups and stage portraits done fast so guests are not kept waiting. Tell us your venue and timing on WhatsApp and we will tell you plainly how many sessions you need, instead of selling you the biggest package by default.
              </p>
              <p className="mt-4 leading-relaxed text-sv-text">
                Couples rate SV Studios 4.8 out of 5 from 37 Google reviews. We will not pretend that is a thousand reviews. It is 37 real families who took the time to write, and most of them mention the same two things: the team was calm on the day, and the delivery came when promised.
              </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-sv-beige py-16 sm:py-24">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <Reveal>
            <h2 className="font-display text-4xl text-sv-charcoal sm:text-5xl">
              Delivery in days, <em className="italic text-sv-orange">not months</em>
            </h2>
              <p className="mt-5 leading-relaxed text-sv-text">
                The complaint we hear most about wedding studios in Chennai is not about photo quality. It is about waiting. Couples pay in full, then chase the studio for months to see their own wedding photos. Our timeline is fixed before you book: photos within 2 days after the event, sent to you for selection, and the album delivered within 15 days after you give us that selection. The edited video comes online, ready to download and share with family.
              </p>
              <p className="mt-4 leading-relaxed text-sv-text">
                Fast delivery is possible because editing is planned, not postponed. We back up cards the same night, shortlist while the day is still fresh in our minds, and keep the selection process simple so you are choosing favourites, not sorting through thousands of duplicates. If you take a week to select, the 15 days starts from your selection, and we say that clearly instead of blaming you later.
              </p>
              <p className="mt-4 leading-relaxed text-sv-text">
                This also helps your family. Relatives who travelled for the wedding get to see photos while the event is still being talked about, not half a year later. And if anything needs a correction, a name spelling on the album cover or a frame you want swapped, we are still in touch and it gets fixed quickly.
              </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-sv-cream py-16 sm:py-24">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <Reveal>
            <h2 className="font-display text-4xl text-sv-charcoal sm:text-5xl">
              Choosing the right package <em className="italic text-sv-orange">without the confusion</em>
            </h2>
              <p className="mt-5 leading-relaxed text-sv-text">
                Start with sessions, not features. One session suits an engagement, a small reception or a single morning wedding. Our single session packages are Essential at ₹13,500, Classic at ₹22,000 with photo and video, and Premium at ₹59,500 with candid and drone. If your wedding has a morning muhurtham and an evening reception, you need two sessions, and that is where most couples land.
              </p>
              <p className="mt-4 leading-relaxed text-sv-text">
                For two sessions, Essential is ₹27,500 with traditional photography and album. Classic at ₹46,500 adds traditional videography and the edited video, which is why it is our most booked package. Premium at ₹1,05,000 adds candid photo and video, drone and a premium album. Luxury at ₹1,35,000 includes a pre-wedding shoot, highlight film and two reels, and Royal at ₹1,65,000 goes further with a pre-wedding song shoot, teaser, save-the-date, four reels and two premium albums. Luxury and Royal also include a ₹15,000 MakeMyTrip honeymoon voucher.
              </p>
              <p className="mt-4 leading-relaxed text-sv-text">
                Compare the full list on our packages page, and look at candid examples on the candid wedding photography page if that style matters to you. If you are near us, the Avadi, Ambattur, Pattabiram, Thirumullaivoyal, Poonamallee and Anna Nagar pages explain local coverage. Then send one WhatsApp message with your date. We reply with availability and the exact package we recommend for your event, nothing more.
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
              Classic at ₹46,500 is our best price for two sessions with photo, video and album, and we never compromise on quality to go lower. If your budget is smaller, Essential at ₹27,500 or a single session from ₹13,500 will serve you better than a discounted package with corners cut. We would rather tell you that honestly before booking than disappoint you after.
            </p>
            <p className="mt-4 leading-relaxed text-sv-text">
              Send your date and venue on WhatsApp to 88387 52277. We confirm availability first, then the package and advance. No advance, no date block, so nobody is left guessing. Jan to Mar muhurtham dates fill early, so checking your date costs you one message.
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
                    "Based in Avadi, Chennai — covering weddings across Tamil Nadu",
                  ]}
                />
              </div>
              <p className="mt-6 text-sm leading-relaxed text-sv-muted">
                Full details are on the {" "}
                <Link href="/packages" className="font-semibold text-sv-orange hover:underline">
                  packages page
                </Link>
                . Based in Paruthipattu, Avadi, Chennai, covering weddings across Tamil Nadu.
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
