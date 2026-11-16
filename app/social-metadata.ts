/** Shared social preview used by every route. */
export const socialImage = {
  url: "/opengraph-image.png",
  width: 1200,
  height: 630,
  alt: "Terra Mosaica — l’art du zellige marocain, trois siècles et six générations de savoir-faire.",
};

export const socialDefaults = {
  type: "website" as const,
  locale: "fr_MA",
  siteName: "Terra Mosaica",
  images: [socialImage],
};
