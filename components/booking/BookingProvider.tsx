"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X } from "lucide-react";
import { BookingContext } from "./booking-context";
import { packages } from "@/data/packages";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { site } from "@/lib/site";
import { WhatsAppIcon } from "@/components/icons";

const eventTypes = [
  "Wedding",
  "Reception",
  "Engagement",
  "Birthday",
  "Pre-Wedding",
  "Other Celebration",
] as const;

export interface BookingProviderProps {
  children: React.ReactNode;
}

export function BookingProvider({ children }: BookingProviderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [preset, setPreset] = useState<{ packageId?: string | null; label?: string | null }>(
    {},
  );
  const reduce = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);

  const openBooking = useCallback(
    (next?: { packageId?: string | null; label?: string | null }) => {
      setPreset(next ?? {});
      trackEvent("click_book_now", { source: next?.label ?? "booking_trigger" });
      setIsOpen(true);
    },
    [],
  );

  const closeBooking = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        "[data-booking-trigger]",
      );
      if (!target) return;
      e.preventDefault();
      openBooking({
        packageId: target.dataset.packageId ?? null,
        label: target.dataset.bookingLabel ?? null,
      });
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("click", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [openBooking]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    if (isOpen) {
      document.body.style.overflow = "hidden";
      requestAnimationFrame(() => dialogRef.current?.focus());
    }
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  return (
    <BookingContext.Provider value={{ openBooking, closeBooking }}>
      {children}

      <AnimatePresence>
        {isOpen && (
          <BookingModal
            key={preset.packageId ?? "default"}
            presetPackageId={preset.packageId ?? null}
            reduce={reduce}
            onClose={closeBooking}
            dialogRef={dialogRef}
          />
        )}
      </AnimatePresence>
    </BookingContext.Provider>
  );
}

interface BookingModalProps {
  presetPackageId: string | null;
  reduce: boolean | null;
  onClose: () => void;
  dialogRef: React.RefObject<HTMLDivElement | null>;
}

