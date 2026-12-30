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
  title: "Wedding Photography Packages in Chennai with Prices | SV Studios",
  description:
    "All 8 SV Studios wedding photography packages in Chennai with prices: single session ₹13,500–₹59,500, two sessions ₹27,500–₹1,05,000, Luxury ₹1,35,000, Royal ₹1,65,000. Photos in 2 days, album in 15 days.",
  keywords: [
    "wedding photography packages in Chennai",
    "wedding package price Chennai",
    "marriage photography package Avadi",
    "wedding photo video album package price",
  ],
  alternates: { canonical: "/wedding-photography-packages-chennai" },
  openGraph: {
    title: "Wedding Photography Packages in Chennai with Prices | SV Studios",
    description:
      "All 8 SV Studios wedding photography packages in Chennai with prices: single session ₹13,500–₹59,500, two sessions ₹27,500–₹1,05,000, Luxury ₹1,35,000, Royal ₹1,65,000. Photos in 2 days, album in 15 days.",
    url: "https://www.svstudios.co.in/wedding-photography-packages-chennai",
    type: "website",
  },
};

const faqs: FaqItem[] = [
  {
    question: "What is the cheapest wedding photography package in Chennai with SV Studios?",
    answer:
      "Single session Essential is ₹13,500 with traditional photography, edited photos, a standard album and online delivery. For two sessions, Essential is ₹27,500. These are real printed prices, the same ones we quote on WhatsApp.",
  },
  {
    question: "Which package do most couples book?",
    answer:
      "Classic two sessions at ₹46,500. It covers traditional photography and videography for both sessions, edited photos and video, and a standard album. Most Chennai weddings have a morning muhurtham and an evening reception, and Classic covers both without add-on confusion.",
  },
  {
    question: "What is the difference between Classic and Premium?",
    answer:
      "Classic is traditional photo and video. Premium at ₹1,05,000 for two sessions adds candid photo and video, drone coverage and a premium album. Choose Premium if the unposed moments and aerial venue shots matter to you; choose Classic if complete ritual coverage and a good album are the priority.",
  },
  {
    question: "Do Luxury and Royal really include a honeymoon voucher?",
    answer:
      "Yes. Luxury at ₹1,35,000 and Royal at ₹1,65,000 both include a ₹15,000 MakeMyTrip honeymoon voucher, along with pre-wedding coverage, highlight film or teaser, reels and premium albums. Ask on WhatsApp and we will explain the voucher terms before you book.",
  },
  {
    question: "How do we book a package and block our date?",
    answer:
      "Send your date and venue on WhatsApp to 88387 52277. We confirm availability first, then the package and advance. The date is blocked only after the advance is paid, and we confirm it back to you in writing on the same chat.",
  },
];

