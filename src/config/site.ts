/**
 * ============================================================
 *  MONTALVÃO PRIME — CONFIGURAÇÃO CENTRAL DO SITE
 *  Edite dados da empresa, links e contatos aqui.
 * ============================================================
 */

/** WhatsApp oficial (código do país + DDD + número, somente dígitos). */
export const WHATSAPP_NUMBER = "5511954045798";

/** Link base do WhatsApp oficial. */
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

/**
 * PERFIL DO INSTAGRAM — SUBSTITUA PELO PERFIL OFICIAL
 * Exemplo: "https://www.instagram.com/seu_usuario/"
 */
export const INSTAGRAM_URL = "https://www.instagram.com/chaveiromontalvao_prime/";

/** @ exibido no site (deixe vazio até ter o perfil). Exemplo: "@montalvaoprime" */
export const INSTAGRAM_HANDLE = "@chaveiromontalvao_prime";

export const COMPANY = {
  name: "Montalvão Prime",
  nameUpper: "MONTALVÃO PRIME",
  tagline: "O acesso de volta às suas mãos — com precisão, discrição e sem danos.",
  description:
    "Chaveiro residencial e automotivo em São Paulo e região, 24 horas por dia. Atendimento até você, com orçamento direto pelo WhatsApp.",
  shortDescription:
    "Chaveiro profissional residencial e automotivo em São Paulo e região, 24 horas por dia, 7 dias por semana.",
  availability: "24 horas por dia, 7 dias por semana",
  location: "São Paulo, Brasil",
  serviceArea: "São Paulo e região",
  /** Logo: informe o caminho de uma imagem (ex.: "/images/logo.png") para usar sua própria logo. */
  logoSrc: "" as string,
};

/** Mensagens pré-preenchidas do WhatsApp. */
export const WHATSAPP_MESSAGES = {
  general: "Olá! Gostaria de solicitar um orçamento da Montalvão Prime.",
  automotive: "Olá! Preciso de abertura de veículo. Vocês podem me ajudar?",
  keys: "Olá! Preciso de uma chave codificada para o meu veículo. Gostaria de solicitar um orçamento.",
  residential: "Olá! Preciso de abertura residencial. Vocês podem me ajudar?",
} as const;

export const CONTACT_NOTICE =
  "Orçamentos e agendamentos são realizados exclusivamente pelo WhatsApp, com atendimento personalizado.";

/** A ordem segue a ordem das seções na página. */
export const NAV_LINKS = [
  { label: "Início", href: "#inicio" },
  { label: "Serviços", href: "#servicos" },
  { label: "Sobre", href: "#sobre" },
  { label: "Galeria", href: "#galeria" },
  { label: "Contato", href: "#contato" },
] as const;

/** Fotos principais — substitua os arquivos em /public/images/ para trocar. */
export const HERO_IMAGE = {
  src: "/images/hero.jpg",
  width: 1000,
  height: 1333,
  alt: "Chave Audi na palma da mão, diante do volante do veículo",
};
export const ABOUT_IMAGE = {
  src: "/images/sobre.jpg",
  width: 1000,
  height: 1333,
  alt: "Chaveiro da Montalvão Prime segurando a chave de um Honda Civic durante atendimento noturno",
};

/** Número de telefone formatado para exibição. */
export const WHATSAPP_DISPLAY = "+55 (11) 95404-5798";

/**
 * GOOGLE ADS — ID da tag do Google e evento de conversão.
 * O ID vem do e-mail "Configurar uma tag do Google no seu site" (Google Ads).
 */
export const GOOGLE_ADS_ID = "AW-18579295783";

/** Evento de conversão "Solicitar cotação" — disparado ao clicar em qualquer botão do WhatsApp. */
export const GOOGLE_ADS_CONVERSION_EVENT = "ads_conversion_Solicitar_cota_o_1";
