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
  title: "Brahmin Wedding Photography in Chennai | SV Studios Avadi",
  description:
    "Tamil Brahmin wedding photography in Chennai by SV Studios, Avadi. Muhurtham, kashi yatra, oonjal and mangalyam covered by a team that knows the rituals. Classic two sessions ₹46,500, photos in 2 days.",
  keywords: [
    "Brahmin wedding photography Chennai",
    "Tamil Brahmin wedding photographer",
    "Iyer wedding photography Chennai",
    "muhurtham photography Chennai",
  ],
  alternates: { canonical: "/brahmin-wedding-photography-chennai" },
  openGraph: {
    title: "Brahmin Wedding Photography in Chennai | SV Studios Avadi",
    description:
      "Tamil Brahmin wedding photography in Chennai by SV Studios, Avadi. Muhurtham, kashi yatra, oonjal and mangalyam covered by a team that knows the rituals. Classic two sessions ₹46,500, photos in 2 days.",
    url: "https://www.svstudios.co.in/brahmin-wedding-photography-chennai",
    type: "website",
  },
};

const faqs: FaqItem[] = [
  {
    question: "Do you cover early morning muhurtham timings?",
    answer:
      "Yes. Brahmin muhurthams often fall between 4.30 and 7.30 in the morning, and our team reaches the hall before the vratham begins. Tell us your muhurtham time when you enquire so we plan the reporting time correctly.",
  },
  {
    question: "Which Brahmin wedding rituals do you cover?",
    answer:
      "The full sequence: vratham, nischayathartham if it is on the same day, kashi yatra, oonjal, kannika danam, mangalyam tying, saptapadi, and nalangu, followed by the reception in the evening. If your family follows a slightly different order, tell us in advance and we will follow your vadhyar's sequence.",
  },
  {
    question: "Can we get candid photos along with traditional coverage?",
    answer:
      "Yes. Premium at ₹1,05,000 for two sessions adds candid photo and video to the traditional team. The candid photographer stays out of the ritual space and catches reactions, while the traditional team records every ritual in order for the album your parents will keep.",
  },
  {
    question: "How much does Brahmin wedding photography cost in Chennai?",
    answer:
      "Two sessions start at ₹27,500 for Essential with traditional photography and album. Classic with photo, video and album for both sessions is ₹46,500. Premium with candid and drone is ₹1,05,000. Single session packages start at ₹13,500.",
  },
  {
    question: "When do we receive the photos and album?",
    answer:
      "Photos reach you within 2 days after the event for selection, and the album is delivered within 15 days after you give us the selection. The edited video is delivered online.",
  },
];

