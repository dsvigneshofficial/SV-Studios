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
  title: "Pre-Wedding Shoot in Chennai | SV Studios Avadi",
  description:
    "Pre-wedding shoot in Chennai by SV Studios, Avadi. Included in Luxury and Royal wedding packages, or ask on WhatsApp. Relaxed outdoor couple shoot before your wedding day.",
  keywords: [
    "pre-wedding shoot in Chennai",
    "pre wedding photoshoot Avadi",
    "couple shoot before wedding Chennai",
    "pre-wedding photography package Chennai",
  ],
  alternates: { canonical: "/pre-wedding-shoot-chennai" },
  openGraph: {
    title: "Pre-Wedding Shoot in Chennai | SV Studios",
    description:
      "Pre-wedding shoot in Chennai by SV Studios, Avadi. Included in Luxury and Royal wedding packages, or ask on WhatsApp. Relaxed outdoor couple shoot before your wedding day.",
    url: "https://www.svstudios.co.in/pre-wedding-shoot-chennai",
    type: "website",
  },
};

const faqs: FaqItem[] = [
  {
    question: "Is the pre-wedding shoot included in your packages?",
    answer:
      "Yes, it is included in Luxury (\u20b91,35,000) and Royal (\u20b91,65,000). Royal also includes a pre-wedding song video and save-the-date.",
  },
  {
    question: "Can we book only a pre-wedding shoot?",
    answer:
      "Yes, message us your date and location idea on WhatsApp. We will confirm availability and the exact price for a standalone shoot.",
  },
  {
    question: "What is the best time for a pre-wedding shoot in Chennai?",
    answer:
      "Early morning or the hour before sunset. The light is soft, the heat is lower, and popular locations are less crowded.",
  },
  {
    question: "We are camera-shy. Will the photos look natural?",
    answer:
      "That is most couples. We keep it relaxed, simple directions, walking and talking frames. You do not need posing experience.",
  },
  {
    question: "Where do you shoot around Avadi and Chennai?",
    answer:
      "Beaches, parks, heritage streets and quiet green spots near Avadi, Ambattur and across Chennai. We suggest locations based on your outfits and the look you want.",
  },
];

export default function PreWeddingShootChennaiPage() {
  return (
    <SeoPageShell>
      <BreadcrumbSchema name="Pre-Wedding Shoot in Chennai" path="/pre-wedding-shoot-chennai" />
      <PageHero
        eyebrow="Pre-wedding shoot in Chennai"
        title={
          <>
            A pre-wedding shoot in 
            <em className="italic text-sv-orange">Chennai</em>
          </>
        }
        intro="Before the hall, the guests and the 4am makeup call, there is a quieter version of your story. A pre-wedding shoot in Chennai gives you relaxed couple photos in places you actually like, and those frames end up on your invitation, your reception backdrop and your home wall. SV Studios includes the pre-wedding shoot in our Luxury and Royal packages."
      />

      <section className="bg-sv-beige py-16 sm:py-24">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <Reveal>
            <h2 className="font-display text-4xl text-sv-charcoal sm:text-5xl">
              Why couples do this <em className="italic text-sv-orange">before the wedding</em>
            </h2>
              <p className="mt-5 leading-relaxed text-sv-text">
                On the wedding day, you get maybe twenty unhurried minutes together, and half of that is family asking for group photos. A pre-wedding shoot is the opposite: no crowd, no schedule pressure, just the two of you in good light. You also get comfortable in front of our camera before the big day, so on the wedding morning you are not meeting your photographer for the first time.
              </p>
              <p className="mt-4 leading-relaxed text-sv-text">
                The photos work hard after the shoot too. Couples use them for the digital invitation, the save-the-date post, the reception stage backdrop and the first pages of the wedding album. One relaxed evening shoot covers all of that, instead of hunting for a decent couple photo the week before the wedding.
              </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-sv-cream py-16 sm:py-24">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <Reveal>
            <h2 className="font-display text-4xl text-sv-charcoal sm:text-5xl">
              How we plan <em className="italic text-sv-orange">your shoot</em>
            </h2>
              <p className="mt-5 leading-relaxed text-sv-text">
                We start with places that mean something to you, then match them with light. Early morning and the hour before sunset give the soft light Chennai couples love, without the harsh midday sun. Beach, park, heritage street or a quiet road near Avadi with good trees: we will suggest options based on your outfits and the look you want, traditional or casual or a mix of both.
              </p>
              <p className="mt-4 leading-relaxed text-sv-text">
                You do not need to know how to pose. Most couples tell us they are camera-shy, and that is normal. We keep directions simple, let you talk and walk, and catch the frames in between. Bring two outfits if you can, one traditional and one casual, and we will plan the order so the light works for both.
              </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-sv-beige py-16 sm:py-24">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <Reveal>
            <h2 className="font-display text-4xl text-sv-charcoal sm:text-5xl">
              Part of the wedding <em className="italic text-sv-orange">story, not separate</em>
            </h2>
              <p className="mt-5 leading-relaxed text-sv-text">
                Because the same team shoots your pre-wedding and your wedding, the album feels like one story: the quiet evening before, then the colour and noise of the day itself. In our Luxury package at ₹1,35,000 and Royal at ₹1,65,000, the pre-wedding shoot is already included along with candid coverage, drone, highlight film and premium albums. Royal also adds a pre-wedding song video and save-the-date.
              </p>
              <p className="mt-4 leading-relaxed text-sv-text">
                If you have booked a smaller package, or you only want the pre-wedding shoot on its own, message us on WhatsApp with your preferred date and location idea. We will confirm availability and the exact price for your plan instead of printing a one-size number that may not fit your shoot.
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
              The pre-wedding shoot is included in Luxury at ₹1,35,000 and Royal at ₹1,65,000, so couples taking those packages pay nothing extra for it. For other packages or a standalone shoot, the price depends on location and hours, so ask us on WhatsApp and we will quote it clearly before you decide. Our two-session wedding packages themselves start at ₹27,500, Classic photo plus video plus album is ₹46,500.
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
                    "Included in Luxury \u20b91,35,000 and Royal \u20b91,65,000",
                    "Relaxed outdoor couple shoot in Chennai",
                    "Photos for invitation, backdrop and album",
                    "Same team as your wedding coverage",
                    "Standalone shoot: ask price on WhatsApp",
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
