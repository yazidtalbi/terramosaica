"use client";

import { PageLink } from "../page-transition";

import Image from "next/image";
import { ArrowDown, ArrowRight } from "react-feather";
import { useLanguage } from "../language";
import { ContactSection } from "../contact-section";
import { SiteFooter } from "../site-footer";
import zellige from "../public/terramosaica_blue_zellige.png";
import bejmat from "../gallery/15.png";
import clay from "../gallery/6.png";
import { collectionFamilies } from "./content";
import { CollectionGallery } from "./collection-gallery";

const images = [zellige, bejmat, clay];
const imageAlts = ["Carreaux carrés émaillés bleu cobalt", "Détail de carreaux rectangulaires rouge terre", "Texture de l’argile avant le façonnage"];

export function Collections() {
  const { t, language } = useLanguage();
  const catalogueSubject = language === "en" ? "2026 catalogue, colour chart and samples" : "Catalogue 2026, nuancier et échantillons";
  const catalogueHref = `mailto:info@terramosaica.com?subject=${encodeURIComponent(catalogueSubject)}`;

  return <div className="site-shell collections-page" id="accueil">
    <main id="main-content">
      <section className="collection-introduction content-width" aria-labelledby="collections-title">
        <div className="collection-introduction-grid">
          <h1 id="collections-title">{t("Zelliges,")}<br />{t("bejmats &")}<br /><em>{t("terracotta.")}</em></h1>
          <div className="collection-introduction-copy">
            <p>{t("Trois familles de carreaux, façonnées à la main, pour composer du plus sobre au plus sophistiqué.")}</p>
            <PageLink className="craft-discover" href="#zelliges">{t("Explorer les collections")}<ArrowDown size={17} strokeWidth={1.5} aria-hidden="true" /></PageLink>
          </div>
        </div>
        <nav className="collection-family-nav" aria-label={t("Nos familles de carreaux")}>
          {collectionFamilies.map(({ id, name, label }, index) => <PageLink key={id} href={`#${id}`}>
            <span className="collection-nav-photo"><Image src={images[index]} alt="" fill sizes="72px" placeholder="blur" /></span>
            <span className="collection-nav-copy"><strong>{name}</strong><span>{t(label)}</span></span>
            <ArrowDown size={18} strokeWidth={1.5} aria-hidden="true" />
          </PageLink>)}
        </nav>
      </section>

      {collectionFamilies.map((family, index) => <section className={`collection-family collection-family-${family.id}`} id={family.id} key={family.id} aria-labelledby={`${family.id}-title`}>
        <div className="collection-family-inner">
          <figure className="collection-family-image">
            <Image src={images[index]} alt={t(imageAlts[index])} fill sizes="(max-width: 760px) 100vw, 50vw" placeholder="blur" priority={index === 0} />
          </figure>
          <div className="collection-family-copy">
            <p className="eyebrow">{t(family.label)}</p>
            <h2 id={`${family.id}-title`}>{family.name}</h2>
            <p className="collection-family-lead">{t(family.lead)}</p>
            {family.paragraphs.map(paragraph => <p className="collection-family-description" key={paragraph}>{t(paragraph)}</p>)}
            <div className="collection-family-actions">
              <PageLink className="button collection-explore" href={`#${family.id}-inspirations`}>{language === "en" ? `Explore ${family.name.toLowerCase()}` : family.id === "terracotta" ? "Explorer la terracotta" : `Explorer les ${family.name.toLowerCase()}`}<ArrowDown size={18} strokeWidth={1.5} aria-hidden="true" /></PageLink>
            </div>
          </div>
        </div>
        <CollectionGallery family={family.id} name={family.name} />
      </section>)}

      <section className="collection-catalogue content-width" aria-labelledby="catalogue-title">
        <p className="eyebrow">{t("Votre projet commence ici")}</p>
        <h2 id="catalogue-title">{t("Des nuances à explorer,")}<br /><em>{t("des espaces à imaginer.")}</em></h2>
        <p>{t("Catalogue 2026, nuancier et échantillons disponibles sur demande.")}</p>
        <a className="button enquiry-whatsapp" href={catalogueHref}>{t("Demander le catalogue")}<ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" /></a>
      </section>
      <ContactSection />
    </main>
    <SiteFooter />
  </div>;
}