export default function WeddingPhotographyPackagesChennaiPage() {
  return (
    <SeoPageShell>
      <BreadcrumbSchema name="Wedding photography packages in Chennai" path="/wedding-photography-packages-chennai" />
      <PageHero
        eyebrow="Wedding photography packages in Chennai"
        title={<>Wedding photography <em className="italic text-sv-orange">packages</em> in Chennai</>}
        intro="Most couples comparing wedding photography packages in Chennai hit the same wall: no prices on the website, and a quote on WhatsApp that changes depending on who asks. Here are all eight SV Studios packages with prices, what each one includes, and how to choose between them. Single session packages run from ₹13,500 to ₹59,500. Two sessions run from ₹27,500 to ₹1,05,000, with Luxury at ₹1,35,000 and Royal at ₹1,65,000 for couples who want the full production. Every package includes edited photos and an album, and delivery is photos in 2 days, album in 15 days after selection."
      />
      <QuickAnswer text="SV Studios in Avadi, Chennai offers 8 wedding photography packages. Single session: Essential ₹13,500, Classic ₹22,000, Premium ₹59,500. Two sessions: Essential ₹27,500, Classic ₹46,500 with photo, video and album, Premium ₹1,05,000 with candid and drone. Luxury is ₹1,35,000 and Royal is ₹1,65,000, both including a ₹15,000 MakeMyTrip honeymoon voucher. Photos are delivered in 2 days for selection and the album in 15 days after selection. WhatsApp +91 88387 52277 to check your date." />

      <section className="bg-sv-beige py-16 sm:py-24">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <Reveal>
            <h2 className="font-display text-4xl text-sv-charcoal sm:text-5xl">
              Single session packages <em className="italic text-sv-orange">for one event</em>
            </h2>
              <p className="mt-5 leading-relaxed text-sv-text">
                A single session means one continuous event: an engagement, a reception, or a morning wedding without an evening function. Essential at ₹13,500 gives you traditional photography, edited photos, a standard album and online delivery. It suits couples who do not need video, or families who already have a videographer from their side. The album is included, not sold back to you later as a surprise extra.
              </p>
              <p className="mt-4 leading-relaxed text-sv-text">
                Classic single session at ₹22,000 adds traditional videography and the edited video. For a reception-only booking this is usually the right level: stage portraits, family groups and the full programme on video, delivered online. Premium single session at ₹59,500 adds candid photo and video, drone coverage and a premium album, for couples who want one event covered like a film set.
              </p>
              <p className="mt-4 leading-relaxed text-sv-text">
                Be honest with yourself about timing. If your muhurtham is at 7 in the morning and the reception is at 7 in the evening, that is two sessions, not one long session. Booking one session for a two-session day is how rituals get missed and everyone ends up unhappy. Tell us your schedule and we will count the sessions with you.
              </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-sv-cream py-16 sm:py-24">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <Reveal>
            <h2 className="font-display text-4xl text-sv-charcoal sm:text-5xl">
              Two session packages <em className="italic text-sv-orange">for the full wedding</em>
            </h2>
              <p className="mt-5 leading-relaxed text-sv-text">
                Two sessions is how most Chennai weddings actually run, so this is where our pricing is sharpest. Essential two sessions is ₹27,500 with traditional photography for both sessions, edited photos, a standard album and online delivery. Classic two sessions is ₹46,500 and adds traditional videography for both sessions plus the edited video. That is the package most of our couples take, because parents get the full ritual record and the couple gets a film to share.
              </p>
              <p className="mt-4 leading-relaxed text-sv-text">
                Premium two sessions is ₹1,05,000. On top of everything in Classic, you get candid photography and candid videography, drone coverage where the venue permits it, and a premium album. The candid team works quietly around the traditional team, catching reactions and in-between moments without asking anyone to pose. If your venue is a large hall or an outdoor property, the drone shots of the entrance and the crowd genuinely add something.
              </p>
              <p className="mt-4 leading-relaxed text-sv-text">
                Every two-session package follows the same delivery promise: photos within 2 days after the event for your selection, album within 15 days after you select. The edited video is delivered online. You are not paying more for faster delivery in a bigger package, and you are not punished with slower delivery in a smaller one.
              </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-sv-beige py-16 sm:py-24">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <Reveal>
            <h2 className="font-display text-4xl text-sv-charcoal sm:text-5xl">
              Luxury and Royal <em className="italic text-sv-orange">when you want everything</em>
            </h2>
              <p className="mt-5 leading-relaxed text-sv-text">
                Luxury at ₹1,35,000 is built for couples who want the wedding covered as a complete story. It includes traditional and candid coverage for two sessions, drone, a pre-wedding shoot, a highlight film, two reels for Instagram, a premium album, and a ₹15,000 MakeMyTrip honeymoon voucher. The pre-wedding shoot also makes the wedding day easier, because you already know the team and how we direct portraits.
              </p>
              <p className="mt-4 leading-relaxed text-sv-text">
                Royal at ₹1,65,000 goes further: traditional and candid coverage, a pre-wedding song shoot, a teaser, a save-the-date film, four reels, two premium albums with mini albums and frames, and the same ₹15,000 MakeMyTrip honeymoon voucher. Two albums matter more than people expect. One stays with the couple, one goes to the parents, and nobody has to share or copy pages later.
              </p>
              <p className="mt-4 leading-relaxed text-sv-text">
                These packages need planning time. Pre-wedding shoots, save-the-date films and teasers have to be shot and edited before the wedding, so Royal and Luxury bookings should ideally come at least a few weeks ahead. If your date is close, ask us what is still possible and we will give you a straight answer instead of promising a teaser the night before.
              </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-sv-cream py-16 sm:py-24">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <Reveal>
            <h2 className="font-display text-4xl text-sv-charcoal sm:text-5xl">
              How to choose <em className="italic text-sv-orange">without overpaying</em>
            </h2>
              <p className="mt-5 leading-relaxed text-sv-text">
                Answer three questions and the package chooses itself. First, how many sessions: one event or two? Second, do you need video, or is photography with an album enough? Third, do candid moments and drone shots matter enough to pay for a second team? One session, photo only, no candid is Essential at ₹13,500. Two sessions with video is Classic at ₹46,500. Two sessions with candid and drone is Premium at ₹1,05,000.
              </p>
              <p className="mt-4 leading-relaxed text-sv-text">
                Watch out for quotes that look cheaper until the album, edited video or second session is added back. Compare the full list: sessions covered, photo, video, album type, edited files, delivery time. Our packages page lays all eight options side by side so you can check us the same way. Classic at ₹46,500 is our best price for that coverage, and we never compromise on quality to go below it. If the budget is tighter, we will point you to Essential rather than quietly removing things from Classic.
              </p>
              <p className="mt-4 leading-relaxed text-sv-text">
                When you are ready, send your date and venue on WhatsApp to 88387 52277. We confirm availability first, then the package and the advance that blocks your date. Nothing is booked on a verbal promise, from either side, and the confirmation stays in your chat where you can see it.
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
              All eight prices on this page are the prices we quote on WhatsApp. There is no separate rate card for people who negotiate harder. Classic at ₹46,500 is our best price, and we never compromise on quality. If a smaller package fits your event, we will say so and save you the money.
            </p>
            <p className="mt-4 leading-relaxed text-sv-text">
              Send your date and venue on WhatsApp to 88387 52277 to check availability. We confirm the date first, then the package and advance. Your date is blocked only after the advance, and popular muhurtham dates go first.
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
                    "Single session: ₹13,500 / ₹22,000 / ₹59,500",
                    "Two sessions: ₹27,500 / ₹46,500 / ₹1,05,000",
                    "Luxury ₹1,35,000 and Royal ₹1,65,000",
                    "₹15,000 MakeMyTrip voucher in Luxury and Royal",
                    "Edited photos and album in every package",
                    "Photos in 2 days, album in 15 days after selection",
                  ]}
                />
              </div>
              <p className="mt-6 text-sm leading-relaxed text-sv-muted">
                Full details are on the {" "}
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
