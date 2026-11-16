"use client";

import { ArrowRight, Mail, MapPin, MessageCircle, Phone } from "react-feather";
import { useLanguage } from "./language";
import { contactEmail, contactPhone, contactPhoneHref, whatsappUrl } from "./contact-details";

function Arrow() { return <ArrowRight className="arrow" size={20} strokeWidth={1.5} aria-hidden="true" />; }

export function ContactSection({ asPage = false }: { asPage?: boolean }) {
  const { t } = useLanguage();
  const Heading = asPage ? "h1" : "h2";
  return (
        <section className={`enquiry-section${asPage ? " enquiry-page" : ""}`} id="contact" aria-labelledby="enquiry-heading">
          <div className="content-width enquiry-inner">
            <Heading id="enquiry-heading">{t("Parlons de ")}<em>{t("votre projet.")}</em></Heading>
            <p className="enquiry-lead">{t("Conseil, échantillons, devis. Imaginons ensemble votre composition.")}</p>
            <div className="enquiry-actions">
              <a className="button enquiry-whatsapp" href={whatsappUrl} target="_blank" rel="noopener noreferrer"><MessageCircle size={20} strokeWidth={1.5} aria-hidden="true" />WhatsApp<Arrow /></a>
              <a className="button" href={`mailto:${contactEmail}`}><Mail size={20} strokeWidth={1.5} aria-hidden="true" />Email<Arrow /></a>
            </div>
            <address className="enquiry-details">
              <a href={`mailto:${contactEmail}`}><Mail size={16} strokeWidth={1.5} aria-hidden="true" />{contactEmail}</a>
              <a href={contactPhoneHref}><Phone size={16} strokeWidth={1.5} aria-hidden="true" />{contactPhone}</a>
              <span><MapPin size={16} strokeWidth={1.5} aria-hidden="true" />{t("Casablanca, Maroc")}</span>
            </address>
            <p className="enquiry-note">{t("Production : 4 à 8 semaines selon commande. Livraison au Maroc et à l’international.")}</p>
          </div>
        </section>
  );
}
