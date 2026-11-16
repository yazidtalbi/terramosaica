"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { pageCopy } from "./page-metadata";
import { translate, type Language } from "./translations";

const LanguageContext = createContext({
  language: "fr" as Language,
  setLanguage: (_language: Language) => {},
  t: (text: string) => text,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [language, updateLanguage] = useState<Language>("fr");

  useEffect(() => {
    const restoreLanguage = () => {
      const query = new URL(window.location.href).searchParams.get("lang");
      let stored: string | null = null;
      try { stored = localStorage.getItem("terra-language"); } catch { /* Storage may be unavailable. */ }
      updateLanguage(query === "en" || query === "fr" ? query : stored === "en" ? "en" : "fr");
    };
    restoreLanguage();
    window.addEventListener("popstate", restoreLanguage);
    return () => window.removeEventListener("popstate", restoreLanguage);
  }, [pathname]);

  const setLanguage = useCallback((next: Language) => {
    updateLanguage(next);
    try { localStorage.setItem("terra-language", next); } catch { /* Switching still works without storage. */ }
    const url = new URL(window.location.href);
    url.searchParams.set("lang", next);
    window.history.replaceState(window.history.state, "", url);
  }, []);

  useEffect(() => {
    const copy = (pageCopy[pathname as keyof typeof pageCopy] || pageCopy["/"])[language];
    const sync = () => {
      document.documentElement.lang = language;
      document.title = copy.title;
      document.querySelector('meta[name="description"]')?.setAttribute("content", copy.description);
      for (const selector of ['meta[property="og:title"]', 'meta[name="twitter:title"]']) {
        document.querySelector(selector)?.setAttribute("content", copy.title);
      }
      for (const selector of ['meta[property="og:description"]', 'meta[name="twitter:description"]']) {
        document.querySelector(selector)?.setAttribute("content", copy.description);
      }
      document.querySelector('meta[property="og:locale"]')?.setAttribute("content", language === "en" ? "en_GB" : "fr_MA");
    };
    sync();
    // Next commits route metadata during navigation; apply the selected UI language afterwards.
    const frame = requestAnimationFrame(sync);
    window.dispatchEvent(new Event("resize"));
    return () => cancelAnimationFrame(frame);
  }, [language, pathname]);

  const t = useCallback((text: string) => translate(text, language), [language]);
  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
