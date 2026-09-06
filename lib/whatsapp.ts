import { site } from "@/lib/site";

const defaultMessages = {
  hero: "Hi SV Studios! I'm interested in wedding photography. Please share your packages and availability.",
  contact:
    "Hi SV Studios! I'd like to check availability for my event and understand your photography packages.",
};

export function buildWhatsAppUrl(message: string): string {
  const text = encodeURIComponent(message);
  return `https://wa.me/${site.whatsappNumber}?text=${text}`;
}

export function openWhatsApp(message: string = defaultMessages.contact) {
  window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
}

export { defaultMessages };