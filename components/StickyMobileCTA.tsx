"use client";

import { Phone } from "lucide-react";
import { site } from "@/lib/site";
import { buildWhatsAppUrl, defaultMessages } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { WhatsAppIcon } from "@/components/icons";

export default function StickyMobileCTA() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-sv-charcoal/10 bg-sv-cream/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
      role="navigation"
      aria-label="Quick contact"
    >
      <a
        href={site.phoneHref}
        onClick={() => trackEvent("click_call", { source: "sticky" })}
        className="flex h-14 items-center justify-center gap-2 bg-sv-charcoal text-sm font-bold text-sv-cream transition-colors active:bg-black"
      >
        <Phone className="h-4 w-4" aria-hidden="true" />
        Call
      </a>
      <a
        href={buildWhatsAppUrl(defaultMessages.contact)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent("click_whatsapp", { source: "sticky" })}
        className="flex h-14 items-center justify-center gap-2 bg-sv-orange text-sm font-bold text-white transition-colors active:bg-sv-orange-dark"
      >
        <WhatsAppIcon className="h-5 w-5" aria-hidden="true" />
        WhatsApp
      </a>
    </div>
  );
}