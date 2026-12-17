import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { Clock, MapPin } from "lucide-react";
import { useEffect, useState } from "react";

import { COMPANY, NAV_LINKS, WHATSAPP_MESSAGES } from "@/config/site";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";
import { WhatsAppLink } from "./WhatsAppLink";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#inicio");
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  // Highlight the section currently in view
  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.div
        style={{ scaleX: progress }}
        className="absolute inset-x-0 top-0 h-[2px] origin-left bg-brass"
        aria-hidden
      />
      <div
        className={cn(
          "transition-all duration-500",
          scrolled || open
            ? "border-b border-beige/10 bg-forest/90 py-3 shadow-soft backdrop-blur-xl"
            : "bg-transparent py-5",
        )}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <a href="#inicio" aria-label={`${COMPANY.name} — início`} onClick={() => setOpen(false)}>
            <Logo />
          </a>

          <ul className="hidden items-center gap-1 rounded-full border border-beige/10 bg-beige/5 p-1 backdrop-blur lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href} className="relative">
                {active === link.href && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-beige"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <a
                  href={link.href}
                  className={cn(
                    "relative z-10 block rounded-full px-4 py-2 text-sm font-medium transition-colors",
                    active === link.href ? "text-forest" : "text-beige/80 hover:text-beige",
                  )}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <WhatsAppLink
              message={WHATSAPP_MESSAGES.general}
              variant="beige"
              className="hidden sm:inline-flex"
            >
              Solicitar orçamento
            </WhatsAppLink>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              aria-expanded={open}
              className="relative grid size-11 place-items-center rounded-full border border-beige/25 text-beige lg:hidden"
            >
              <span className="sr-only">Menu</span>
              <motion.span
                animate={open ? { rotate: 45, y: 0 } : { rotate: 0, y: -4 }}
                className="absolute h-[1.5px] w-5 rounded bg-beige"
              />
              <motion.span
                animate={open ? { rotate: -45, y: 0, width: 20 } : { rotate: 0, y: 4, width: 14 }}
                className="absolute h-[1.5px] rounded bg-beige"
              />
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 top-0 -z-10 flex flex-col overflow-y-auto bg-forest-gradient px-6 pb-10 pt-28 grain lg:hidden"
          >
            <motion.ul
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.07, delayChildren: 0.2 } } }}
              className="flex flex-col"
            >
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.href}
                  variants={{ hidden: { opacity: 0, x: 30 }, show: { opacity: 1, x: 0 } }}
                  className="border-b border-beige/10"
                >
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline justify-between py-5 text-beige"
                  >
                    <span className="font-display text-4xl">{link.label}</span>
                    <span className="eyebrow text-sand/60">0{i + 1}</span>
                  </a>
                </motion.li>
              ))}
            </motion.ul>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 }}
              className="mt-10 space-y-6"
            >
              <WhatsAppLink
                message={WHATSAPP_MESSAGES.general}
                variant="beige"
                size="xl"
                className="w-full"
              >
                Solicitar orçamento
              </WhatsAppLink>
              <div className="flex flex-col gap-3 text-sm text-beige/70">
                <span className="flex items-center gap-2">
                  <Clock className="size-4" /> {COMPANY.availability}
                </span>
                <span className="flex items-center gap-2">
                  <MapPin className="size-4" /> {COMPANY.serviceArea}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
