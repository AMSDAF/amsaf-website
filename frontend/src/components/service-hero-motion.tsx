"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function ServiceHeroMotion({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = ref.current;
    const layout = hero?.closest<HTMLElement>(".service-editorial-layout");
    if (!hero || !layout) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia(
      "(width >= 64rem) and (hover: hover) and (pointer: fine)",
    );
    let disposed = false;
    let settled = false;
    let visible = false;

    const updateAmbient = () => {
      layout.toggleAttribute(
        "data-hero-ambient-running",
        settled &&
          visible &&
          desktop.matches &&
          !reduced.matches &&
          !document.hidden,
      );
    };
    const settle = () => {
      if (disposed || settled) return;
      settled = true;
      hero.removeAttribute("data-hero-intro");
      layout.setAttribute("data-hero-ambient-ready", "");
      updateAmbient();
    };
    const changePreference = () => {
      if (reduced.matches) settle();
      updateAmbient();
    };
    const changeVisibility = () => {
      if (document.hidden) settle();
      updateAmbient();
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updateAmbient();
    });
    observer.observe(hero);

    reduced.addEventListener("change", changePreference);
    desktop.addEventListener("change", updateAmbient);
    document.addEventListener("visibilitychange", changeVisibility);
    document.addEventListener("focusin", settle);
    window.addEventListener("scroll", settle, { passive: true });
    window.addEventListener("pointerdown", settle, { passive: true });
    window.addEventListener("resize", settle);
    window.addEventListener("hashchange", settle);

    if (
      reduced.matches ||
      window.scrollY > 0 ||
      location.hash ||
      document.hidden
    ) {
      settle();
    } else {
      // CSS starts the entrance with the first paint. Hydration only observes it,
      // so a late client never hides already-visible content or replays it.
      const entrance = hero
        .getAnimations({ subtree: true })
        .filter(
          (animation) =>
            animation instanceof CSSAnimation &&
            animation.animationName.startsWith("service-hero-intro-"),
        );
      void Promise.allSettled(
        entrance.map((animation) => animation.finished),
      ).then(settle);
    }

    return () => {
      disposed = true;
      observer.disconnect();
      reduced.removeEventListener("change", changePreference);
      desktop.removeEventListener("change", updateAmbient);
      document.removeEventListener("visibilitychange", changeVisibility);
      document.removeEventListener("focusin", settle);
      window.removeEventListener("scroll", settle);
      window.removeEventListener("pointerdown", settle);
      window.removeEventListener("resize", settle);
      window.removeEventListener("hashchange", settle);
      layout.removeAttribute("data-hero-ambient-ready");
      layout.removeAttribute("data-hero-ambient-running");
      // Keep the CSS entrance intact through Strict Mode's effect replay.
      // A real unmount removes its element and animations automatically.
    };
  }, []);

  return (
    <section
      ref={ref}
      className="service-editorial-hero"
      aria-labelledby="service-title"
      data-hero-intro="pending"
    >
      {children}
    </section>
  );
}
