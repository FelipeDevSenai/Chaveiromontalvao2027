import { GOOGLE_ADS_CONVERSION_EVENT } from "@/config/site";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/** Reports a "Solicitar cotação" conversion to Google Ads. No-op if the tag is blocked or not loaded. */
export function trackWhatsAppConversion(): void {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  try {
    window.gtag("event", GOOGLE_ADS_CONVERSION_EVENT);
  } catch {
    // Tracking must never break the click that opens WhatsApp.
  }
}

/** True when the clicked element is (inside) a link to the official WhatsApp. */
export function isWhatsAppLinkClick(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  const anchor = target.closest("a[href]");
  return !!anchor && anchor.getAttribute("href")!.startsWith("https://wa.me/");
}
