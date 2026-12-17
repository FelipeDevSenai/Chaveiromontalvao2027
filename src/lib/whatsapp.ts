import { WHATSAPP_URL, WHATSAPP_MESSAGES } from "@/config/site";

/** Builds a WhatsApp link to the official number with a correctly encoded pre-filled message. */
export function whatsappLink(message: string = WHATSAPP_MESSAGES.general): string {
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
}

/** Pre-filled message identifying a specific service. */
export function serviceMessage(serviceTitle: string): string {
  return `Olá! Tenho interesse no serviço "${serviceTitle}" da Montalvão Prime. Gostaria de solicitar um orçamento.`;
}
