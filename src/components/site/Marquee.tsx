import { KeyRound } from "lucide-react";

import { SERVICES } from "@/config/services";

/** Separador animado entre seções: uma fita contínua com os serviços. */
export function Marquee() {
  const items = [...SERVICES, ...SERVICES];
  return (
    <div className="relative overflow-hidden border-y border-forest/10 bg-sand py-5" aria-hidden>
      <div className="flex w-max animate-marquee items-center gap-10 hover:[animation-play-state:paused]">
        {items.map((s, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap">
            <span className="font-display text-xl italic text-forest sm:text-2xl">{s.title}</span>
            <KeyRound className="size-4 text-pine/50" />
          </span>
        ))}
      </div>
    </div>
  );
}
