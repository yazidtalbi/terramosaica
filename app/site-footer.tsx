"use client";

import { PageLink } from "./page-transition";
import Image from "next/image";
import { Facebook, Instagram, Mail, ArrowUpRight } from "react-feather";
import { instagramUrl } from "./contact-details";
import { useLanguage } from "./language";
import brandLogo from "./public/logo.png";
import footerPhoto0 from "./public/footer/Capture d’écran 2026-11-10 à 15.34.16.png";
import footerPhoto1 from "./public/footer/Capture d’écran 2026-11-10 à 15.34.29.png";
import footerPhoto2 from "./public/footer/Capture d’écran 2026-11-10 à 15.34.38.png";
import footerPhoto3 from "./public/footer/Capture d’écran 2026-11-10 à 15.34.48.png";
import footerPhoto4 from "./public/footer/Capture d’écran 2026-11-10 à 15.35.04.png";
const footerImages = [footerPhoto0, footerPhoto1, footerPhoto2, footerPhoto3, footerPhoto4];
export function SiteFooter() {
const { t } = useLanguage();
return <>
      <div className="footer-gallery" role="region" aria-label={t("L’univers Terra Mosaica en images")}>
        {footerImages.map((image) => (
          <div className="footer-gallery-image" key={image.src}>
            <Image src={image} alt="" fill sizes="20vw" placeholder="blur" />
          </div>
        ))}
      </div>

      <footer className="footer" id="export">
        <div className="footer-inner content-width">
          <div className="footer-layout">
            <PageLink href="/" className="footer-lockup" aria-label={t("Terra Mosaica, accueil")}><span className="brand-logo"><Image src={brandLogo} alt="" sizes="300px" /></span></PageLink>
            <nav className="footer-links" aria-label={t("Navigation de pied de page")}>
              <p>Menu</p>
              <PageLink href="/collections">Collections</PageLink>
              <PageLink href="/savoir-faire">{t("Savoir-faire")}</PageLink>
              <PageLink href="/#histoire">{t("Notre histoire")}</PageLink>
            </nav>
            <nav className="footer-links" aria-label={t("Nos services")}>
              <p>Services</p>
              <PageLink href="/contact">{t("Sur mesure")}</PageLink>
              <PageLink href="/export">Export</PageLink>
              <PageLink href="/contact">{t("Accompagnement")}</PageLink>
              <PageLink href="/#faq">FAQ</PageLink>
              <PageLink href="/contact">Contact</PageLink>
            </nav>
            <div className="footer-socials" aria-label={t("Restons en contact")}>
              <button type="button" disabled aria-label={t("Facebook, bientôt disponible")} title={t("Facebook, bientôt disponible")}><Facebook size={17} strokeWidth={1.4} aria-hidden="true" /></button>
              <a href={instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram size={17} strokeWidth={1.4} aria-hidden="true" /></a>
              <a href="mailto:info@terramosaica.com" aria-label={t("Nous écrire par email")}><Mail size={17} strokeWidth={1.4} aria-hidden="true" /></a>
            </div>
          </div>
          <div className="footer-base">
            <span>© Terra Mosaica {new Date().getFullYear()}</span>
            <div><a href="mailto:info@terramosaica.com">{t("Nous contacter")}</a><PageLink href="#accueil">{t("Retour en haut")}<ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" /></PageLink></div>
          </div>
        </div>
      </footer>
</>;
}
