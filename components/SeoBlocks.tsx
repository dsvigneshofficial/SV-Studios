import Link from "next/link";
import { BadgeCheck, MessageCircle, Star } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Reveal from "@/components/ui/Reveal";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const dateCheckMessage =
  "Hi SV Studios! My wedding date is ____. Please check if the date is available and share package details.";

export function WhatsAppCta({ label = "Check my date on WhatsApp" }: { label?: string }) {
  return (
    <a
      href={buildWhatsAppUrl(dateCheckMessage)}
      target="_blank"
      rel="noopener noreferrer"
      className="btn-primary"
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      {label}
    </a>
  );
}

export function SeoPageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}

export function PageHero({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro: string;
}) {
  return (
    <section className="bg-sv-cream pb-14 pt-36 sm:pb-20 sm:pt-44">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-4 font-display text-5xl leading-[1.05] text-sv-charcoal sm:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-sv-text">{intro}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <WhatsAppCta />
            <p className="flex items-center gap-2 text-sm font-semibold text-sv-charcoal">
              <Star className="h-4 w-4 fill-sv-orange text-sv-orange" aria-hidden="true" />
              4.8 on Google reviews
            </p>
          </div>
          <p className="mt-6 font-script text-2xl text-sv-orange">
            More than photos, feelings forever
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function QuickAnswer({ text }: { text: string }) {
  return (
    <section className="bg-white py-10">
      <div className="mx-auto max-w-[900px] px-5 sm:px-8">
        <div className="rounded-[16px] border border-sv-border bg-sv-cream px-6 py-5">
          <p className="eyebrow">Quick answer</p>
          <p className="quick-answer mt-2 leading-relaxed text-sv-text">{text}</p>
        </div>
      </div>
    </section>
  );
}

export interface FaqItem {
  question: string;
  answer: string;
}

export function FaqSection({ items }: { items: FaqItem[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
  return (
    <section className="bg-sv-cream py-16 sm:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="mx-auto max-w-[900px] px-5 sm:px-8">
        <Reveal>
          <p className="eyebrow">Straight answers</p>
          <h2 className="mt-3 font-display text-4xl text-sv-charcoal sm:text-5xl">
            Questions couples <em className="italic text-sv-orange">ask us</em>
          </h2>
        </Reveal>
        <div className="mt-10 space-y-4">
          {items.map((item) => (
            <details
              key={item.question}
              className="group rounded-[16px] border border-sv-border bg-white px-6 py-5 transition-shadow hover:shadow-[0_24px_50px_-35px_rgba(37,37,37,0.45)]"
            >
              <summary className="faq-question cursor-pointer list-none text-base font-bold text-sv-charcoal marker:hidden">
                {item.question}
              </summary>
              <p className="faq-answer mt-3 leading-relaxed text-sv-text">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FeatureList({ features }: { features: string[] }) {
  return (
    <ul className="space-y-3">
      {features.map((feature) => (
        <li key={feature} className="flex items-start gap-3 text-[15px] font-medium text-sv-text">
          <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-sv-orange" aria-hidden="true" />
          <span>{feature}</span>
        </li>
      ))}
    </ul>
  );
}

export function InternalLinks() {
  const links = [
    { href: "/packages", label: "Wedding packages and prices" },
    { href: "/wedding-photography-avadi", label: "Wedding photography in Avadi" },
    { href: "/candid-wedding-photography-chennai", label: "Candid wedding photography in Chennai" },
    { href: "/wedding-photographer-ambattur", label: "Wedding photographer in Ambattur" },
    { href: "/wedding-photographer-pattabiram", label: "Wedding photographer in Pattabiram" },
    { href: "/wedding-photographer-thirumullaivoyal", label: "Wedding photographer in Thirumullaivoyal" },
    { href: "/wedding-photographer-poonamallee", label: "Wedding photographer in Poonamallee" },
    { href: "/wedding-photographer-anna-nagar", label: "Wedding photographer in Anna Nagar" },
    { href: "/wedding-videography-chennai", label: "Wedding videography in Chennai" },
    { href: "/pre-wedding-shoot-chennai", label: "Pre-wedding shoot in Chennai" },
    { href: "/engagement-photography-avadi", label: "Engagement photography in Avadi" },
    { href: "/drone-wedding-coverage-chennai", label: "Drone wedding coverage in Chennai" },
    { href: "/wedding-photography-chennai", label: "Wedding photography in Chennai" },
    { href: "/wedding-photography-packages-chennai", label: "Wedding photography packages in Chennai" },
    { href: "/wedding-photography-cost-chennai", label: "Wedding photography cost in Chennai" },
    { href: "/brahmin-wedding-photography-chennai", label: "Brahmin wedding photography in Chennai" },
    { href: "/wedding-photography-tamil-nadu", label: "Wedding photography across Tamil Nadu" },
  ];
  return (
    <section className="bg-sv-beige py-14">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <h2 className="font-display text-3xl text-sv-charcoal">Plan your coverage</h2>
        <ul className="mt-6 flex flex-wrap gap-3">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="inline-flex rounded-full border border-sv-charcoal/20 bg-white px-5 py-2.5 text-sm font-semibold text-sv-charcoal transition-all hover:-translate-y-0.5 hover:border-sv-orange hover:text-sv-orange"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function BreadcrumbSchema({ name, path }: { name: string; path: string }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.svstudios.co.in/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name,
        item: `https://www.svstudios.co.in${path}`,
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
