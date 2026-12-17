import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";

import { WHATSAPP_MESSAGES } from "@/config/site";
import { whatsappLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function FloatingWhatsApp() {
  const { scrollY } = useScroll();
  const [expanded, setExpanded] = useState(true);
  useMotionValueEvent(scrollY, "change", (y) => setExpanded(y < 300));

  return (
    <motion.a
      href={whatsappLink(WHATSAPP_MESSAGES.general)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Solicitar orçamento no WhatsApp"
      initial={{ opacity: 0, scale: 0.5, y: 40 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.4, type: "spring", stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.95 }}
      className="group fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 z-[60] flex items-center sm:right-6"
    >
      <span
        className="absolute right-0 size-14 animate-pulse-ring rounded-full bg-whatsapp sm:size-16"
        aria-hidden
      />
      <span className="relative flex h-14 items-center overflow-hidden rounded-full bg-whatsapp text-whatsapp-foreground shadow-elegant sm:h-16">
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.span
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: "auto", opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              className="hidden overflow-hidden whitespace-nowrap pl-6 text-sm font-bold sm:block"
            >
              Solicitar orçamento
            </motion.span>
          )}
        </AnimatePresence>
        <span className="grid size-14 place-items-center sm:size-16">
          <WhatsAppIcon className="size-7" />
        </span>
      </span>
    </motion.a>
  );
}
