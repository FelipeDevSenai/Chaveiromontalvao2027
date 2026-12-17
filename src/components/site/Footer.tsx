import { ArrowUp, Clock, Instagram, MapPin } from "lucide-react";

import { SERVICES } from "@/config/services";
import {
  COMPANY,
  INSTAGRAM_URL,
  NAV_LINKS,
  WHATSAPP_DISPLAY,
  WHATSAPP_MESSAGES,
} from "@/config/site";
import { whatsappLink } from "@/lib/whatsapp";
import { Logo } from "./Logo";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { WhatsAppLink } from "./WhatsAppLink";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-forest text-beige grain">
      <div className="mx-auto max-w-7xl px-5 pt-20 sm:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-6 max-w-sm leading-relaxed text-beige/65">
              {COMPANY.shortDescription}
            </p>
            <WhatsAppLink
              message={WHATSAPP_MESSAGES.general}
              variant="beige"
              className="mt-8"
              arrow
            >
              Solicitar orçamento
            </WhatsAppLink>
          </div>

          <div className="lg:col-span-2">
            <h3 className="eyebrow font-sans text-sand/60">Navegação</h3>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-beige/80 transition-colors hover:text-beige">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="eyebrow font-sans text-sand/60">Serviços</h3>
            <ul className="mt-5 space-y-3">
              {SERVICES.slice(0, 6).map((s) => (
                <li key={s.title}>
                  <a
                    href={whatsappLink(s.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-beige/80 transition-colors hover:text-beige"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
              <li>
                <a href="#servicos" className="text-sand underline-offset-4 hover:underline">
                  + {SERVICES.length - 6} outros serviços
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="eyebrow font-sans text-sand/60">Contato</h3>
            <ul className="mt-5 space-y-4 text-beige/80">
              <li>
                <a
                  href={whatsappLink(WHATSAPP_MESSAGES.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 transition-colors hover:text-beige"
                >
                  <WhatsAppIcon className="size-4 text-sand" /> {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 transition-colors hover:text-beige"
                >
                  <Instagram className="size-4 text-sand" /> Instagram
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="size-4 text-sand" /> 24 horas, todos os dias
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-1 size-4 shrink-0 text-sand" /> {COMPANY.serviceArea}
              </li>
            </ul>
          </div>
        </div>

        <p
          aria-hidden
          className="mt-20 select-none whitespace-nowrap text-center font-display text-[clamp(3rem,13vw,11rem)] font-light italic leading-none text-beige/[0.07]"
        >
          Montalvão Prime
        </p>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-beige/10 py-8 text-sm text-beige/50 sm:flex-row">
          <p>
            © {year} {COMPANY.name}. Todos os direitos reservados.
          </p>
          <p>Orçamentos pelo WhatsApp · {COMPANY.location}</p>
          <a
            href="#inicio"
            aria-label="Voltar ao topo"
            className="grid size-10 place-items-center rounded-full border border-beige/20 text-beige transition-all hover:-translate-y-1 hover:bg-beige hover:text-forest"
          >
            <ArrowUp className="size-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
