import { motion } from "framer-motion";
import { ArrowUpRight, Expand, Instagram } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { GALLERY_IMAGES } from "@/config/gallery";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/config/site";
import { cn } from "@/lib/utils";
import { Lightbox } from "./Lightbox";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <section id="galeria" className="relative overflow-hidden bg-beige-gradient py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Galeria"
            align="left"
            title={
              <>
                Trabalho real, <em className="font-light text-pine">resultado visível.</em>
              </>
            }
            description="Atendimentos reais, registrados no dia a dia — da abertura de veículos à produção de chaves."
          />
          <Reveal delay={0.15}>
            <Button asChild variant="ghostDark" size="pill" className="group">
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                <Instagram />
                {INSTAGRAM_HANDLE || "Ver no Instagram"}
                <ArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </Button>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 md:gap-6">
          {GALLERY_IMAGES.map((img, i) => (
            <motion.button
              key={img.src}
              type="button"
              onClick={() => setLightbox(i)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.8, delay: (i % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
              aria-label={`Ampliar: ${img.title}`}
              className={cn(
                "group relative block aspect-[3/4] w-full overflow-hidden rounded-[1.5rem] bg-forest shadow-elegant sm:rounded-[1.75rem]",
                i % 3 === 1 && "md:translate-y-10",
              )}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                width={720}
                height={960}
                draggable={false}
                className="size-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest/80 via-forest/0 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-left sm:p-6">
                <div>
                  <span className="eyebrow !text-[0.6rem] text-sand/80">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-1 font-display text-base leading-tight text-beige sm:text-xl">
                    {img.title}
                  </p>
                </div>
                <span className="hidden size-10 shrink-0 place-items-center rounded-full bg-beige text-forest opacity-0 transition-all duration-500 group-hover:opacity-100 group-focus-visible:opacity-100 sm:grid">
                  <Expand className="size-4" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
        <div className="hidden h-10 md:block" aria-hidden />
      </div>

      <Lightbox
        images={GALLERY_IMAGES}
        index={lightbox}
        onClose={() => setLightbox(null)}
        onChange={setLightbox}
      />
    </section>
  );
}
