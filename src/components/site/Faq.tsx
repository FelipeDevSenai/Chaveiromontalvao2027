import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";

import { COMPANY, WHATSAPP_MESSAGES } from "@/config/site";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { WhatsAppLink } from "./WhatsAppLink";

const FAQS = [
  {
    q: "Como funciona o orçamento?",
    a: "Tudo é feito pelo WhatsApp. Descreva o que você precisa e, se possível, envie uma foto e sua localização. Cada serviço depende do veículo, da fechadura e do endereço, por isso retornamos com um valor personalizado.",
  },
  {
    q: "Vocês atendem mesmo 24 horas?",
    a: `Sim. A ${COMPANY.name} atende ${COMPANY.availability}, inclusive de madrugada, aos fins de semana e feriados.`,
  },
  {
    q: "Quais regiões vocês atendem?",
    a: `Atendemos ${COMPANY.serviceArea}. Envie sua localização pelo WhatsApp e confirmamos o atendimento no seu endereço.`,
  },
  {
    q: "A abertura causa danos ao veículo ou à porta?",
    a: "Não. Trabalhamos com cunhas infláveis, extratores e ferramentas profissionais desenvolvidas para preservar a pintura, os vidros e as fechaduras.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative bg-secondary/50 py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading
            align="left"
            eyebrow="Dúvidas"
            title={
              <>
                Perguntas <em className="font-light text-pine">frequentes</em>
              </>
            }
            description="O essencial antes de nos chamar. Ficou alguma dúvida? Responda direto no WhatsApp."
          />
          <Reveal delay={0.15} className="mt-8">
            <WhatsAppLink message={WHATSAPP_MESSAGES.general} arrow className="group">
              Falar no WhatsApp
            </WhatsAppLink>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-7">
          <ul className="divide-y divide-border overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
            {FAQS.map((item, i) => {
              const isOpen = open === i;
              return (
                <li key={item.q}>
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-6 px-6 py-6 text-left transition-colors hover:bg-muted/50 sm:px-8"
                  >
                    <span className="font-display text-lg text-forest sm:text-xl">{item.q}</span>
                    <span
                      className={cn(
                        "grid size-9 shrink-0 place-items-center rounded-full border border-pine/25 text-forest transition-all duration-500",
                        isOpen && "rotate-45 bg-forest text-beige",
                      )}
                    >
                      <Plus className="size-4" />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-6 leading-relaxed text-muted-foreground sm:px-8">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
