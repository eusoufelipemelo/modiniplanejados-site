import { WA_LINK } from "@/site.config";
import { WhatsAppIcon } from "./icons";

/** Botão fixo de WhatsApp, verde como no site anterior, com o mesmo link dos botões. */
export function WhatsAppFloat() {
  return (
    <a href={WA_LINK} target="_blank" rel="noopener" aria-label="Conversar pelo WhatsApp" className="whats">
      <WhatsAppIcon width={30} height={30} />
    </a>
  );
}
