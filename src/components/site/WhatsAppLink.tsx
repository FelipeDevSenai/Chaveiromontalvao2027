import { ArrowUpRight } from "lucide-react";

import { Button, type ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { whatsappLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

interface WhatsAppLinkProps extends Pick<ButtonProps, "variant" | "size" | "className"> {
  message?: string;
  children: React.ReactNode;
  arrow?: boolean;
}

/** Every quote/contact action on the site goes through this link to the official WhatsApp. */
export function WhatsAppLink({
  message,
  children,
  variant = "forest",
  size = "pill",
  arrow = false,
  className,
}: WhatsAppLinkProps) {
  return (
    <Button asChild variant={variant} size={size} className={cn("group", className)}>
      <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer">
        <WhatsAppIcon />
        <span>{children}</span>
        {arrow && (
          <ArrowUpRight className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        )}
      </a>
    </Button>
  );
}
