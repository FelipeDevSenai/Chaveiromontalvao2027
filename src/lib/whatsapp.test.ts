import { describe, expect, it } from "vitest";

import { SERVICES } from "@/config/services";
import { WHATSAPP_MESSAGES } from "@/config/site";
import { whatsappLink } from "@/lib/whatsapp";

describe("WhatsApp links", () => {
  it("always point to the official number 5511954045798", () => {
    expect(whatsappLink()).toMatch(/^https:\/\/wa\.me\/5511954045798\?text=/);
  });

  it("encode the general quotation message so it decodes back exactly", () => {
    const url = new URL(whatsappLink(WHATSAPP_MESSAGES.general));
    expect(url.searchParams.get("text")).toBe(
      "Olá! Gostaria de solicitar um orçamento da Montalvão Prime.",
    );
  });

  it("list exactly the 11 services, each with its own pre-filled message", () => {
    expect(SERVICES).toHaveLength(11);
    const messages = new Set(SERVICES.map((s) => s.message));
    expect(messages.size).toBe(11);
  });
});
