"use client";

import { useEffect, useRef, type ComponentPropsWithoutRef } from "react";
import { isInViewport } from "@/lib/is-in-viewport";
import { serviceEntranceTiming as timing } from "./service-entrance-timing";

export function ClosingMotion({
  children,
  ...props
}: ComponentPropsWithoutRef<"section">) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = ref.current;
    if (!section || !("IntersectionObserver" in window)) return;
    const heading = section.querySelector<HTMLElement>("h2");
    const accent = heading?.querySelector<HTMLElement>("span");
    const description = section.querySelector<HTMLElement>("p");
    const action = section.querySelector<HTMLElement>("a");
    const light = section.querySelector<HTMLElement>(
      ".service-editorial-closingLight",
    );
    if (!heading || !accent || !description || !action || !light) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia(
      "(width >= 64rem) and (hover: hover) and (pointer: fine)",
    );
    const animations: Animation[] = [];
    let disposed = false;
    let settled = false;
    let prepared = false;
    let played = false;
    let visible = false;
    let eligible = false;
    let scrollIntent = false;
    let width = window.innerWidth;

    const updateAmbient = () => {
      const ready = settled && desktop.matches && !reduced.matches;
      section.toggleAttribute("data-closing-ambient-ready", ready);
      section.toggleAttribute(
        "data-closing-ambient-running",
        ready && visible && !document.hidden,
      );
    };
    function settle() {
      if (disposed) return;
      if (!settled) {
        settled = true;
        animations.forEach((animation) => animation.cancel());
        section?.setAttribute("data-closing-motion", "settled");
      }
      updateAmbient();
    }
    const play = () => {
      if (
        disposed ||
        settled ||
        played ||
        !prepared ||
        !eligible ||
        !scrollIntent
      )
        return;
      played = true;
      section.setAttribute("data-closing-motion", "running");
      animations.forEach((animation) => animation.play());
      void Promise.allSettled(
        animations.map((animation) => animation.finished),
      ).then(() => {
        if (!disposed) settle();
      });
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        eligible = visible && entry.intersectionRatio >= 0.12;
        if (played && !visible) settle();
        else play();
        updateAmbient();
      },
      { threshold: [0, 0.12] },
    );
    observer.observe(section);

    const onScroll = () => {
      if (window.scrollY > 0) scrollIntent = true;
      play();
    };
    const onResize = () => {
      if (window.innerWidth !== width) settle();
      width = window.innerWidth;
    };
    const onPreference = () => {
      if (reduced.matches) settle();
      updateAmbient();
    };
    const onDesktop = () => {
      settle();
      updateAmbient();
    };
    const onVisibility = () => {
      if (document.hidden) settle();
      updateAmbient();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("hashchange", settle);
    section.addEventListener("focusin", settle);
    reduced.addEventListener("change", onPreference);
    desktop.addEventListener("change", onDesktop);
    document.addEventListener("visibilitychange", onVisibility);

    void document.fonts.ready.then(() => {
      if (disposed) return;
      if (
        settled ||
        reduced.matches ||
        window.scrollY > 0 ||
        location.hash ||
        document.hidden ||
        isInViewport(section.querySelector(".site-container") ?? section) ||
        typeof section.animate !== "function"
      ) {
        settle();
        return;
      }
      try {
        const prepare = (
          target: HTMLElement,
          frames: Keyframe[],
          duration: number,
          delay: number,
          id: string,
        ) => {
          const animation = target.animate(frames, {
            duration,
            delay,
            easing: timing.easing,
            fill: "both",
          });
          animation.id = `closing-${id}`;
          animation.pause();
          animations.push(animation);
        };
        const shift = desktop.matches ? 24 : 14;
        const styles = getComputedStyle(section);
        prepare(
          heading,
          [
            {
              opacity: 0.3,
              transform: `translateY(${shift}px)`,
              clipPath: "inset(0 -4% 100% -4%)",
            },
            {
              opacity: 1,
              transform: "none",
              clipPath: "inset(-12% -4% -18% -4%)",
            },
          ],
          timing.heading,
          0,
          "heading",
        );
        prepare(
          accent,
          [
            { color: styles.getPropertyValue("--color-content").trim() },
            { color: styles.getPropertyValue("--color-accent").trim() },
          ],
          timing.accent,
          timing.accentDelay,
          "accent",
        );
        // Narrow screens retain the approved static ambient field throughout.
        if (desktop.matches)
          prepare(
            light,
            [{ opacity: 0 }, { opacity: 1 }],
            timing.frame,
            700,
            "light",
          );
        const reveal = (
          target: HTMLElement,
          duration: number,
          delay: number,
          id: string,
        ) =>
          prepare(
            target,
            [
              { opacity: 0, transform: `translateY(${shift * 0.65}px)` },
              { opacity: 1, transform: "none" },
            ],
            duration,
            delay,
            id,
          );
        reveal(description, timing.copy, 780, "description");
        reveal(action, timing.action, 1100, "action");
        prepared = true;
        section.setAttribute("data-closing-motion", "ready");
        play();
      } catch {
        settle();
      }
    }, settle);

    return () => {
      disposed = true;
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("hashchange", settle);
      section.removeEventListener("focusin", settle);
      reduced.removeEventListener("change", onPreference);
      desktop.removeEventListener("change", onDesktop);
      document.removeEventListener("visibilitychange", onVisibility);
      animations.forEach((animation) => animation.cancel());
      section.removeAttribute("data-closing-motion");
      section.removeAttribute("data-closing-ambient-ready");
      section.removeAttribute("data-closing-ambient-running");
    };
  }, []);

  return (
    <section {...props} ref={ref}>
      <span className="service-editorial-closingLight" aria-hidden="true" />
      {children}
    </section>
  );
}
