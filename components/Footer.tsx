import Image from "next/image";
import { navItems, site } from "@/lib/site";
import { FacebookIcon, InstagramIcon, YoutubeIcon } from "@/components/icons";

const socials = [
  { label: "Instagram", href: site.instagram, icon: InstagramIcon },
  { label: "Facebook", href: site.facebook, icon: FacebookIcon },
  { label: "YouTube", href: site.youtube, icon: YoutubeIcon },
];

export default function Footer() {
  return (
    <footer id="footer" className="bg-sv-charcoal text-sv-cream">
      <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,3fr)_minmax(0,3fr)]">
          <div>
            <Image
              src="/brand/sv-studios-logo.png"
              alt="SV Studios logo"
              width={2000}
              height={976}
              className="h-12 w-auto brightness-0 invert"
            />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-sv-cream/60">
              A wedding and celebration photography studio based in Avadi, Chennai, covering weddings across Tamil Nadu —
              capturing real people, emotions and stories with a cinematic,
              personal touch.
            </p>
            <p className="mt-8 text-[12px] font-bold uppercase tracking-[0.3em] text-sv-orange">
              {site.tagline}
            </p>
          </div>

          <nav aria-label="Footer">
            <h3 className="mb-5 text-[11px] font-bold uppercase tracking-[0.3em] text-sv-cream/40">
              Explore
            </h3>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-1">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-sv-cream/70 transition-colors hover:text-sv-orange"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              {[
                { label: "Packages & Prices", href: "/packages" },
                { label: "About SV Studios", href: "/about" },
                { label: "Wedding Photography Avadi", href: "/wedding-photography-avadi" },
                { label: "Candid Photography Chennai", href: "/candid-wedding-photography-chennai" },
                { label: "Wedding Photographer Ambattur", href: "/wedding-photographer-ambattur" },
                { label: "Wedding Photographer Pattabiram", href: "/wedding-photographer-pattabiram" },
                { label: "Wedding Photographer Thirumullaivoyal", href: "/wedding-photographer-thirumullaivoyal" },
                { label: "Wedding Photographer Poonamallee", href: "/wedding-photographer-poonamallee" },
                { label: "Wedding Photographer Anna Nagar", href: "/wedding-photographer-anna-nagar" },
                { label: "Wedding Videography Chennai", href: "/wedding-videography-chennai" },
                { label: "Pre-Wedding Shoot Chennai", href: "/pre-wedding-shoot-chennai" },
                { label: "Engagement Photography Avadi", href: "/engagement-photography-avadi" },
                { label: "Drone Wedding Coverage Chennai", href: "/drone-wedding-coverage-chennai" },
                { label: "Wedding Photography Chennai", href: "/wedding-photography-chennai" },
                { label: "Wedding Packages Chennai", href: "/wedding-photography-packages-chennai" },
                { label: "Brahmin Wedding Photography", href: "/brahmin-wedding-photography-chennai" },
                { label: "Wedding Photography Tamil Nadu", href: "/wedding-photography-tamil-nadu" },
              ].map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-sv-cream/70 transition-colors hover:text-sv-orange"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="mb-5 text-[11px] font-bold uppercase tracking-[0.3em] text-sv-cream/40">
              Get In Touch
            </h3>
            <address className="text-sm not-italic leading-relaxed text-sv-cream/70">
              <p>{site.locationFull}</p>
              <a
                href={site.phoneHref}
                className="mt-2 block text-sv-orange transition-colors hover:text-sv-orange-dark"
              >
                {site.phoneDisplay}
              </a>
              <div className="mt-5 flex items-center gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`SV Studios on ${s.label}`}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-sv-cream/15 text-sv-cream/60 transition-all hover:border-sv-orange hover:text-sv-orange"
                  >
                    <s.icon className="h-4 w-4" strokeWidth={1.75} />
                  </a>
                ))}
              </div>
            </address>
          </div>
        </div>

        <div className="mt-14 border-t border-sv-cream/10 pt-7 text-center">
          <p className="text-[12px] uppercase tracking-[0.22em] text-sv-cream/40">
            {site.keywords}
          </p>
          <p className="mt-4 text-xs text-sv-cream/35">
            © 2026 SV Studios. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}