export default function BrahminWeddingPhotographyChennaiPage() {
  return (
    <SeoPageShell>
      <BreadcrumbSchema name="Brahmin wedding photography in Chennai" path="/brahmin-wedding-photography-chennai" />
      <PageHero
        eyebrow="Brahmin wedding photography in Chennai"
        title={<>Brahmin wedding photography in <em className="italic text-sv-orange">Chennai</em></>}
        intro="A Tamil Brahmin wedding does not wait for the photographer. The muhurtham time is fixed, the rituals move in a set order from before sunrise, and the most important moments of the day can be over in minutes. SV Studios covers Brahmin weddings across Chennai from our base in Avadi, with a team that knows the sequence: vratham, kashi yatra, oonjal, kannika danam, mangalyam and saptapadi. Our Classic package at ₹46,500 covers two sessions with traditional photography, traditional videography, edited photos and video, and a standard album, with photos delivered in 2 days and the album in 15 days after selection."
      />
      <QuickAnswer text="SV Studios in Avadi, Chennai photographs Tamil Brahmin weddings, covering vratham, kashi yatra, oonjal, kannika danam, mangalyam, saptapadi and nalangu, with early morning muhurtham coverage. Two-session Classic with traditional photo, video and album is ₹46,500; Premium with candid and drone is ₹1,05,000. Photos are delivered within 2 days for selection and the album within 15 days after selection. Rated 4.8 from 37 Google reviews. WhatsApp +91 88387 52277 to check your muhurtham date." />

      <section className="bg-sv-beige py-16 sm:py-24">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <Reveal>
            <h2 className="font-display text-4xl text-sv-charcoal sm:text-5xl">
              The rituals move fast, <em className="italic text-sv-orange">so we plan positions first</em>
            </h2>
              <p className="mt-5 leading-relaxed text-sv-text">
                A Brahmin wedding day usually begins with the vratham for the bride and groom separately, often while it is still dark outside. Then comes the kashi yatra, where the groom is playfully stopped and persuaded to choose married life, followed by the oonjal, where the couple sits on the swing while elders sing and bless them. These are joyful, crowded, moving moments, and they happen once. A photographer who does not know what comes next will be in the wrong corner when it happens.
              </p>
              <p className="mt-4 leading-relaxed text-sv-text">
                Our team discusses the order with the family before the day, and on the morning we quietly confirm timings with the vadhyar. That way, when the kannika danam begins and the bride sits on her father's lap, the camera is already in place. When the mangalyam is tied at the exact muhurtham minute, with nadaswaram playing and elders showering akshadai, we are shooting the knot, the bride's face and the parents' reactions at the same time, because the positions were decided before the crowd closed in.
              </p>
              <p className="mt-4 leading-relaxed text-sv-text">
                The saptapadi, the seven steps around the sacred fire, is another moment that cannot be repeated for a missed shot. We cover it from the side that shows both faces and the fire, without stepping into the ritual space or asking anyone to pause. Respect for the ceremony is not a feature we add; it is how the coverage works.
              </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-sv-cream py-16 sm:py-24">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <Reveal>
            <h2 className="font-display text-4xl text-sv-charcoal sm:text-5xl">
              Traditional coverage parents trust, <em className="italic text-sv-orange">candid moments couples love</em>
            </h2>
              <p className="mt-5 leading-relaxed text-sv-text">
                For most Brahmin families, the album has a clear job. It must show every ritual in order, every elder who blessed the couple, and proper portraits with close relatives. That is traditional photography, and it is the core of our Classic package at ₹46,500 for two sessions, with traditional videography and the edited video included. Your parents can open the album and walk through the day exactly as it happened.
              </p>
              <p className="mt-4 leading-relaxed text-sv-text">
                Couples usually ask for something more as well: the bride laughing on the oonjal, the groom's friends teasing him during the kashi yatra, the quiet second after the mangalyam when the couple looks at each other. Premium at ₹1,05,000 adds a candid photo and video team for those moments, plus drone coverage where the venue allows it and a premium album. The candid team does not interrupt rituals or pull the couple away during the muhurtham.
              </p>
              <p className="mt-4 leading-relaxed text-sv-text">
                Many families split the difference. They take Classic for complete traditional coverage and ask us to keep an eye out for natural moments within it. We will tell you honestly what that gives you and what a dedicated candid team adds, so the decision is yours with full information. See our candid wedding photography page for how that coverage looks, and the packages page for the full price list.
              </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-sv-beige py-16 sm:py-24">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <Reveal>
            <h2 className="font-display text-4xl text-sv-charcoal sm:text-5xl">
              Early mornings, <em className="italic text-sv-orange">handled without drama</em>
            </h2>
              <p className="mt-5 leading-relaxed text-sv-text">
                The hardest part of a Brahmin wedding for any vendor is the hour. A 6 a.m. muhurtham means the bride's makeup starts around 3, the hall fills by 5, and the vratham may begin before that. Our team reports before the first ritual, with cards formatted, batteries charged and backup gear in the bag. Because we are based in Paruthipattu, Avadi, we regularly cover halls in Ambattur, Thirumullaivoyal, Pattabiram and Poonamallee, and we travel across Chennai including Anna Nagar for booked dates.
              </p>
              <p className="mt-4 leading-relaxed text-sv-text">
                Light is the other challenge. Early morning halls mix tube lights, stage lights and daylight from the entrance, and skin tones can go orange or green if the camera is left on automatic. We set white balance for the stage and check it again when the oonjal moves near the entrance. It is unglamorous work, but it is why the bride's saree looks the colour it actually was.
              </p>
              <p className="mt-4 leading-relaxed text-sv-text">
                After the muhurtham and nalangu, most families rest and return for the evening reception. That is the second session in our two-session packages. We cover stage portraits and family groups efficiently so guests are not standing in a queue all evening, and the couple still gets proper portraits before the crowd arrives.
              </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-sv-cream py-16 sm:py-24">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <Reveal>
            <h2 className="font-display text-4xl text-sv-charcoal sm:text-5xl">
              Delivery your family <em className="italic text-sv-orange">does not have to chase</em>
            </h2>
              <p className="mt-5 leading-relaxed text-sv-text">
                After the wedding, relatives start asking for photos almost immediately, especially elders who could not travel. Our delivery timeline is fixed: photos within 2 days after the event, sent for your selection, and the album delivered within 15 days after you give us the selection. The edited video is delivered online, ready to share on WhatsApp or watch on the family TV.
              </p>
              <p className="mt-4 leading-relaxed text-sv-text">
                We have been shooting weddings since 2017 and are rated 4.8 out of 5 from 37 Google reviews. For a Brahmin wedding, what families mention most is that the team knew the rituals and did not have to be directed during the muhurtham. That is the standard we plan for: arrive early, know the order, stay out of the way, miss nothing.
              </p>
              <p className="mt-4 leading-relaxed text-sv-text">
                To check your date, send the muhurtham date, hall name and timing on WhatsApp to 88387 52277. We confirm availability first, then the package and advance. Popular muhurtham dates in Jan to Mar are shared by hundreds of families, so the earlier you check, the better your chance of blocking the team you want.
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
              Classic at ₹46,500 for two sessions is our best price, and we never compromise on quality. Essential two sessions at ₹27,500 covers traditional photography and album if video is not needed. We will recommend the smaller package if it honestly fits your day.
            </p>
            <p className="mt-4 leading-relaxed text-sv-text">
              Send your muhurtham date and hall on WhatsApp to 88387 52277. We confirm availability first, then the package and advance that blocks your date. No advance, no date block, so please check early for popular muhurtham dates.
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
                    "Full ritual coverage: vratham to nalangu",
                    "Early morning muhurtham reporting",
                    "Classic ₹46,500: photo + video + album, 2 sessions",
                    "Candid team available in Premium ₹1,05,000",
                    "Photos in 2 days, album in 15 days after selection",
                    "Based in Avadi, covering Chennai",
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
