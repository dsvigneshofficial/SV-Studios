export {};

declare global {
  interface Window {
    gtag?: (
      command: "event" | "config" | "js" | "set",
      targetOrName: string,
      params?: Record<string, unknown>,
    ) => void;
  }
}