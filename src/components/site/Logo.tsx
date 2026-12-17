import { KeyRound } from "lucide-react";

import { COMPANY } from "@/config/site";
import { cn } from "@/lib/utils";

/** Brand mark. Set COMPANY.logoSrc in src/config/site.ts to use your own logo image. */
export function Logo({
  tone = "light",
  className,
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  const light = tone === "light";
  return (
    <span className={cn("group inline-flex items-center gap-3", className)}>
      {COMPANY.logoSrc ? (
        <img src={COMPANY.logoSrc} alt={COMPANY.name} className="h-10 w-auto" />
      ) : (
        <span
          className={cn(
            "relative grid size-10 place-items-center rounded-full border transition-transform duration-500 group-hover:rotate-[-20deg]",
            light
              ? "border-beige/40 bg-beige/10 text-beige"
              : "border-forest/20 bg-forest text-beige",
          )}
        >
          <KeyRound className="size-[18px]" strokeWidth={1.75} />
        </span>
      )}
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-lg font-semibold tracking-[0.08em]",
            light ? "text-beige" : "text-forest",
          )}
        >
          MONTALVÃO
        </span>
        <span
          className={cn(
            "eyebrow mt-1 !text-[0.6rem] !tracking-[0.5em]",
            light ? "text-sand/70" : "text-pine/70",
          )}
        >
          Prime · 24h
        </span>
      </span>
    </span>
  );
}
