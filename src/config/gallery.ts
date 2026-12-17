/**
 * ============================================================
 *  GALERIA — EXATAMENTE 6 IMAGENS
 *  Para usar outras fotos, substitua os arquivos em /public/images/
 *  mantendo os mesmos nomes. Nenhuma alteração de código é necessária.
 * ============================================================
 */

export interface GalleryImage {
  src: string;
  title: string;
  alt: string;
}

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    src: "/images/galeria-01.jpg",
    title: "Abertura de utilitário",
    alt: "Cunha inflável e extrator posicionados na porta de um utilitário branco, em dia de chuva",
  },
  {
    src: "/images/galeria-02.jpg",
    title: "Atendimento noturno",
    alt: "Abertura de veículo durante a noite com ferramentas profissionais da Montalvão Prime",
  },
  {
    src: "/images/galeria-03.jpg",
    title: "Ferramentas de precisão",
    alt: "Ferramenta de precisão usada para abrir portas sem danos",
  },
  {
    src: "/images/galeria-04.jpg",
    title: "Abertura com cunha",
    alt: "Cunha inflável e bomba posicionadas na porta de um Chevrolet para abertura sem danos",
  },
  {
    src: "/images/galeria-05.jpg",
    title: "Chave de presença",
    alt: "Chave de presença de um veículo Chevrolet produzida pela Montalvão Prime",
  },
  {
    src: "/images/galeria-06.jpg",
    title: "Chave codificada",
    alt: "Chave BMW na palma da mão diante do veículo, produzida pela Montalvão Prime",
  },
];
