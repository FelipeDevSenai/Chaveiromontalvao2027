import { afterEach, describe, expect, it, vi } from "vitest";

import { GOOGLE_ADS_CONVERSION_EVENT } from "@/config/site";
import { isWhatsAppLinkClick, trackWhatsAppConversion } from "./analytics";

afterEach(() => {
  delete window.gtag;
});

describe("trackWhatsAppConversion", () => {
  it("sends the Google Ads conversion event", () => {
    window.gtag = vi.fn();
    trackWhatsAppConversion();
    expect(window.gtag).toHaveBeenCalledWith("event", GOOGLE_ADS_CONVERSION_EVENT);
  });

  it("does nothing when the tag is not loaded", () => {
    expect(() => trackWhatsAppConversion()).not.toThrow();
  });
});

describe("isWhatsAppLinkClick", () => {
  it("matches clicks on (or inside) wa.me links only", () => {
    document.body.innerHTML = `
      <a id="wa" href="https://wa.me/5511954045798?text=oi"><span id="inner">x</span></a>
      <a id="other" href="https://instagram.com/x">y</a>`;
    expect(isWhatsAppLinkClick(document.getElementById("wa"))).toBe(true);
    expect(isWhatsAppLinkClick(document.getElementById("inner"))).toBe(true);
    expect(isWhatsAppLinkClick(document.getElementById("other"))).toBe(false);
  });
});
