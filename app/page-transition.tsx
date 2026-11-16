"use client";

import Link from "next/link";
import { useLanguage } from "./language";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, type ComponentProps, type ReactNode } from "react";

const NavigationContext = createContext<(href: string) => void>(() => {});
const motionAllowed = () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function PageTransition({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const curtainRef = useRef<HTMLDivElement>(null);
  const animation = useRef<Animation | null>(null);
  const pending = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const generation = useRef(0);

  const reveal = useCallback(async () => {
    const curtain = curtainRef.current;
    if (!curtain) return;
    if (timer.current) clearTimeout(timer.current);
    window.dispatchEvent(new Event("page-navigation-end"));
    animation.current?.cancel();
    if (motionAllowed()) {
      animation.current = curtain.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 360, easing: "cubic-bezier(.22, 1, .36, 1)", fill: "forwards",
      });
      await animation.current.finished.catch(() => {});
    }
    curtain.style.opacity = "0";
    animation.current?.cancel();
    curtain.style.pointerEvents = "none";
    pending.current = false;
  }, []);

  useLayoutEffect(() => {
    if (!pending.current) return;
    const version = generation.current;
    let disposed = false;
    const prepare = async () => {
      // Give the incoming route and scroll restoration a paint before revealing it.
      await new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
      const heroImages = [...document.querySelectorAll<HTMLImageElement>("main img")]
        .filter(image => image.getBoundingClientRect().top < window.innerHeight);
      await Promise.race([
        Promise.allSettled(heroImages.map(image => image.decode())),
        new Promise<void>(resolve => setTimeout(resolve, 450)),
      ]);
      if (!disposed && version === generation.current) void reveal();
    };
    void prepare();
    return () => { disposed = true; };
  }, [pathname, reveal]);

  useEffect(() => {
    const onBack = () => {
      if (window.location.pathname === pathname || !motionAllowed()) return;
      generation.current++;
      pending.current = true;
      animation.current?.cancel();
      if (curtainRef.current) {
        curtainRef.current.style.opacity = "1";
        curtainRef.current.style.pointerEvents = "auto";
      }
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => { void reveal(); }, 6000);
    };
    window.addEventListener("popstate", onBack);
    return () => window.removeEventListener("popstate", onBack);
  }, [pathname, reveal]);

  useEffect(() => () => {
    generation.current++;
    if (timer.current) clearTimeout(timer.current);
    animation.current?.cancel();
  }, []);

  const navigate = useCallback(async (href: string) => {
    if (pending.current) return;
    if (!motionAllowed()) { router.push(href); return; }
    const curtain = curtainRef.current;
    if (!curtain) { router.push(href); return; }
    pending.current = true;
    generation.current++;
    window.dispatchEvent(new Event("page-navigation-start"));
    curtain.style.pointerEvents = "auto";
    animation.current?.cancel();
    animation.current = curtain.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: 180, easing: "ease-out", fill: "forwards",
    });
    await animation.current.finished.catch(() => {});
    curtain.style.opacity = "1";
    animation.current?.cancel();
    timer.current = setTimeout(() => { void reveal(); }, 6000);
    router.push(href);
  }, [router, reveal]);

  return <NavigationContext.Provider value={navigate}>
    {children}
    <div ref={curtainRef} className="page-transition-curtain" aria-hidden="true" />
  </NavigationContext.Provider>;
}

export function PageLink({ href, onNavigate, ...props }: ComponentProps<typeof Link>) {
  const navigate = useContext(NavigationContext);
  const { language } = useLanguage();
  let destinationHref = href;
  if (language === "en" && typeof href === "string" && href.startsWith("/") && !href.startsWith("//") && !/[?&]lang=/.test(href)) {
    const [route, hash] = href.split("#");
    destinationHref = `${route}${route.includes("?") ? "&" : "?"}lang=en${hash ? `#${hash}` : ""}`;
  }
  return <Link {...props} href={destinationHref} onNavigate={(event) => {
    let prevented = false;
    onNavigate?.({ preventDefault: () => { prevented = true; event.preventDefault(); } });
    if (prevented || typeof destinationHref !== "string") return;
    const destination = new URL(destinationHref, window.location.href);
    if (destination.origin !== window.location.origin || destination.pathname === window.location.pathname) return;
    event.preventDefault();
    void navigate(destinationHref);
  }} />;
}
