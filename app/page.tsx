import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Packages from "@/components/Packages";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import ContactCTA from "@/components/ContactCTA";
import SocialFollow from "@/components/SocialFollow";
import Footer from "@/components/Footer";
import SectionRail from "@/components/ui/SectionRail";
import StickyMobileCTA from "@/components/StickyMobileCTA";
import WhatsAppButton from "@/components/WhatsAppButton";
import Link from "next/link";
import { FaqSection, type FaqItem } from "@/components/SeoBlocks";

const homeFaqs: FaqItem[] = [
  {
    question: "How much does wedding photography cost in Avadi and Chennai?",
    answer:
      "A single session starts at ₹13,500. For two sessions, Essential is ₹27,500 and the package most couples book, Classic, is ₹46,500 with traditional photography, videography, edited photos and video, and a standard album. Premium with candid coverage and drone is ₹1,05,000.",
  },
  {
    question: "What is included in the Classic package at ₹46,500?",
    answer:
      "Traditional photography and traditional videography for 2 sessions, edited photographs, edited video, a standard album and online delivery. It covers both events with one team, so you are not coordinating two separate vendors.",
  },
  {
    question: "When will we get our photos and album?",
    answer:
      "Your photos reach you within 2 days after the event, so selection can start right away. Once you give us your selection, the finished album is delivered within 15 days.",
  },
  {
    question: "How do we block our wedding date?",
    answer:
      "Send your date on WhatsApp to 88387 52277. We confirm availability first, then a small advance blocks the date for our team. The exact advance is confirmed before you pay anything.",
  },
  {
    question: "Which areas do you cover?",
    answer:
      "Our studio is in Paruthipattu, Avadi. Our nearby areas are Avadi, Chennai, Poonamallee and Porur, and we cover weddings across Tamil Nadu from our Avadi base. Share your venue and travel terms are confirmed at booking.",
  },
  {
    question: "What is the difference between traditional and candid photography?",
    answer:
      "Traditional photography covers the rituals, stage moments and family group photos in order. Candid photography catches real reactions as they happen, without asking anyone to pose. Classic covers traditional photo and video; Premium adds candid photo, candid video and drone.",
  },
  {
    question: "Who is a good wedding photographer near Avadi?",
    answer:
      "SV Studios is based in Paruthipattu, Avadi itself, operating since 2017 and rated 4.8 out of 5 from 37 Google reviews. Two-session packages start at ₹27,500 and the Classic photo, video and album package is ₹46,500, with photos in 2 days and the album in 15 days after selection.",
  },
  {
    question: "What is your cheapest or most budget-friendly wedding package?",
    answer:
      "Essential is ₹13,500 for a single session with traditional photography, edited photos and a standard album. For wedding plus reception, Essential two sessions is ₹27,500. If you also want videography, Classic two sessions at ₹46,500 is the best-value complete package.",
  },
  {
    question: "How do I book SV Studios for my wedding?",
    answer:
      "WhatsApp your wedding date and venue to 88387 52277. We confirm availability and travel first, share the package details, and a small advance blocks the date for our team. The exact advance is told to you before you pay anything.",
  },
  {
    question: "Do you travel outside Chennai for weddings?",
    answer:
      "Our office is in Avadi, Chennai, and our nearby areas include Poonamallee, Porur, Ambattur and Anna Nagar. We cover weddings across Tamil Nadu — Madurai, Coimbatore, Trichy, Salem and beyond. Share your venue on WhatsApp and travel terms are confirmed at booking.",
  },
  {
    question: "What types of wedding albums do you provide?",
    answer:
      "Essential and Classic include a standard album. Premium, Luxury and Royal include a premium album, and Royal adds two replica mini albums, couple and family frames, and a premium album box. Every album is designed from the photos you select.",
  },
  {
    question: "Do you cover engagement and reception separately?",
    answer:
      "Yes. A single session covers one event such as an engagement or reception, from ₹13,500. Two-session packages cover two events, usually the wedding and reception, from ₹27,500.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://www.svstudios.co.in/#webpage",
  url: "https://www.svstudios.co.in/",
  name: "SV Studios | Wedding Photography & Videography in Avadi, Chennai",
  speakable: {
    "@type": "SpeakableSpecification",
    cssSelector: [".faq-question", ".faq-answer"],
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }}
      />
      <Header />
      <SectionRail />
      <main>
        <Hero />
        <About />
        <Services />
        <Packages />
        <Gallery />
        <Testimonials />
        <section className="bg-sv-cream py-16">
          <div className="mx-auto max-w-[900px] px-5 sm:px-8">
            <h2 className="font-display text-4xl text-sv-charcoal">Wedding photography in Chennai, priced plainly</h2>
            <p className="mt-5 leading-relaxed text-sv-text">
              Based in Avadi since 2017, SV Studios covers{" "}
              <Link href="/wedding-photography-chennai" className="font-semibold text-sv-orange hover:underline">wedding photography in Chennai</Link>{" "}
              and across Tamil Nadu. Classic is ₹46,500 for two sessions with photo, video and album, photos in 2 days and album in 15 days after selection. See{" "}
              <Link href="/candid-wedding-photography-chennai" className="font-semibold text-sv-orange hover:underline">candid wedding photography in Chennai</Link>,{" "}
              <Link href="/wedding-photography-cost-chennai" className="font-semibold text-sv-orange hover:underline">wedding photography cost in Chennai</Link>{" "}
              and{" "}
              <Link href="/wedding-photography-packages-chennai" className="font-semibold text-sv-orange hover:underline">wedding photography packages in Chennai</Link>.
            </p>
          </div>
        </section>
        <FaqSection items={homeFaqs} />
        <ContactCTA />
        <SocialFollow />
      </main>
      <Footer />
      <div className="h-14 md:hidden" aria-hidden="true" />
      <StickyMobileCTA />
      <WhatsAppButton />
    </>
  );
}