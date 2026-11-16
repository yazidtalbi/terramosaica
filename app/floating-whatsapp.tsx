"use client";

import { WhatsAppIcon } from "./whatsapp-icon";
import { useLanguage } from "./language";
import { whatsappUrl } from "./contact-details";

export function FloatingWhatsApp() {
  const { t } = useLanguage();
  return (
      <a className="samples-whatsapp" href={`${whatsappUrl}?text=${encodeURIComponent(t("Bonjour, je souhaite demander des échantillons pour mon projet."))}`} target="_blank" rel="noopener noreferrer">
        <span className="samples-whatsapp-icon" aria-hidden="true">
          <WhatsAppIcon />
        </span>
        <span>{t("Échantillons")}</span>
      </a>
  );
}
