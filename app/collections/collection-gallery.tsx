"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "react-feather";
import { useLanguage } from "../language";
import { collectionGalleries } from "./gallery-images";

export function CollectionGallery({ family, name }: { family: keyof typeof collectionGalleries; name: string }) {
  const { language, t } = useLanguage();
  const photos = collectionGalleries[family];
  const [active, setActive] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const selected = active === null ? null : photos[active];
  const caption = (photo: typeof photos[number]) => language === "en" ? photo.english : photo.caption;

  useEffect(() => {
    if (active !== null && !dialogRef.current?.open) dialogRef.current?.showModal();
  }, [active]);

  const move = (direction: number) => setActive(current => current === null ? null : (current + direction + photos.length) % photos.length);

  const galleryCopy = {
    zelliges: language === "en" ? ["Colour comes alive.", "Glazed surfaces, from deep greens to golden tones."] : ["La couleur prend vie.", "Des surfaces émaillées, du vert profond aux reflets dorés."],
    bejmats: language === "en" ? ["Lines with character.", "Three spaces, three ways to compose the rhythm."] : ["Des lignes de caractère.", "Trois espaces, trois façons de composer le rythme."],
    terracotta: language === "en" ? ["The warmth of earth.", "Floors and architectural details with natural character."] : ["La chaleur de la terre.", "Des sols et des détails d’architecture au caractère naturel."],
  }[family];

  return <div className="collection-inspirations" id={`${family}-inspirations`}>

    <div className="content-width">
      <div className="collection-inspirations-heading">
        <div>
          <p className="eyebrow">{name} · {language === "en" ? "Inspiration" : "Inspirations"}</p>
          <h3>{galleryCopy[0]}</h3>
        </div>
        <p>{galleryCopy[1]}</p>
      </div>
      <div className={`collection-photo-grid collection-photo-grid-${family}${photos.length === 4 ? " collection-photo-grid-four" : " collection-photo-grid-three"}`}>
        {photos.map((photo, index) => <figure className="collection-photo" key={photo.image.src}>
          <button type="button" className="collection-photo-open" onClick={() => setActive(index)} aria-haspopup="dialog" aria-label={`${t("Agrandir l’image")} : ${caption(photo)}`}>
            <Image src={photo.image} alt={t(photo.alt)} fill sizes={index === 0 ? "(max-width: 760px) 90vw, 44vw" : "(max-width: 760px) 44vw, 26vw"} placeholder="blur" />
            <span className="collection-photo-overlay" aria-hidden="true"><span>{caption(photo)}</span><ArrowUpRight size={20} strokeWidth={1.5} /></span>
          </button>
        </figure>)}
      </div>
    </div>
    {selected && <dialog ref={dialogRef} className="collection-lightbox" aria-label={`${name} — ${caption(selected)}`} data-lenis-prevent onCancel={() => setActive(null)} onClose={() => setActive(null)} onClick={event => {
      if (event.target !== event.currentTarget) return;
      const rect = event.currentTarget.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) setActive(null);
    }} onKeyDown={event => {
      if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); }
      if (event.key === "ArrowRight") { event.preventDefault(); move(1); }
    }}>
      <button type="button" className="collection-lightbox-close" autoFocus aria-label={t("Fermer l’image")} onClick={() => setActive(null)}><X size={22} strokeWidth={1.5} /></button>
      <Image src={selected.image} alt={t(selected.alt)} sizes="(max-width: 760px) 90vw, 1100px" loading="eager" placeholder="blur" />
      <div className="collection-lightbox-base">
        <button type="button" aria-label={language === "en" ? "Previous image" : "Image précédente"} onClick={() => move(-1)}><ChevronLeft size={22} strokeWidth={1.5} /></button>
        <p><span>{name}</span>{caption(selected)}</p>
        <button type="button" aria-label={language === "en" ? "Next image" : "Image suivante"} onClick={() => move(1)}><ChevronRight size={22} strokeWidth={1.5} /></button>
      </div>
    </dialog>}
  </div>;
}