function BookingModal({
  presetPackageId,
  reduce,
  onClose,
  dialogRef,
}: BookingModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [eventType, setEventType] = useState<string>("");
  const [eventDate, setEventDate] = useState("");
  const [sessions, setSessions] = useState("2");
  const [packageId, setPackageId] = useState(presetPackageId ?? "");
  const [message, setMessage] = useState("");

  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [whatsappFallbackUrl, setWhatsappFallbackUrl] = useState<string | null>(null);

  useEffect(() => {
    trackEvent("contact_form_start", { source: "booking_modal" });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setStatusMessage("");
    setWhatsappFallbackUrl(null);

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
    if (!accessKey) {
      // Env var not set — fall straight back to WhatsApp
      const whatsappUrl = buildWhatsAppUrl(buildFallbackMessage());
      setStatus("error");
      setStatusMessage(
        "Email form is not configured right now. Please use WhatsApp below to send your enquiry.",
      );
      setWhatsappFallbackUrl(whatsappUrl);
      trackEvent("contact_form_submit", { event_type: eventType, method: "whatsapp_fallback" });
      return;
    }

    // Submit directly to Web3Forms from the browser. The user's browser
    // solves Cloudflare's bot challenge, which a serverless fetch cannot.
    const formData = new FormData();
    formData.append("access_key", accessKey);
    formData.append("subject", `New booking enquiry from ${name || "Website"}`);
    formData.append("from_name", "SV Studios Website");
    formData.append("name", name);
    formData.append("email", email);
    formData.append("phone", phone);
    formData.append("event_type", eventType);
    if (eventDate) formData.append("event_date", eventDate);
    formData.append("number_of_sessions", sessions);
    if (packageId) formData.append("package_of_interest", packageId);
    if (message) formData.append("message", message);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = (await response.json()) as { success?: boolean; message?: string };

      trackEvent("contact_form_submit", { event_type: eventType });
      if (packageId) trackEvent("package_enquiry", { package_id: packageId });

      if (data.success) {
        setStatus("success");
        setStatusMessage(
          "Thank you! Your enquiry has been sent. We'll get back to you within a few hours.",
        );
        setTimeout(() => onClose(), 2400);
        return;
      }

      // Web3Forms returned a non-success — fall back to WhatsApp
      const whatsappUrl = buildWhatsAppUrl(buildFallbackMessage());
      setStatus("error");
      setStatusMessage(
        data.message
          ? `${data.message} — sending via WhatsApp instead.`
          : "We couldn't send the form — please use WhatsApp below.",
      );
      setWhatsappFallbackUrl(whatsappUrl);
    } catch {
      // Network error — fall back to WhatsApp
      const whatsappUrl = buildWhatsAppUrl(buildFallbackMessage());
      setStatus("error");
      setStatusMessage(
        "Network error. Please use WhatsApp below to send your enquiry.",
      );
      setWhatsappFallbackUrl(whatsappUrl);
    }
  };

  const buildFallbackMessage = (): string => {
    const lines = [
      "Hi SV Studios! I'd like to book your photography service.",
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Event Type: ${eventType}`,
      eventDate ? `Event Date: ${eventDate}` : null,
      `Number of Sessions: ${sessions}`,
      packageId ? `Package of Interest: ${packageId}` : null,
      message ? `Message: ${message}` : null,
    ].filter((l): l is string => l !== null);
    return lines.join("\n");
  };

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Book our photography service"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 bg-sv-charcoal/55 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />

      <motion.div
        ref={dialogRef}
        tabIndex={-1}
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 40, scale: 0.98 }}
        animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
        exit={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.99 }}
        transition={{ duration: reduce ? 0.15 : 0.32, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-h-[92dvh] w-full max-w-2xl overflow-y-auto rounded-t-[24px] bg-sv-cream p-6 shadow-2xl outline-none sm:rounded-[24px] sm:p-10"
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow mb-2 text-sv-orange">BOOK OUR SERVICE</p>
            <h3 className="font-display text-3xl text-sv-charcoal">
              Book Your Date
            </h3>
            <p className="mt-1 text-sm text-sv-muted">
              Share a few details and we&apos;ll reach out on WhatsApp within a few
              hours.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking form"
            className="shrink-0 rounded-full border border-sv-border p-2 text-sv-muted transition-colors hover:border-sv-orange hover:text-sv-orange"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="field-label">
            <span>Full Name *</span>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="field"
            />
          </label>

          <label className="field-label">
            <span>Email *</span>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="field"
            />
          </label>

          <label className="field-label">
            <span>Phone / WhatsApp *</span>
            <input
              required
              type="tel"
              inputMode="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 XXXXX XXXXX"
              className="field"
            />
          </label>

          <label className="field-label">
            <span>Event Type *</span>
            <select
              required
              value={eventType}
              onChange={(e) => setEventType(e.target.value)}
              className="field"
            >
              <option value="" disabled>
                Select event type
              </option>
              {eventTypes.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </label>

          <label className="field-label">
            <span>Event Date</span>
            <input
              type="date"
              value={eventDate}
              onChange={(e) => setEventDate(e.target.value)}
              className="field"
            />
          </label>

          <label className="field-label">
            <span>Number of Sessions</span>
            <input
              type="number"
              min={1}
              max={10}
              value={sessions}
              onChange={(e) => setSessions(e.target.value)}
              className="field"
            />
          </label>

          <label className="field-label sm:col-span-2">
            <span>Package of Interest</span>
            <select
              value={packageId}
              onChange={(e) => setPackageId(e.target.value)}
              className="field"
            >
              <option value="">Not sure yet</option>
              {packages.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} — {p.price}
                </option>
              ))}
            </select>
          </label>

          <label className="field-label sm:col-span-2">
            <span>Message</span>
            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us a little about your celebration…"
              className="field resize-none"
            />
          </label>

          <div className="mt-2 flex flex-col gap-3 sm:col-span-2">
            <button
              type="submit"
              disabled={status === "sending" || status === "success"}
              className="btn-primary w-full disabled:opacity-60"
              aria-label="Send booking enquiry"
            >
              {status === "sending"
                ? "Sending…"
                : status === "success"
                  ? "Enquiry Sent ✓"
                  : "Send Enquiry →"}
            </button>
            {statusMessage && (
              <p
                role="status"
                className={`text-center text-xs font-medium ${
                  status === "success" ? "text-green-700" : "text-red-600"
                }`}
              >
                {statusMessage}
              </p>
            )}
            {status === "error" && whatsappFallbackUrl && (
              <a
                href={whatsappFallbackUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1ebe57]"
              >
                <WhatsAppIcon className="h-4 w-4" aria-hidden="true" />
                Send via WhatsApp instead
              </a>
            )}
            <p className="text-center text-xs text-sv-muted">
              Prefer to talk?{" "}
              <a href={site.phoneHref} className="font-semibold text-sv-orange">
                Call {site.phoneDisplay}
              </a>{" "}
              or{" "}
              <a
                href={buildWhatsAppUrl(
                  "Hi SV Studios! I'd like to book your photography service.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-sv-orange"
              >
                WhatsApp us
              </a>
              .
            </p>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}

/** Prefixed WhatsApp deep link used anywhere a raw anchor is enough. */
export function bookingWhatsAppHref(message: string): string {
  return buildWhatsAppUrl(message);
}