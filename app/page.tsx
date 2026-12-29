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
      "Our studio is in Paruthipattu, Avadi. We regularly shoot in Avadi, Ambattur, Thirumullaivoyal, Pattabiram and Poonamallee, and take weddings across Chennai. Share your venue and we will confirm travel before booking.",
  },
  {
    question: "What is the difference between traditional and candid photography?",
    answer:
      "Traditional photography covers the rituals, stage moments and family group photos in order. Candid photography catches real reactions as they happen, without asking anyone to pose. Classic covers traditional photo and video; Premium adds candid photo, candid video and drone.",
  },
];

export default function HomePage() {
  return (
    <>
      <Header />
      <SectionRail />
      <main>
        <Hero />
        <About />
        <Services />
        <Packages />
        <Gallery />
        <Testimonials />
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