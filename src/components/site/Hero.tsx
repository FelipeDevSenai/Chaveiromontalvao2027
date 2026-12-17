import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Car, DoorClosed, Fingerprint, KeyRound, MapPin } from "lucide-react";
import { useRef } from "react";

import { Button } from "@/components/ui/button";
import { COMPANY, HERO_IMAGE, WHATSAPP_MESSAGES } from "@/config/site";
import { WhatsAppLink } from "./WhatsAppLink";

const EASE = [0.22, 1, 0.36, 1] as const;

function RotatingBadge() {
  return (
    <div className="relative grid size-28 place-items-center rounded-full bg-beige text-forest shadow-glow sm:size-36">
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 size-full animate-spin-slow"
        aria-hidden
      >
        <defs>
          <path id="circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
        </defs>
        <text
          className="fill-forest text-[8px] font-bold uppercase"
          textLength="236"
          lengthAdjust="spacing"
        >
          <textPath href="#circle" textLength="236" lengthAdjust="spacing">
            Precisão · Discrição · Sem danos ·
          </textPath>
        </text>
      </svg>
      <div className="grid size-12 place-items-center rounded-full bg-forest text-beige sm:size-14">
        <span className="font-display text-base font-semibold sm:text-lg">24/7</span>
      </div>
    </div>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "6%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const words = ["MONTALVÃO", "PRIME"];

  return (
    <section
      id="inicio"
      ref={ref}
      className="relative isolate overflow-hidden bg-forest-gradient text-beige grain"
    >
      {/* Fundo animado */}
      <div className="absolute inset-0 -z-10 grid-lines" aria-hidden />
      <motion.div
        aria-hidden
        className="absolute -left-32 top-1/3 -z-10 size-[28rem] rounded-full bg-pine/60 blur-3xl"
        animate={{ x: [0, 60, 0], y: [0, -40, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="absolute -right-20 -top-20 -z-10 size-[22rem] rounded-full bg-sand/10 blur-3xl"
        animate={{ x: [0, -40, 0], y: [0, 50, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="mx-auto grid min-h-[100svh] max-w-7xl grid-cols-1 items-center gap-16 px-5 pb-24 pt-32 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:pb-24 lg:pt-36">
        <motion.div style={{ y: textY, opacity: fade }} className="min-w-0 lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="inline-flex items-center gap-3 rounded-full border border-beige/20 bg-beige/5 py-2 pl-3 pr-5 backdrop-blur"
          >
            <span className="relative flex size-2.5">
              <span className="absolute inset-0 animate-pulse-ring rounded-full bg-sand" />
              <span className="relative size-2.5 rounded-full bg-sand" />
            </span>
            <span className="eyebrow text-beige/90">Chaveiro 24 horas</span>
          </motion.div>

          <h1 className="mt-8 font-display font-medium leading-[0.88] tracking-[-0.035em]">
            <span className="sr-only">{COMPANY.nameUpper}</span>
            {words.map((word, wi) => (
              <span key={word} aria-hidden className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.1, delay: 0.15 + wi * 0.14, ease: EASE }}
                  className={
                    wi === 1
                      ? "block text-[clamp(2.8rem,11.5vw,7.5rem)] lg:text-[clamp(4rem,6.4vw,6rem)] italic font-light text-brass-gradient animate-shimmer"
                      : "block text-[clamp(2.8rem,11.5vw,7.5rem)] lg:text-[clamp(4rem,6.4vw,6rem)]"
                  }
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55, ease: EASE }}
            className="mt-7 max-w-xl font-display text-[1.35rem] leading-snug text-beige text-balance sm:text-3xl"
          >
            {COMPANY.tagline}
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.68, ease: EASE }}
            className="mt-4 max-w-lg text-base leading-relaxed text-beige/70 sm:text-lg"
          >
            {COMPANY.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.82, ease: EASE }}
            className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
          >
            <WhatsAppLink
              message={WHATSAPP_MESSAGES.general}
              variant="beige"
              size="xl"
              arrow
              className="group w-full sm:w-auto"
            >
              Solicitar orçamento
            </WhatsAppLink>
            <Button asChild variant="ghostLight" size="xl" className="w-full sm:w-auto">
              <a href="#servicos">Conhecer serviços</a>
            </Button>
          </motion.div>

          <motion.ul
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.1, delayChildren: 1 } } }}
            className="mt-12 flex flex-wrap gap-x-7 gap-y-3 text-sm text-beige/70"
          >
            {[
              { icon: Car, label: "Automotivo" },
              { icon: DoorClosed, label: "Residencial" },
              { icon: Fingerprint, label: "Fechaduras digitais" },
              { icon: KeyRound, label: "Chaves codificadas" },
            ].map(({ icon: Icon, label }) => (
              <motion.li
                key={label}
                variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
                className="flex items-center gap-2"
              >
                <Icon className="size-4 text-sand" strokeWidth={1.75} />
                {label}
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

        {/* Composição da imagem */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3, ease: EASE }}
          className="relative mx-auto w-full max-w-sm sm:max-w-md lg:col-span-5 lg:max-w-none"
        >
          <div
            className="absolute -inset-4 rounded-t-full border border-beige/15 sm:-inset-6"
            aria-hidden
          />
          <div className="relative aspect-[4/5] overflow-hidden rounded-b-[2rem] rounded-t-full shadow-glow">
            <motion.img
              style={{ y: imageY, scale: 1.08 }}
              src={HERO_IMAGE.src}
              width={HERO_IMAGE.width}
              height={HERO_IMAGE.height}
              alt={HERO_IMAGE.alt}
              fetchPriority="high"
              className="absolute inset-0 size-full object-cover object-[50%_100%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest/70 via-transparent to-transparent" />
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.6, rotate: -30 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 1, ease: EASE }}
            className="absolute -right-2 top-8 sm:-right-6"
          >
            <RotatingBadge />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.2, ease: EASE }}
            className="absolute -bottom-5 left-6 right-6 flex items-center justify-center gap-2 rounded-full bg-beige px-5 py-3 text-forest shadow-elegant"
          >
            <MapPin className="size-4" />
            <span className="text-xs font-bold uppercase tracking-[0.16em]">
              {COMPANY.serviceArea}
            </span>
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#servicos"
        aria-label="Rolar até os serviços"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-beige/50 transition-colors hover:text-beige lg:flex"
      >
        <span className="eyebrow !text-[0.6rem]">Role</span>
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.8, repeat: Infinity }}>
          <ArrowDown className="size-4" />
        </motion.span>
      </motion.a>
    </section>
  );
}
