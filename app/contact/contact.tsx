"use client";

import { ArrowRight, ArrowUpRight, Instagram, Mail } from "react-feather";
import { WhatsAppIcon } from "../whatsapp-icon";
import { PageLink } from "../page-transition";
import { useLanguage } from "../language";
import { SiteFooter } from "../site-footer";
import { contactEmail, whatsappUrl, instagramUrl } from "../contact-details";

export function ContactPage() {
  const { t, language } = useLanguage();
  const exportMessage = language === "en"
    ? "Hello, I would like information about your catalogue, samples, prices and export terms."
    : "Bonjour, je souhaite des informations sur votre catalogue, vos échantillons, vos prix et vos conditions export.";
  const localMessage = language === "en"
    ? "Hello, I would like to discuss a project in Morocco."
    : "Bonjour, je souhaite échanger avec vous sur un projet au Maroc.";
  const exportEmail = `mailto:${contactEmail}?subject=${encodeURIComponent(language === "en" ? "International project enquiry" : "Demande pour un projet international")}`;

  return <div className="site-shell contact-page" id="accueil">
    <main id="main-content">
      <section className="contact-introduction content-width" aria-labelledby="contact-title">
        <h1 id="contact-title">{t("Écrivez-")}<em>{t("nous.")}</em></h1>
        <p className="contact-introduction-lead">{t("Une question, un projet, une demande d’échantillons ? Choisissez le canal qui vous convient.")}</p>
      </section>
      <section className="contact-channels content-width" aria-label={t("Choisir votre contact")}>
        <article className="contact-channel contact-channel-international" aria-labelledby="international-contact-title">
          <p className="eyebrow">{t("À l’international")}</p>
          <h2 id="international-contact-title">{t("Acheteurs")}<br /><em>{t("internationaux.")}</em></h2>
          <p>{t("WhatsApp ou email : catalogue, échantillons, prix et conditions export.")}</p>
          <div className="contact-channel-actions">
            <a className="button contact-channel-primary" href={`${whatsappUrl}?text=${encodeURIComponent(exportMessage)}`} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={20} />WhatsApp<ArrowUpRight size={17} strokeWidth={1.5} aria-hidden="true" /></a>
            <a className="button contact-channel-secondary" href={exportEmail}><Mail size={18} strokeWidth={1.5} aria-hidden="true" />Email<ArrowRight size={17} strokeWidth={1.5} aria-hidden="true" /></a>
          </div>
          <PageLink className="contact-channel-more" href="/export">{t("Découvrir notre accompagnement export")}<ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" /></PageLink>
        </article>
        <article className="contact-channel contact-channel-morocco" aria-labelledby="morocco-contact-title">
          <p className="eyebrow">{t("Au Maroc")}</p>
          <h2 id="morocco-contact-title">{t("Parlons de")}<br /><em>{t("votre projet.")}</em></h2>
          <p>{t("Architectes et particuliers : voyez nos réalisations sur Instagram et écrivez-nous sur WhatsApp.")}</p>
          <div className="contact-channel-actions">
            <a className="button contact-channel-primary" href={instagramUrl} target="_blank" rel="noopener noreferrer"><Instagram size={18} strokeWidth={1.5} aria-hidden="true" />Instagram<ArrowUpRight size={17} strokeWidth={1.5} aria-hidden="true" /></a>
            <a className="button contact-channel-secondary" href={`${whatsappUrl}?text=${encodeURIComponent(localMessage)}`} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={20} />WhatsApp<ArrowUpRight size={17} strokeWidth={1.5} aria-hidden="true" /></a>
          </div>
          <p className="contact-channel-note">{t("Conseil, échantillons, devis. Imaginons ensemble votre composition.")}</p>
        </article>
      </section>
    </main>
    <SiteFooter />
  </div>;
}
