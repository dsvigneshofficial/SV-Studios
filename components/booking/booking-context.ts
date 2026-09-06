import { createContext, useContext } from "react";

export interface BookingContextValue {
  openBooking: (preset?: { packageId?: string | null; label?: string | null }) => void;
  closeBooking: () => void;
}

export const BookingContext = createContext<BookingContextValue | null>(null);

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used inside <BookingProvider>");
  return ctx;
}