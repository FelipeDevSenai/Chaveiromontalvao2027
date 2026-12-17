import type { LucideIcon } from "lucide-react";
import {
  CarFront,
  Cog,
  Cpu,
  DoorClosed,
  Fingerprint,
  KeyRound,
  KeySquare,
  LockKeyhole,
  RotateCcwKey,
  ScanLine,
  Scissors,
} from "lucide-react";

import { WHATSAPP_MESSAGES } from "@/config/site";
import { serviceMessage } from "@/lib/whatsapp";

export interface Service {
  title: string;
  /** Categoria exibida acima do título. */
  eyebrow: "Residencial" | "Automotivo" | "Digital";
  description: string;
  /** Diferencial em destaque (selo sobre a imagem). */
  highlight: string;
  icon: LucideIcon;
  /**
   * Foto do serviço (opcional). Sem foto, o card exibe o painel de marca com o ícone.
   * Para adicionar uma foto depois: coloque o arquivo em /public/images/ e preencha aqui.
   * `position` ajusta o enquadramento (ex.: "50% 70%").
   */
  image?: { src: string; alt: string; position?: string };
  /** Mensagem pré-preenchida do WhatsApp para este serviço. */
  message: string;
}

/** ============ SERVIÇOS — edite títulos, descrições e fotos aqui ============ */
export const SERVICES: Service[] = [
  {
    title: "Abertura Residencial",
    eyebrow: "Residencial",
    description:
      "Trancado do lado de fora? Recuperamos o acesso com rapidez e discrição, preservando a porta e a fechadura.",
    highlight: "Atendimento discreto",
    icon: DoorClosed,
    image: {
      src: "/images/servico-residencial.jpg",
      alt: "Chaveiro segurando um molho de chaves diante de uma porta residencial",
      position: "75% 80%",
    },
    message: WHATSAPP_MESSAGES.residential,
  },
  {
    title: "Abertura de Fechadura Digital",
    eyebrow: "Digital",
    description:
      "Bateria descarregada, senha esquecida ou falha no sistema? Atendimento especializado para fechaduras eletrônicas.",
    highlight: "Fechaduras eletrônicas",
    icon: Fingerprint,
    image: {
      src: "/images/servico-digital.jpg",
      alt: "Fechadura digital preta com teclado numérico e leitor de biometria instalada em uma porta branca",
      position: "50% 30%",
    },
    message: serviceMessage("Abertura de Fechadura Digital"),
  },
  {
    title: "Abertura de Veículos",
    eyebrow: "Automotivo",
    description:
      "Chave dentro do carro? Abrimos com cunha inflável e ferramentas profissionais, sem riscos à pintura, vidros ou borrachas.",
    highlight: "Técnica sem danos",
    icon: CarFront,
    image: {
      src: "/images/servico-veiculos.jpg",
      alt: "Cunha inflável profissional posicionada na porta de um Chevrolet para abertura sem danos",
      position: "40% 65%",
    },
    message: WHATSAPP_MESSAGES.automotive,
  },
  {
    title: "Reparo de Ignição",
    eyebrow: "Automotivo",
    description:
      "Diagnóstico e reparo de cilindros de ignição gastos ou travados, para você voltar logo à estrada.",
    highlight: "Diagnóstico preciso",
    icon: Cog,
    image: {
      src: "/images/servico-ignicao.jpg",
      alt: "Chave canivete Honda diante do volante do veículo",
      position: "50% 80%",
    },
    message: serviceMessage("Reparo de Ignição"),
  },
  {
    title: "Troca de Miolo",
    eyebrow: "Residencial",
    description:
      "Substituição de miolos danificados ou desgastados por opções de alta segurança, sob medida para a sua porta.",
    highlight: "Alta segurança",
    icon: LockKeyhole,
    image: {
      src: "/images/servico-miolo.jpg",
      alt: "Porta de madeira com fechadura e miolos antigos nas mãos do chaveiro",
      position: "50% 100%",
    },
    message: serviceMessage("Troca de Miolo"),
  },
  {
    title: "Confecção de Chave Residencial",
    eyebrow: "Residencial",
    description:
      "Cópias precisas feitas com equipamentos profissionais, com encaixe perfeito logo na primeira vez.",
    highlight: "Cópia precisa",
    icon: Scissors,
    image: {
      src: "/images/servico-chave-residencial.jpg",
      alt: "Chave residencial com chaveiro azul segurada diante de uma porta de madeira",
      position: "50% 100%",
    },
    message: serviceMessage("Confecção de Chave Residencial"),
  },
  {
    title: "Confecção de Chave Codificada",
    eyebrow: "Automotivo",
    description:
      "Corte, chip e programação feitos sob medida para o sistema de segurança do seu veículo.",
    highlight: "Programação precisa",
    icon: Cpu,
    image: {
      src: "/images/galeria-06.jpg",
      alt: "Chave BMW na palma da mão diante do veículo, produzida pela Montalvão Prime",
      position: "55% 78%",
    },
    message: serviceMessage("Confecção de Chave Codificada"),
  },
  {
    title: "Troca de Fechadura",
    eyebrow: "Residencial",
    description:
      "Substituição completa de fechaduras de portas e portões, com opções para todos os níveis de segurança.",
    highlight: "Segurança sob medida",
    icon: KeySquare,
    image: {
      src: "/images/servico-fechadura.jpg",
      alt: "Maçaneta e cilindro de fechadura em uma porta branca, com a chave e uma peça de chave quebrada na mão do chaveiro",
      position: "50% 40%",
    },
    message: serviceMessage("Troca de Fechadura"),
  },
  {
    title: "Troca de Segredo",
    eyebrow: "Residencial",
    description:
      "Mude quem tem acesso sem trocar a fechadura: ideal após uma mudança de imóvel ou perda de chaves.",
    highlight: "Sem trocar a fechadura",
    icon: RotateCcwKey,
    image: {
      src: "/images/servico-segredo.jpg",
      alt: "Chaveiro mostrando um novo par de chaves diante da porta",
      position: "50% 50%",
    },
    message: serviceMessage("Troca de Segredo"),
  },
  {
    title: "Instalação de Fechadura Digital",
    eyebrow: "Digital",
    description:
      "Instalação e configuração profissional de fechaduras inteligentes, com senha, biometria ou aplicativo.",
    highlight: "Senha, biometria ou app",
    icon: ScanLine,
    image: {
      src: "/images/servico-digital.jpg",
      alt: "Fechadura digital preta com teclado numérico e leitor de biometria instalada em uma porta branca",
      position: "50% 30%",
    },
    message: serviceMessage("Instalação de Fechadura Digital"),
  },
  {
    title: "Chave Codificada",
    eyebrow: "Automotivo",
    description:
      "Chaves canivete, com chip e de presença, prontas para uso desde o primeiro acionamento.",
    highlight: "Canivete, chip e presença",
    icon: KeyRound,
    image: {
      src: "/images/servico-chaves.jpg",
      alt: "Duas chaves automotivas, uma canivete e uma simples, produzidas pela Montalvão Prime",
      position: "50% 60%",
    },
    message: WHATSAPP_MESSAGES.keys,
  },
];
