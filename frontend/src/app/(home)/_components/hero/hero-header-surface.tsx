"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { playHeroIntro } from "./hero-intro";

export function HeroHeaderSurface({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const surface = ref.current;
    if (!surface) return;

    const syncSurface = () =>
      surface.toggleAttribute("data-scrolled", window.scrollY > 0);

    syncSurface();
    const page = surface.closest<HTMLElement>(".hero-experiment-page");
    const scene = page?.querySelector<HTMLElement>(".hero-experiment");
    const syncBackgroundSize = () => {
      if (!page || !scene) return;
      const minimumHeight =
        parseFloat(getComputedStyle(page).minBlockSize) || 0;
      const height = Math.max(
        minimumHeight,
        surface.getBoundingClientRect().height +
          scene.getBoundingClientRect().height,
      );
      page.style.setProperty("--hero-background-height", height + "px");
    };
    syncBackgroundSize();
    const observer = new ResizeObserver(syncBackgroundSize);
    observer.observe(surface);
    if (scene) observer.observe(scene);
    const stopIntro = playHeroIntro(surface);
    window.addEventListener("scroll", syncSurface, { passive: true });
    return () => {
      stopIntro?.();
      observer.disconnect();
      window.removeEventListener("scroll", syncSurface);
    };
  }, []);

  return (
    <div ref={ref} className="hero-experiment-header">
      {children}
    </div>
  );
}
