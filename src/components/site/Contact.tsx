import { motion } from "framer-motion";
import { Clock, MapPin } from "lucide-react";

import { COMPANY, CONTACT_NOTICE, WHATSAPP_DISPLAY, WHATSAPP_MESSAGES } from "@/config/site";
import { whatsappLink } from "@/lib/whatsapp";
import { Reveal } from "./Reveal";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { WhatsAppLink } from "./WhatsAppLink";

export function Contact() {
  const info = [
    {
      icon: WhatsAppIcon,
      label: "WhatsApp",
      value: WHATSAPP_DISPLAY,
      href: whatsappLink(WHATSAPP_MESSAGES.general),
    },
    { icon: Clock, label: "Disponibilidade", value: "24 horas · 7 dias", href: undefined },
    { icon: MapPin, label: "Atendimento", value: COMPANY.serviceArea, href: undefined },
  ];

  return (
    <section id="contato" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[2.5rem] bg-forest-gradient px-6 py-16 text-beige shadow-elegant grain sm:px-12 sm:py-20 lg:px-20">
            <div className="absolute inset-0 -z-10 grid-lines" aria-hidden />
            <motion.div
              aria-hidden
              className="absolute -right-32 -top-32 -z-10 size-96 rounded-full border border-beige/10"
              animate={{ rotate: 360 }}
              transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            >
              <span className="absolute left-1/2 top-0 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sand" />
            </motion.div>
            <motion.div
              aria-hidden
              className="absolute -bottom-40 -left-20 -z-10 size-[30rem] rounded-full bg-pine/50 blur-3xl"
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            />

            <div className="mx-auto max-w-3xl text-center">
              <span className="eyebrow text-sand">Contato</span>
              <h2 className="mt-5 text-[clamp(2.2rem,6vw,4.5rem)] font-medium leading-[1.02] text-balance">
                Precisa de um chaveiro agora?{" "}
                <em className="font-light text-brass-gradient">Estamos a uma mensagem.</em>
              </h2>
              <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-beige/75">
                Conte o que aconteceu e envie sua localização. Respondemos com um orçamento
                personalizado e vamos até você.
              </p>

              <div className="relative mt-10 inline-flex w-full justify-center sm:w-auto">
                <WhatsAppLink
                  message={WHATSAPP_MESSAGES.general}
                  variant="whatsapp"
                  size="xl"
                  arrow
                  className="group relative min-h-16 w-full px-10 sm:w-auto sm:text-base"
                >
                  Solicitar orçamento agora
                </WhatsAppLink>
              </div>
              <p className="mx-auto mt-6 max-w-md text-sm text-beige/60">{CONTACT_NOTICE}</p>
            </div>

            <ul className="mx-auto mt-14 grid max-w-4xl gap-3 sm:grid-cols-3">
              {info.map(({ icon: Icon, label, value, href }) => {
                const content = (
                  <>
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-beige text-forest">
                      <Icon className="size-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="eyebrow block !text-[0.62rem] text-sand/60">{label}</span>
                      <span className="mt-1 block truncate font-medium text-beige">{value}</span>
                    </span>
                  </>
                );
                const cls =
                  "flex items-center gap-4 rounded-2xl border border-beige/10 bg-beige/5 p-4 text-left backdrop-blur transition-all duration-300";
                return (
                  <li key={label}>
                    {href ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${cls} hover:-translate-y-1 hover:border-beige/30 hover:bg-beige/10`}
                      >
                        {content}
                      </a>
                    ) : (
                      <div className={cls}>{content}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
