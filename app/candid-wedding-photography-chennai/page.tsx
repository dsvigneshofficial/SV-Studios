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
  {
    question: "What is the difference between candid and traditional wedding photography?",
    answer:
      "Traditional photography records the ceremony in order: rituals, stage moments and family group photos, with people looking at the camera. Candid photography catches real reactions without posing: your mother adjusting your saree, friends laughing during the garland exchange. With SV Studios in Chennai you do not choose one or the other. Premium and above include both teams in one booking.",
  },
  {
    question: "Why do candid packages cost more than Classic at ₹46,500?",
    answer:
      "Classic at ₹46,500 covers traditional photo and video for two sessions with album. Candid needs additional photographers and videographers working at the same time as the traditional team, plus more editing. That is why Premium with candid, drone and a premium album is ₹59,500 for a single session and ₹1,05,000 for two sessions. Bigger Chennai candid studios publicly list ₹85,000 to ₹1,65,000 and above for two-day coverage.",
  },
  {
    question: "How fast do we get candid photos and the album?",
    answer:
      "The same timeline as every SV Studios package: photos within 2 days after the event for selection, and the album within 15 days after you give us your selection. Edited video is delivered online. You are not waiting months to see your own wedding.",
  },
  {
    question: "Which areas do you cover for candid wedding photography?",
    answer:
      "We are based in Paruthipattu, Avadi, and cover candid weddings across Chennai, including Ambattur, Poonamallee, Porur and Anna Nagar, and across all of Tamil Nadu. Send your date and venue on WhatsApp to 88387 52277 and travel terms are confirmed at booking.",
  },
];

export default function CandidWeddingPhotographyChennaiPage() {
  return (
    <SeoPageShell>
      <BreadcrumbSchema name="Candid wedding photography in Chennai" path="/candid-wedding-photography-chennai" />
      <PageHero
        eyebrow="Candid wedding photography, Chennai"
        title={
          <>
            Candid wedding photography in Chennai,{" "}
            <em className="italic text-sv-orange">without the stiff poses</em>
          </>
        }
        intro="The best photo from your wedding will not be the one where everyone stood straight and smiled at the camera. It will be your father wiping his eyes, or your friends losing it during the games. That is what our candid team shoots, across Chennai, from our base in Avadi."
      />
      <QuickAnswer text="SV Studios, based in Avadi, Chennai, provides candid wedding photography and videography together with traditional coverage, so family group photos and unposed moments are both covered. Candid is included in Premium at ₹59,500 for a single session and ₹1,05,000 for two sessions, with drone coverage and a premium album. The studio is rated 4.8 out of 5 from 37 Google reviews; photos are delivered in 2 days and the album in 15 days after selection." />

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


      <section className="bg-sv-cream py-16 sm:py-24">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <Reveal>
            <h2 className="font-display text-4xl text-sv-charcoal sm:text-5xl">
              What candid wedding photography in Chennai <em className="italic text-sv-orange">really means</em>
            </h2>
              <p className="mt-5 leading-relaxed text-sv-text">
                Candid does not mean random photos taken from far away. A good candid wedding photographer in Chennai knows the ceremony well enough to be standing in the right place before the moment happens: the groom seeing the bride, the mother holding back tears during kanyadanam, friends lifting the couple during garland exchange. Those seconds do not repeat, and nobody poses for them.
              </p>
              <p className="mt-4 leading-relaxed text-sv-text">
                That is why our candid team works alongside the traditional team, not instead of it. While traditional photography records every ritual and family group properly, candid photographers and videographers move quietly and catch the day as it actually felt. Since 2017, from our base in Avadi, we have shot Tamil Hindu, Brahmin, Christian and Muslim weddings this way, and couples rate SV Studios 4.8 out of 5 from 37 Google reviews.
              </p>
              <p className="mt-4 leading-relaxed text-sv-text">
                If you are camera-shy, candid is made for you. You talk to your family, you laugh, you cry a little. We do not stop the ceremony to arrange poses, and we do not ask you to repeat a ritual for the camera.
              </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-sv-beige py-16 sm:py-24">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <Reveal>
            <h2 className="font-display text-4xl text-sv-charcoal sm:text-5xl">
              Candid prices in Chennai, <em className="italic text-sv-orange">said plainly</em>
            </h2>
              <p className="mt-5 leading-relaxed text-sv-text">
                Public listings for well-known Chennai candid studios commonly start around ₹85,000 and go to ₹1,65,000 or more for two-day coverage, before albums and films are added. Our Premium package is ₹59,500 for a single session and ₹1,05,000 for two sessions, including candid photography, candid videography, traditional coverage, drone where the venue allows it, and a premium album. Luxury at ₹1,35,000 adds a pre-wedding shoot, highlight film and two reels. Royal at ₹1,65,000 adds a pre-wedding song shoot, teaser, save-the-date, four reels and two premium albums, with a ₹15,000 MakeMyTrip honeymoon voucher included in Luxury and Royal.
              </p>
              <p className="mt-4 leading-relaxed text-sv-text">
                If candid is beyond your budget, do not stretch for it. Our Classic package at ₹46,500 for two sessions with traditional photo, video and album is our best price, and we never compromise on quality to go lower. Many couples book Classic for the wedding and add candid only where it matters most. Compare everything in our <Link href="/wedding-photography-cost-chennai" className="font-semibold text-sv-orange hover:underline">Chennai wedding photography cost guide</Link> and on the <Link href="/packages" className="font-semibold text-sv-orange hover:underline">packages page</Link>.
              </p>
              <p className="mt-4 leading-relaxed text-sv-text">
                Photos reach you within 2 days after the event for selection, and the album within 15 days after selection. That timeline applies to candid packages too. Waiting months for photos is the most common complaint about big studios, and it is the first thing we fixed.
              </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-sv-cream py-16 sm:py-24">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <Reveal>
            <h2 className="font-display text-4xl text-sv-charcoal sm:text-5xl">
              How we shoot a candid wedding day <em className="italic text-sv-orange">without disturbing it</em>
            </h2>
              <p className="mt-5 leading-relaxed text-sv-text">
                Before the wedding we ask about your ceremony, timings and the people who matter most. On the day, positions are planned: traditional team on stage, candid team where reactions will happen, videographers where they will not block each other or walk through your thaali moment. One team, one plan, no competing vendors.
              </p>
              <p className="mt-4 leading-relaxed text-sv-text">
                During the muhurtham we stay quiet and out of the priest’s way. During reception, candid coverage catches guests arriving, friends meeting after years, and the couple finally relaxing. Family group photos still happen, quickly and in order, so elders are not kept waiting.
              </p>
              <p className="mt-4 leading-relaxed text-sv-text">
                We cover candid weddings across Chennai from Avadi, including Ambattur, Thirumullaivoyal, Pattabiram, Poonamallee, Porur and Anna Nagar, and weddings across all of Tamil Nadu. Send your date and venue on WhatsApp to 88387 52277. We confirm availability first, then the package and advance. No advance, no date block.
              </p>
          </Reveal>
        </div>
      </section>

      <FaqSection items={faqs} />
      <InternalLinks />
    </SeoPageShell>
  );
}
