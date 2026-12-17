import { motion, useScroll, useTransform } from "framer-motion";
import { Clock, EyeOff, Quote, ShieldCheck } from "lucide-react";
import { useRef } from "react";

import { ABOUT_IMAGE, COMPANY } from "@/config/site";
import { fadeUp, Reveal, stagger } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const PILLARS = [
  {
    icon: ShieldCheck,
    title: "Precisão, sem danos",
    text: "Ferramentas profissionais e técnica refinada para abrir sem marcas na porta, na pintura ou na fechadura.",
  },
  {
    icon: Clock,
    title: "Disponibilidade total",
    text: "Madrugada, fim de semana ou feriado: respondemos rápido e vamos até você.",
  },
  {
    icon: EyeOff,
    title: "Discrição e respeito",
    text: "Seu patrimônio e sua privacidade tratados com a seriedade que merecem.",
  },
];

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);

  return (
    <section
      id="sobre"
      className="relative isolate overflow-hidden bg-forest-gradient py-24 text-beige grain sm:py-32"
    >
      <div className="absolute inset-0 -z-10 grid-lines" aria-hidden />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-6 -z-10 select-none font-display text-[clamp(10rem,28vw,24rem)] font-light italic leading-none text-beige/[0.035]"
      >
        24/7
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-20 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        {/* Foto */}
        <Reveal ref={ref} className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
          <div
            className="absolute -left-4 -top-4 h-full w-full rounded-[2rem] border border-beige/20 sm:-left-6 sm:-top-6"
            aria-hidden
          />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-glow">
            <motion.img
              style={{ y, scale: 1.16 }}
              src={ABOUT_IMAGE.src}
              alt={ABOUT_IMAGE.alt}
              width={ABOUT_IMAGE.width}
              height={ABOUT_IMAGE.height}
              loading="lazy"
              className="absolute inset-0 size-full object-cover object-[50%_65%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest/50 via-transparent to-transparent" />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="absolute -bottom-8 right-3 max-w-[16rem] rounded-3xl bg-beige p-6 text-forest shadow-elegant sm:-right-6"
          >
            <Quote className="size-6 text-pine" />
            <p className="mt-3 font-display text-lg leading-snug">
              Cada porta que abrimos devolve a tranquilidade de alguém.
            </p>
            <p className="eyebrow mt-4 text-pine/70">{COMPANY.name}</p>
          </motion.div>
        </Reveal>

        {/* Texto */}
        <div className="lg:col-span-7 lg:pl-6">
          <SectionHeading
            tone="light"
            align="left"
            eyebrow="Sobre nós"
            title={
              <>
                Segurança que se constrói com{" "}
                <em className="font-light text-brass-gradient">cuidado e técnica.</em>
              </>
            }
          />
          <Reveal delay={0.1} className="mt-6 max-w-xl text-lg leading-relaxed text-beige/75">
            <p>
              A {COMPANY.name} atende {COMPANY.serviceArea}, {COMPANY.availability}. Unimos
              conhecimento técnico, ferramentas profissionais e atenção verdadeira para devolver o
              acesso ao seu carro ou à sua casa — com agilidade e sem imprevistos.
            </p>
          </Reveal>

          <motion.ul
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="mt-10 grid gap-4"
          >
            {PILLARS.map(({ icon: Icon, title, text }) => (
              <motion.li
                key={title}
                variants={fadeUp}
                className="group flex gap-5 rounded-2xl border border-beige/10 bg-beige/[0.04] p-5 backdrop-blur transition-all duration-500 hover:border-beige/30 hover:bg-beige/[0.08]"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-beige text-forest transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6">
                  <Icon className="size-5" strokeWidth={1.6} />
                </span>
                <div>
                  <h3 className="font-display text-xl text-beige">{title}</h3>
                  <p className="mt-1 leading-relaxed text-beige/65">{text}</p>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
