import { motion } from "framer-motion";
import { FileText, MessageCircle, Wrench } from "lucide-react";

import { WHATSAPP_MESSAGES } from "@/config/site";
import { SectionHeading } from "./SectionHeading";
import { WhatsAppLink } from "./WhatsAppLink";

const STEPS = [
  {
    icon: MessageCircle,
    title: "Fale conosco",
    text: "Chame no WhatsApp e conte o que aconteceu. Se possível, envie sua localização e uma foto.",
  },
  {
    icon: FileText,
    title: "Receba o orçamento",
    text: "Retornamos com um valor claro e personalizado, antes de qualquer serviço começar.",
  },
  {
    icon: Wrench,
    title: "Resolvemos",
    text: "Nossa equipe vai até você e executa o serviço com cuidado, precisão e discrição.",
  },
];

export function Process() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Como funciona"
          title={
            <>
              Da mensagem à solução em <em className="font-light text-pine">três passos.</em>
            </>
          }
          description="Sem formulários e sem burocracia: tudo acontece em uma única conversa pelo WhatsApp."
        />

        <div className="relative mx-auto mt-16 max-w-5xl">
          <motion.div
            aria-hidden
            className="absolute left-7 top-0 h-full w-px origin-top bg-gradient-to-b from-pine/50 via-pine/20 to-transparent md:left-[16.66%] md:right-[16.66%] md:top-7 md:h-px md:w-auto md:origin-left md:bg-gradient-to-r md:from-pine/40 md:via-pine/40 md:to-pine/40"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          />
          <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
            {STEPS.map(({ icon: Icon, title, text }, i) => (
              <motion.li
                key={title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="group relative flex gap-6 md:flex-col md:items-center md:text-center"
              >
                <span className="relative z-10 grid size-14 shrink-0 place-items-center rounded-full border border-pine/30 bg-background text-forest shadow-soft transition-all duration-500 group-hover:bg-forest group-hover:text-beige">
                  <Icon className="size-5" strokeWidth={1.6} />
                  <span className="absolute -right-1 -top-1 grid size-6 place-items-center rounded-full bg-sand text-[0.65rem] font-bold text-forest">
                    {i + 1}
                  </span>
                </span>
                <div>
                  <h3 className="text-xl font-medium text-forest">{title}</h3>
                  <p className="mt-2 max-w-xs leading-relaxed text-muted-foreground">{text}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>

        <div className="mt-14 flex justify-center">
          <WhatsAppLink message={WHATSAPP_MESSAGES.general} size="xl" arrow className="group">
            Começar no WhatsApp
          </WhatsAppLink>
        </div>
      </div>
    </section>
  );
}
