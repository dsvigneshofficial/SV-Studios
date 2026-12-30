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
  title: "Wedding Videography in Chennai | SV Studios Avadi",
  description:
    "Wedding videography in Chennai by SV Studios, Avadi. Traditional video with photo and album: two-session Classic \u20b946,500. Edited video, photos in 2 days, album in 15 days after selection.",
  keywords: [
    "wedding videography in Chennai",
    "wedding videographer Chennai",
    "marriage video coverage Avadi",
    "wedding video package price Chennai",
  ],
  alternates: { canonical: "/wedding-videography-chennai" },
  openGraph: {
    title: "Wedding Videography in Chennai | SV Studios",
    description:
      "Wedding videography in Chennai by SV Studios, Avadi. Traditional video with photo and album: two-session Classic \u20b946,500. Edited video, photos in 2 days, album in 15 days after selection.",
    url: "https://www.svstudios.co.in/wedding-videography-chennai",
    type: "website",
  },
};

const faqs: FaqItem[] = [
  {
    question: "How much does wedding videography cost in Chennai?",
    answer:
      "With SV Studios, videography comes inside our packages. Two sessions start at \u20b927,500, and Classic with photo, video and album for both sessions is \u20b946,500. Premium with candid and drone is \u20b91,05,000. Send your date on WhatsApp for exact availability.",
  },
  {
    question: "Do you shoot video without photography?",
    answer:
      "Most couples take photo and video together because one team gives a cleaner result. If you truly need video alone, message us your date and venue on WhatsApp and we will tell you honestly what we can do.",
  },
  {
    question: "When do we get the edited wedding video?",
    answer:
      "The edited video is delivered online after the event along with your photo selection process. Photos come within 2 days for selection, and the album follows within 15 days after selection.",
  },
  {
    question: "Which areas in Chennai do you cover for videography?",
    answer:
      "We are based in Avadi and regularly cover Ambattur, Thirumullaivoyal, Pattabiram, Poonamallee, Anna Nagar and weddings across Chennai.",
  },
  {
    question: "Is drone coverage included in the video?",
    answer:
      "Drone is included in Premium and above packages. In Classic, ask us on WhatsApp and we will confirm whether drone can be added for your venue and date.",
  },
];

export default function WeddingVideographyChennaiPage() {
  return (
    <SeoPageShell>
      <BreadcrumbSchema name="Wedding Videography in Chennai" path="/wedding-videography-chennai" />
      <PageHero
        eyebrow="Wedding videography in Chennai"
        title={
          <>
            Wedding videography in 
            <em className="italic text-sv-orange">Chennai</em>
          </>
        }
        intro="Photos freeze the day. Video brings back the sounds: the nadaswaram, your father's speech, the laughter during the garland exchange. SV Studios shoots traditional wedding video across Chennai from our base in Avadi, and most couples take it together with photography and album in our Classic package at \u20b946,500 for two sessions."
      />

      <section className="bg-sv-beige py-16 sm:py-24">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <Reveal>
            <h2 className="font-display text-4xl text-sv-charcoal sm:text-5xl">
              What our video team <em className="italic text-sv-orange">actually covers</em>
            </h2>
              <p className="mt-5 leading-relaxed text-sv-text">
                A wedding video has to hold the full story, not just the stage. Our team covers the rituals in order, the couple's entry, garland exchange, thaali tying, family blessings, and the reception moments your guests will want to watch again. We plan camera positions before the muhurtham so nothing important is blocked by the crowd, and we record clean audio for speeches and important announcements instead of relying only on the hall speakers.
              </p>
              <p className="mt-4 leading-relaxed text-sv-text">
                Because the same SV Studios team handles photo and video, we do not fight each other for space on stage. The photographer and videographer know each other's angles. That sounds small, but it is the difference between a clean film and a video full of another camera walking through the frame. Couples across Avadi, Ambattur, Pattabiram, Thirumullaivoyal and Poonamallee book us for exactly this one-team setup.
              </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-sv-cream py-16 sm:py-24">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <Reveal>
            <h2 className="font-display text-4xl text-sv-charcoal sm:text-5xl">
              Traditional video, edited <em className="italic text-sv-orange">like a film</em>
            </h2>
              <p className="mt-5 leading-relaxed text-sv-text">
                Traditional coverage means nothing is missed: every ritual, every important guest, the full sequence your parents will ask for. Editing is where it becomes watchable. We cut the waiting time, keep the reactions, balance the colours between the hall lighting and the stage, and deliver an edited video you can share with family on WhatsApp or watch on your TV at home.
              </p>
              <p className="mt-4 leading-relaxed text-sv-text">
                In Premium and above packages, candid coverage and drone shots are added, so the film also gets the in-between moments and aerial views of your venue. If you only need the honest full coverage with good editing, Classic at ₹46,500 for two sessions already includes traditional videography along with photography and album. See the full comparison on our packages page before you decide.
              </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-sv-beige py-16 sm:py-24">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <Reveal>
            <h2 className="font-display text-4xl text-sv-charcoal sm:text-5xl">
              Delivery without <em className="italic text-sv-orange">the chase</em>
            </h2>
              <p className="mt-5 leading-relaxed text-sv-text">
                The most common complaint about wedding studios is not quality, it is waiting. Our timeline is fixed and said upfront: your photos reach you within 2 days after the event for selection, and your album is delivered within 15 days after you give us the selection. The edited video is delivered online so you can download and share it without visiting the studio again and again.
              </p>
              <p className="mt-4 leading-relaxed text-sv-text">
                We are based in Paruthipattu, Avadi, and cover weddings across Chennai. If your venue is outside the city, send the location on WhatsApp and we will tell you straight whether we can cover it and what travel costs. Couples rate us 4.8 on Google reviews, mostly for this simple thing: we deliver when we said we would.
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
              We do not sell video as a confusing add-on list. Two-session packages start at ₹27,500, and Classic at ₹46,500 includes traditional photography, traditional videography, edited photos and video, and a standard album for both sessions. Single session packages start at ₹13,500. That is the real price, printed here, the same price we quote on WhatsApp.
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
                    "Traditional wedding videography, 2 sessions in Classic",
                    "Edited wedding video delivered online",
                    "Photography and album included in Classic \u20b946,500",
                    "Candid video and drone in Premium and above",
                    "Photos in 2 days, album in 15 days after selection",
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
