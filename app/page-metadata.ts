import type { Metadata } from "next";
import { socialDefaults, socialImage } from "./social-metadata";

export const pageCopy = {
  "/": {
    fr: { title: "Terra Mosaica | L’art du zellige marocain", description: "Zellige marocain façonné à la main, six générations de savoir-faire. Collections, couleurs sur mesure et accompagnement de la carrière à la pose." },
    en: { title: "Terra Mosaica | The art of Moroccan zellige", description: "Handcrafted Moroccan zellige, six generations of expertise. Discover our collections, custom colours and support from quarry to installation." },
  },
  "/savoir-faire": {
    fr: { title: "Savoir-faire | Terra Mosaica", description: "Six générations de gestes transmis, de matières façonnées, d’exigence préservée. Découvrez l’atelier Terra Mosaica et notre engagement durable depuis 1847." },
    en: { title: "Craftsmanship | Terra Mosaica", description: "Six generations of skills passed down, materials shaped by hand and standards upheld. Discover the Terra Mosaica workshop and our commitment to lasting beauty since 1847." },
  },
  "/collections": {
    fr: { title: "Collections | Terra Mosaica", description: "Zelliges, bejmats et terracotta. Trois familles de carreaux, façonnées à la main, pour composer du plus sobre au plus sophistiqué. Catalogue 2026, nuancier et échantillons sur demande." },
    en: { title: "Collections | Terra Mosaica", description: "Zellige, bejmat and terracotta. Three families of handcrafted tiles, from understated to sophisticated. 2026 catalogue, colour chart and samples on request." },
  },
  "/export": {
    fr: { title: "Export | Terra Mosaica", description: "Zelliges, bejmats et terracotta pour les acheteurs internationaux. De la matière à la livraison, Terra Mosaica maîtrise chaque étape de votre commande export." },
    en: { title: "Export | Terra Mosaica", description: "Zellige, bejmat and terracotta for international buyers. From raw material to delivery, Terra Mosaica manages every stage of your export order." },
  },
  "/contact": {
    fr: { title: "Contact | Terra Mosaica", description: "Une question, un projet, une demande d’échantillons ? Contactez Terra Mosaica par WhatsApp ou email. Conseil, catalogue et devis au Maroc et à l’international." },
    en: { title: "Contact | Terra Mosaica", description: "A question, a project or a sample request? Contact Terra Mosaica by WhatsApp or email. Advice, catalogue and quotations in Morocco and worldwide." },
  },
};

export type MetadataProps = { searchParams: Promise<{ [key: string]: string | string[] | undefined }> };

export async function metadataFor(path: keyof typeof pageCopy, props: MetadataProps): Promise<Metadata> {
  const language = (await props.searchParams).lang === "en" ? "en" : "fr";
  const copy = pageCopy[path][language];
  const url = language === "en" ? `${path}?lang=en` : path;
  return {
    ...copy,
    alternates: { canonical: url, languages: { fr: path, en: `${path}?lang=en`, "x-default": path } },
    openGraph: { ...socialDefaults, ...copy, url, locale: language === "en" ? "en_GB" : "fr_MA" },
    twitter: { card: "summary_large_image", ...copy, images: [socialImage] },
  };
}
