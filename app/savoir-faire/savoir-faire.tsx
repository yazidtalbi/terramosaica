"use client";

import { PageLink } from "../page-transition";

import Image from "next/image";
import { ArrowDown, ArrowRight } from "react-feather";
import { useLanguage } from "../language";
import { ContactSection } from "../contact-section";
import { SiteFooter } from "../site-footer";
import workshopHero from "../public/hero1.png";
import sculptor from "../public/Artisan sculpteur travaillant la pierre.png";
import illustration from "../public/illu.png";

export function Craftsmanship() {
  const { t } = useLanguage();
  return <div className="site-shell craft-page" id="accueil">
    <main id="main-content">
      <div className="craft-separator-reveal">
        <figure className="craft-separator-media">
          <Image src={workshopHero} alt={t("Assemblage à la main de carreaux de zellige blancs en forme d’étoile")} fill sizes="100vw" preload placeholder="blur" />
        </figure>
        <div className="craft-intro-curtain">
      <section className="craft-intro content-width" aria-labelledby="craft-title">
        <div className="craft-intro-grid">
          <h1 id="craft-title">{t("Atelier &")}<br /><em>{t("savoir-faire.")}</em></h1>
          <div className="craft-intro-aside">
            <Image src={illustration} alt="" sizes="64px" />
            <p>{t("Six générations de gestes transmis, de matières façonnées, d’exigence préservée.")}</p>
            <PageLink className="craft-discover" href="#heritage">{t("Au cœur de l’atelier")}<ArrowDown size={17} strokeWidth={1.5} aria-hidden="true" /></PageLink>
          </div>
        </div>
      </section>
        </div>
        <div className="craft-separator-space" aria-hidden="true" />
        <div className="craft-heritage-curtain">
      <section className="craft-heritage content-width" id="heritage" aria-labelledby="heritage-title">
        <div className="craft-heritage-photo">
          <div className="craft-heritage-media" data-parallax="0.22" data-parallax-limit="52">
            <Image src={sculptor} alt={t("Artisan sculpteur travaillant la pierre")} fill sizes="(max-width: 760px) 370px, 490px" placeholder="blur" />
          </div>
        </div>
        <div className="craft-heritage-copy">
          <p className="eyebrow">{t("Depuis 1847")}</p>
          <h2 id="heritage-title">{t("Un héritage vivant,")}<br /><em>{t("une exigence intacte.")}</em></h2>
          <p>{t("Terra Mosaica perpétue l’art du zellige à travers un savoir-faire d’exception transmis de génération en génération. Chaque pièce, façonnée à la main, porte l’empreinte de l’artisan et l’exigence d’une maison dédiée à l’excellence.")}</p>
          <p>{t("Bien plus qu’un revêtement, le zellige Terra Mosaica exprime l’alliance parfaite entre héritage marocain, créativité contemporaine et élégance intemporelle. Chaque texture, chaque nuance et chaque détail sont soigneusement orchestrés pour créer des réalisations uniques et inspirantes.")}</p>
          <PageLink className="button enquiry-whatsapp craft-heritage-cta" href="/collections">{t("Découvrir les collections")}<ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" /></PageLink>
        </div>
      </section>
        </div>
      </div>

      <section className="craft-responsibility" aria-labelledby="responsibility-title">
        <div className="craft-responsibility-inner content-width">
          <div>
            <p className="eyebrow">{t("Responsabilité")}</p>
            <h2 id="responsibility-title">{t("Notre engagement")}<br /><em>{t("durable.")}</em></h2>
            <ul className="craft-values">
              <li>{t("Excellence artisanale")}</li>
              <li>{t("Responsabilité")}</li>
              <li>{t("Élégance durable")}</li>
            </ul>
          </div>
          <div className="craft-responsibility-copy">
            <p>{t("La durabilité est au cœur de l’art du zellige. Façonnées à partir de matières naturelles selon un savoir-faire ancestral, les créations Terra Mosaica allient authenticité, qualité et respect des ressources.")}</p>
            <p>{t("Chaque pièce est conçue pour traverser le temps, dans une approche où excellence artisanale, responsabilité et élégance durable ne font qu’un.")}</p>
            <p>{t("Nous privilégions des méthodes de production maîtrisées et une sélection rigoureuse des matériaux afin de préserver la richesse de cet héritage tout en répondant aux exigences contemporaines.")}</p>
            <blockquote>{t("Parce que le véritable luxe est celui qui se transmet de génération en génération.")}</blockquote>
          </div>
        </div>
      </section>

      <ContactSection />
    </main>
    <SiteFooter />
  </div>;
}
