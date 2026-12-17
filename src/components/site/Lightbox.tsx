import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect } from "react";

import type { GalleryImage } from "@/config/gallery";

interface LightboxProps {
  images: GalleryImage[];
  index: number | null;
  onClose: () => void;
  onChange: (index: number) => void;
}

export function Lightbox({ images, index, onClose, onChange }: LightboxProps) {
  const open = index !== null;
  const count = images.length;
  const prev = () => index !== null && onChange((index - 1 + count) % count);
  const next = () => index !== null && onChange((index + 1) % count);
  const current = index !== null ? images[index] : undefined;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, index]);

  return (
    <AnimatePresence>
      {open && index !== null && current && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex flex-col bg-forest/95 backdrop-blur-xl"
          onClick={onClose}
        >
          <div className="flex items-center justify-between px-5 py-4 text-beige sm:px-8">
            <span className="eyebrow text-sand/80">
              {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
            </span>
            <button
              onClick={onClose}
              aria-label="Fechar"
              className="grid size-11 place-items-center rounded-full border border-beige/20 transition-colors hover:bg-beige hover:text-forest"
            >
              <X className="size-5" />
            </button>
          </div>

          <div className="relative flex flex-1 items-center justify-center px-4 pb-6 sm:px-20">
            <AnimatePresence mode="wait" initial={false}>
              <motion.img
                key={current.src}
                src={current.src}
                alt={current.alt}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.6}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -80) next();
                  else if (info.offset.x > 80) prev();
                }}
                onClick={(e) => e.stopPropagation()}
                className="max-h-[75svh] w-auto max-w-full cursor-grab rounded-2xl object-contain shadow-glow active:cursor-grabbing"
              />
            </AnimatePresence>

            {[
              { fn: prev, icon: ChevronLeft, label: "Imagem anterior", pos: "left-3 sm:left-6" },
              { fn: next, icon: ChevronRight, label: "Próxima imagem", pos: "right-3 sm:right-6" },
            ].map(({ fn, icon: Icon, label, pos }) => (
              <button
                key={label}
                aria-label={label}
                onClick={(e) => {
                  e.stopPropagation();
                  fn();
                }}
                className={`absolute top-1/2 hidden size-12 -translate-y-1/2 place-items-center rounded-full border border-beige/20 text-beige transition-colors hover:bg-beige hover:text-forest sm:grid ${pos}`}
              >
                <Icon className="size-5" />
              </button>
            ))}
          </div>

          <p className="px-5 pb-8 text-center font-display text-xl text-beige">{current.title}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
