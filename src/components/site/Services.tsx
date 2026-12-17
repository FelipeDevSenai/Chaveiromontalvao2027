import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { SERVICES, type Service } from "@/config/services";
import { cn } from "@/lib/utils";
import { whatsappLink } from "@/lib/whatsapp";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { WhatsAppIcon } from "./WhatsAppIcon";

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const Icon = service.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-border bg-card shadow-soft transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-2 hover:border-pine/30 hover:shadow-elegant"
    >
      {/* Imagem */}
      <div className="relative">
        <div
          className={cn(
            "relative aspect-square overflow-hidden bg-forest",
            !service.image && "bg-forest-gradient grain",
          )}
        >
          {service.image ? (
            <>
              <img
                src={service.image.src}
                alt={service.image.alt}
                width={1000}
                height={1333}
                loading="lazy"
                style={{ objectPosition: service.image.position }}
                className="size-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest/75 via-forest/0 to-forest/45" />
            </>
          ) : (
            <>
              <div className="absolute inset-0 grid-lines" aria-hidden />
              <div
                className="absolute -right-10 -top-10 size-48 rounded-full bg-sand/10 blur-3xl transition-transform duration-700 group-hover:scale-150"
                aria-hidden
              />
              <div className="absolute inset-0 grid place-items-center" aria-hidden>
                <Icon
                  className="size-24 text-beige/25 transition-all duration-[1.2s] ease-out group-hover:scale-110 group-hover:-rotate-6 group-hover:text-beige/40"
                  strokeWidth={0.9}
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-forest/60 via-transparent to-transparent" />
            </>
          )}

          <span className="eyebrow absolute left-5 top-5 max-w-[70%] rounded-full border border-beige/25 bg-forest/50 px-3.5 py-1.5 !text-[0.62rem] text-beige backdrop-blur-md">
            {service.highlight}
          </span>
          <span className="absolute right-5 top-4 font-display text-4xl font-light text-beige/80">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
        <span className="absolute -bottom-7 left-6 z-10 grid size-14 place-items-center rounded-2xl bg-forest text-beige shadow-elegant ring-4 ring-card transition-all duration-500 group-hover:-rotate-6 group-hover:bg-pine">
          <Icon className="size-6" strokeWidth={1.5} />
        </span>
      </div>

      {/* Conteúdo */}
      <div className="flex flex-1 flex-col px-6 pb-6 pt-12 sm:px-7 sm:pb-7">
        <span className="eyebrow text-pine/70">{service.eyebrow}</span>
        <h3 className="mt-2 text-[1.6rem] font-medium leading-tight text-forest">
          {service.title}
        </h3>
        <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-muted-foreground">
          {service.description}
        </p>

        <a
          href={whatsappLink(service.message)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Solicitar orçamento de ${service.title} no WhatsApp`}
          className="mt-7 flex items-center justify-between rounded-full border border-forest/15 bg-background/60 py-2 pl-4 pr-2 text-sm font-semibold text-forest transition-all duration-300 hover:border-forest hover:bg-forest hover:text-beige"
        >
          <span className="flex items-center gap-2">
            <WhatsAppIcon className="size-4" />
            Solicitar orçamento
          </span>
          <span className="grid size-8 place-items-center rounded-full bg-forest text-beige transition-transform duration-300 group-hover:rotate-45">
            <ArrowUpRight className="size-4" />
          </span>
        </a>
      </div>
    </motion.article>
  );
}

export function Services() {
  const total = SERVICES.length;
  const last = total - 1;
  const remainder = total % 3; // quantos cards sobram na última linha (desktop)

  return (
    <section id="servicos" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Serviços"
          title={
            <>
              Serviços completos, <em className="font-light text-pine">execução impecável.</em>
            </>
          }
          description="Residencial, automotivo e digital: soluções executadas com precisão, discrição e atenção a cada detalhe, de dia ou de madrugada."
        />

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-6 lg:gap-7">
          {SERVICES.map((service, i) => (
            <div
              key={service.title}
              className={cn(
                "h-full lg:col-span-2",
                // Tablet: se o total for ímpar, o último card fica centralizado.
                i === last &&
                  total % 2 === 1 &&
                  "md:col-span-2 md:mx-auto md:w-[calc(50%-1rem)] lg:mx-0 lg:w-auto",
                // Desktop: última linha com 1 ou 2 cards fica centralizada.
                remainder === 1 && i === last && "lg:col-start-3",
                remainder === 2 && i === total - 2 && "lg:col-start-2",
              )}
            >
              <ServiceCard service={service} index={i} />
            </div>
          ))}
        </div>

        <Reveal className="mt-14 text-center">
          <p className="text-sm text-muted-foreground">
            Cada serviço é orçado de forma personalizada, diretamente pelo WhatsApp.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
