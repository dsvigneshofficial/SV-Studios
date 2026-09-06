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