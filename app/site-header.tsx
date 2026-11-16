"use client";

import { PageLink } from "./page-transition";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { ArrowRight } from "react-feather";
import { useLanguage } from "./language";
import brandLogo from "./public/logo.png";
function Arrow() { return <ArrowRight size={20} strokeWidth={1.5} aria-hidden="true" />; }
export function SiteHeader() {
  const pathname = usePathname();
  const innerPage = pathname !== "/";
  const activePage = innerPage ? pathname : "#accueil";
  const { language, setLanguage, t } = useLanguage();
  const [navigating, setNavigating] = useState(false);
  const navigatingRef = useRef(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(activePage);
  const [navbarHidden, setNavbarHidden] = useState(false);
  const [navbarScrolled, setNavbarScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const links = [["Savoir-faire", "/savoir-faire"], ["Collections", "/collections"], ["Export", "/export"], ["Contact", "/contact"]];
  useEffect(() => {
    setMenuOpen(false);
    setActiveSection(activePage);
    setNavbarHidden(false);
  }, [activePage]);
  useEffect(() => {
    const start = () => { navigatingRef.current = true; setNavigating(true); setNavbarHidden(false); setMenuOpen(false); };
    const end = () => { navigatingRef.current = false; setNavigating(false); setNavbarHidden(false); };
    window.addEventListener("page-navigation-start", start);
    window.addEventListener("page-navigation-end", end);
    return () => { window.removeEventListener("page-navigation-start", start); window.removeEventListener("page-navigation-end", end); };
  }, []);
  useEffect(() => {
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setMenuOpen(false); };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, []);
  useEffect(() => {
    let lastY = Math.max(0, window.scrollY);
    let direction = 0;
    let travel = 0;
    let frame = 0;
    setNavbarScrolled(lastY > 24);
    const update = () => {
      frame = 0;
      if (navigatingRef.current) { lastY = window.scrollY; return; }
      const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const y = Math.min(maxY, Math.max(0, window.scrollY));
      setNavbarScrolled(y > 24);
      let currentSection = activePage;
      let closestTop = -Infinity;
      for (const [, href] of innerPage ? [] : links) {
        if (!href.startsWith("#")) continue;
        const section = document.getElementById(href.slice(1));
        if (!section) continue;
        const top = section.getBoundingClientRect().top;
        if (top <= window.innerHeight * .35 && top > closestTop) {
          currentSection = href;
          closestTop = top;
        }
      }
      setActiveSection(currentSection);
      const delta = y - lastY;
      const nextDirection = Math.sign(delta);
      if (nextDirection) {
        travel = nextDirection === direction ? travel + Math.abs(delta) : Math.abs(delta);
        direction = nextDirection;
      }
      if (y <= 24) {
        setNavbarHidden(false);
        travel = 0;
      } else if (direction < 0 && travel >= 6) {
        setNavbarHidden(false);
      } else if (direction > 0 && travel >= 10 && y > (headerRef.current?.offsetHeight ?? 104)) {
        const keyboardFocus = headerRef.current?.contains(document.activeElement) && document.activeElement?.matches(":focus-visible");
        setNavbarHidden(!keyboardFocus);
      }
      lastY = y;
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(frame); };
  }, [innerPage, activePage]);
return (
      <header ref={headerRef} className={`header${innerPage ? " is-inner-page" : ""}${navigating ? " is-navigating" : ""}${navbarScrolled || menuOpen ? " is-scrolled" : ""}${navbarHidden && !menuOpen && !navigating ? " is-hidden" : ""}`} inert={navbarHidden && !menuOpen && !navigating}><div className="header-inner content-width">
        <PageLink href="/" className="brand" aria-label={t("Terra Mosaica, accueil")}><span className="brand-logo"><Image src={brandLogo} alt="" sizes="160px" /></span></PageLink>
        <div className="header-utilities">
          <div className="header-languages" role="group" aria-label={t("Langue du site")}>
            <button type="button" lang="en" aria-label="English" aria-pressed={language === "en"} onClick={() => setLanguage("en")}>EN</button><span aria-hidden="true">/</span><button type="button" lang="fr" aria-label="Français" aria-pressed={language === "fr"} onClick={() => setLanguage("fr")}>FR</button>
          </div>
        </div>
        <nav className="desktop-nav nav-left" aria-label={t("Navigation principale")}>{links.slice(0, 2).map(([label, href]) => <PageLink key={href} href={href} aria-current={activeSection === href ? (href.startsWith("/") ? "page" : "location") : undefined} onClick={() => setActiveSection(href)}>{t(label)}</PageLink>)}</nav>
        <nav className="desktop-nav nav-right" aria-label={t("Navigation secondaire")}>{links.slice(2).map(([label, href]) => <PageLink key={href} href={href} aria-current={activeSection === href ? (href.startsWith("/") ? "page" : "location") : undefined} onClick={() => setActiveSection(href)}>{t(label)}</PageLink>)}</nav>
        <button className={`menu-toggle${menuOpen ? " is-open" : ""}`} aria-expanded={menuOpen} aria-controls="mobile-nav" onClick={() => setMenuOpen(!menuOpen)} aria-label={t(menuOpen ? "Fermer le menu" : "Ouvrir le menu")}><span /><span /></button>
        {menuOpen && <nav id="mobile-nav" className="mobile-nav" aria-label={t("Navigation mobile")}>{links.map(([label, href]) => <PageLink key={href} href={href} aria-current={activeSection === href ? (href.startsWith("/") ? "page" : "location") : undefined} onClick={() => { setActiveSection(href); setMenuOpen(false); }}>{t(label)}<Arrow /></PageLink>)}</nav>}
      </div></header>
);
}
