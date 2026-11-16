"use client";

import { PageLink } from "../page-transition";

import Image from "next/image";
import topTile from "../public/reveal/image 16.png";
import bottomTile from "../public/reveal/image 28.png";
import exportPhoto from "../public/footer/Capture d’écran 2026-11-10 à 15.34.48.png";
import { ArrowDown } from "react-feather";
import { useLanguage } from "../language";
import { ContactSection } from "../contact-section";
import { SiteFooter } from "../site-footer";
import { exportPromises, supplyChain, orderJourney } from "./content";

export function ExportPage() {
  const { t } = useLanguage();

  return <div className="site-shell export-page" id="accueil">
    <main id="main-content">
      <section className="export-introduction content-width" aria-labelledby="export-title">
        <div className="export-hero-grid">
        <h1 id="export-title">{t("Pour les")}<br />{t("acheteurs")}<br /><em>{t("internationaux.")}</em></h1>
          <div className="export-hero-artwork">
          <figure className="export-hero-image"><Image src={exportPhoto} alt={t("Préparation et emballage des carreaux de zellige dans l’atelier")} fill sizes="(max-width: 760px) 90vw, 36vw" placeholder="blur" preload />
            <span className="export-corner-tile export-corner-tile-top" aria-hidden="true"><Image src={topTile} alt="" fill sizes="52px" placeholder="blur" /></span>
            <span className="export-corner-tile export-corner-tile-bottom" aria-hidden="true"><Image src={bottomTile} alt="" fill sizes="52px" placeholder="blur" /></span>
          </figure>
          </div>
        </div>
        <div className="export-introduction-bottom">
          <PageLink className="craft-discover" href="#maitrise">{t("De la matière à la livraison")}<ArrowDown size={17} strokeWidth={1.5} aria-hidden="true" /></PageLink>
        </div>
        <div className="export-promises">
          {exportPromises.map(({ label, title, text }) => <article key={label}>
            <p className="eyebrow">{t(label)}</p>
            <h2>{t(title)}</h2>
            <p>{t(text)}</p>
          </article>)}
        </div>
      </section>

      <section className="export-chain" id="maitrise" aria-labelledby="chain-title">
        <div className="content-width">
          <p className="eyebrow">{t("Maîtrise de la chaîne")}</p>
          <h2 id="chain-title">{t("De la matière à la livraison,")}<br /><em>{t("une seule maison.")}</em></h2>
          <ul className="export-chain-grid">
            {supplyChain.map(({ title, text }) => <li key={title}><h3>{t(title)}</h3><p>{t(text)}</p></li>)}
          </ul>
        </div>
      </section>

      <section className="export-journey content-width" aria-labelledby="journey-title">
        <p className="eyebrow">{t("Votre commande, pas à pas")}</p>
        <h2 id="journey-title">{t("De la demande")}<br /><em>{t("à la livraison.")}</em></h2>
        <ol className="export-journey-grid">
          {orderJourney.map(({ title, text }) => <li key={title}><h3>{t(title)}</h3><p>{t(text)}</p></li>)}
        </ol>
      </section>

      <ContactSection />
    </main>
    <SiteFooter />
  </div>;
}
