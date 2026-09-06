type EventName =
  | "page_view"
  | "click_whatsapp"
  | "click_call"
  | "click_book_now"
  | "package_view"
  | "package_enquiry"
  | "gallery_open"
  | "contact_form_start"
  | "contact_form_submit";

export function trackEvent(name: EventName, params?: Record<string, string | number>) {
  if (typeof window === "undefined") return;

  if (typeof window.gtag === "function") {
    window.gtag("event", name, params);
  }

  try {
    const payload = { name, params: params ?? {}, ts: Date.now() };
    window.dispatchEvent(new CustomEvent("sv-analytics", { detail: payload }));
  } catch {
    // analytics must never break the experience
  }
}