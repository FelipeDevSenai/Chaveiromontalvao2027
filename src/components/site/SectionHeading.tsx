import { motion } from "framer-motion";

import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "dark",
  align = "center",
  className,
}: SectionHeadingProps) {
  const light = tone === "light";
  const center = align === "center";
  return (
    <Reveal className={cn("max-w-3xl", center && "mx-auto text-center", className)}>
      <div className={cn("flex items-center gap-3", center && "justify-center")}>
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className={cn("h-px w-10 origin-right", light ? "bg-sand/60" : "bg-pine/50")}
        />
        <span className={cn("eyebrow", light ? "text-sand" : "text-pine")}>{eyebrow}</span>
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className={cn(
            "h-px w-10 origin-left",
            light ? "bg-sand/60" : "bg-pine/50",
            !center && "hidden",
          )}
        />
      </div>
      <h2
        className={cn(
          "mt-5 text-[clamp(2.1rem,5.5vw,3.9rem)] font-medium leading-[1.04] text-balance",
          light ? "text-beige" : "text-forest",
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed sm:text-lg text-pretty",
            light ? "text-beige/75" : "text-muted-foreground",
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
