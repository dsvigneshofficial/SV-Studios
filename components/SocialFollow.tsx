import Reveal from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { site } from "@/lib/site";
import { FacebookIcon, InstagramIcon, YoutubeIcon } from "@/components/icons";

const socials = [
  { label: "Instagram", href: site.instagram, icon: InstagramIcon },
  { label: "Facebook", href: site.facebook, icon: FacebookIcon },
  { label: "YouTube", href: site.youtube, icon: YoutubeIcon },
];

export default function SocialFollow() {
  return (
    <section id="social" className="pb-20 sm:pb-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <Reveal className="text-center">
          <Eyebrow className="justify-center">Follow Us</Eyebrow>
          <h2 className="font-display text-4xl leading-[1.08] text-sv-charcoal sm:text-5xl">
            Seen the moments?{" "}
            <em className="italic text-sv-orange">Join the story.</em>
          </h2>
          <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-sv-muted">
            Daily celebrations, behind-the-scenes and latest work — straight
            from the SV Studios desk.
          </p>
        </Reveal>

        <Reveal delay={0.12} className="mt-10 flex flex-wrap items-center justify-center gap-3">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`SV Studios on ${s.label}`}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-sv-charcoal/15 text-sv-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-sv-orange hover:text-sv-orange"
            >
              <s.icon className="h-5 w-5" strokeWidth={1.75} />
            </a>
          ))}
        </Reveal>
      </div>
    </section>
  );
}