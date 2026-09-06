"use client";

import { buildWhatsAppUrl, defaultMessages } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { WhatsAppIcon } from "@/components/icons";

export default function WhatsAppButton() {
  return (
    <a
      href={buildWhatsAppUrl(defaultMessages.contact)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent("click_whatsapp", { source: "floating" })}
      aria-label="Chat with SV Studios on WhatsApp"
      className="group fixed bottom-6 right-6 z-40 hidden items-center gap-3 rounded-full bg-[#25D366] py-3 pl-4 pr-5 text-white shadow-[0_20px_50px_-20px_rgba(37,37,37,0.55)] transition-all duration-300 hover:-translate-y-1 md:flex"
    >
      <WhatsAppIcon className="h-6 w-6" aria-hidden="true" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold opacity-0 transition-all duration-300 group-hover:max-w-[140px] group-hover:opacity-100">
        Chat with us
      </span>
    </a>
  );
}