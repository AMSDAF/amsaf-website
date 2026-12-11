"use client";

import { useEffect } from "react";
import { serviceEntranceTiming as timing } from "@/components/service-entrance-timing";
import { isInViewport } from "@/lib/is-in-viewport";

// The light emerges with a softer, decelerating curve than the text.
const lightEasing = "cubic-bezier(0.22, 0.61, 0.36, 1)";

/** Start of each beat, from the moment the section is reached. */
const beats = {
  light: 0,
  horizon: 150,
  heading: 300,
  accent: 950,
  description: 1500,
  action: 2000,
  swell: 1900,
  note: 2600,
} as const;

/**
 * The homepage's closing entrance, played once: the blue light rises from
 * the bottom of the section and the horizon line spreads along the footer
 * edge, the heading is unmasked with "algo único." resolving from a glow,
 * then the description, the action with a brief swell of the light, and the
 * reassurance last. The CSS breathing cycle continues on its own layer.
 * Server styles are the final state; any interruption settles to it.
 */
export function ContactInvitationMotion() {
  useEffect(() => {
    const section = document.getElementById("contato");
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (
      !section ||
      preference.matches ||
      window.location.hash ||
      window.scrollY > 0 ||
      document.hidden ||
      !("IntersectionObserver" in window) ||
      typeof section.animate !== "function"
    )
      return;

    const light = section.querySelector<HTMLElement>(
      ".contact-invitation-light",
    );
    const horizon = section.querySelector<HTMLElement>(
      ".contact-invitation-horizon",
    );
    const heading = section.querySelector<HTMLElement>("h2");
    const accent = heading?.querySelector<HTMLElement>(".text-accent");
    const description = section.querySelector<HTMLElement>(
      ".contact-invitation-description",
    );
    const action = section.querySelector<HTMLElement>(
      ".contact-invitation-action",
    );
    const note = section.querySelector<HTMLElement>(".contact-invitation-note");
    if (
      !light ||
      !horizon ||
      !heading ||
      !accent ||
      !description ||
      !action ||
      !note
    )
      return;

    const initialWidth = window.innerWidth;
    const animations: Animation[] = [];
    let observer: IntersectionObserver | undefined;
    let retired = false;

    const settle = () => {
      retired = true;
      observer?.disconnect();
      animations.forEach((animation) => animation.cancel());
      animations.length = 0;
    };
    const resize = () => {
      if (window.innerWidth !== initialWidth) settle();
    };
    const changePreference = () => {
      if (preference.matches) settle();
    };
    const changeVisibility = () => {
      if (document.hidden) settle();
    };
    const prepare = (
      target: Element,
      frames: Keyframe[],
      duration: number,
      delay: number,
      easing: string = timing.easing,
    ) => {
      const animation = target.animate(frames, {
        duration,
        delay,
        easing,
        fill: "backwards",
      });
      animation.pause();
      animation.currentTime = 0;
      animation.finished.catch(() => {});
      animations.push(animation);
    };
    const rise = (distance: number) => [
      { opacity: 0, transform: `translateY(${distance}px)` },
      { opacity: 1, transform: "none" },
    ];
    const swell = (peak: number) => [
      { filter: "brightness(1)" },
      { filter: `brightness(${peak})`, offset: 0.35 },
      { filter: "brightness(1)" },
    ];

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("hashchange", settle);
    preference.addEventListener("change", changePreference);
    document.addEventListener("visibilitychange", changeVisibility);
    // Keyboard use wins over the entrance.
    section.addEventListener("focusin", settle);

    void document.fonts.ready.then(() => {
      if (retired) return;
      if (window.scrollY > 0 || isInViewport(section)) {
        settle();
        return;
      }
      try {
        const styles = getComputedStyle(section);
        const accentColor = styles.getPropertyValue("--color-accent").trim();
        const accentLight = styles
          .getPropertyValue("--color-accent-text")
          .trim();

        // The light rises from beneath; the horizon spreads from the centre.
        prepare(
          light,
          [
            { opacity: 0, transform: "translateY(14%) scaleY(0.55)" },
            { opacity: 1, transform: "none" },
          ],
          1800,
          beats.light,
          lightEasing,
        );
        prepare(
          horizon,
          [
            { opacity: 0, transform: "scaleX(0.2)" },
            { opacity: 1, transform: "none" },
          ],
          1500,
          beats.horizon,
          lightEasing,
        );

        // The mask uncovers the statement from its first line down.
        prepare(
          heading,
          [
            {
              clipPath: "inset(0 -4% 100% -4%)",
              transform: "translateY(28px)",
            },
            { clipPath: "inset(-12% -4% -18% -4%)", transform: "none" },
          ],
          timing.heading,
          beats.heading,
        );
        // "algo único." focuses out of a glow and settles into the accent.
        prepare(
          accent,
          [
            {
              opacity: 0,
              transform: "translateY(0.25em) scale(0.97)",
              filter: "blur(10px)",
              color: accentLight,
              textShadow: "0 0 2rem rgb(57 115 255 / 0)",
            },
            {
              opacity: 1,
              transform: "none",
              filter: "blur(0)",
              color: accentLight,
              textShadow: "0 0 2rem rgb(57 115 255 / 0.7)",
              offset: 0.55,
            },
            {
              opacity: 1,
              transform: "none",
              filter: "blur(0)",
              color: accentColor,
              textShadow: "0 0 2rem rgb(57 115 255 / 0)",
            },
          ],
          1400,
          beats.accent,
        );

        prepare(description, rise(20), timing.copy, beats.description);

        // The action rises while the light around it briefly intensifies.
        prepare(action, rise(18), 900, beats.action);
        prepare(light, swell(1.55), 1800, beats.swell, "ease-in-out");
        prepare(horizon, swell(1.8), 1800, beats.swell, "ease-in-out");

        prepare(note, rise(8), timing.copy, beats.note);

        observer = new IntersectionObserver(
          ([entry]) => {
            if (!entry) return;
            const visible =
              entry.isIntersecting &&
              (entry.intersectionRatio >= 0.4 ||
                entry.intersectionRect.height >=
                  (entry.rootBounds?.height ?? Infinity) * 0.55);
            const passed =
              !entry.isIntersecting && entry.boundingClientRect.bottom < 0;
            if (!(visible || passed)) return;
            observer?.disconnect();
            // Fast scrolling must never leave skipped content hidden.
            if (passed) {
              settle();
              return;
            }
            animations.forEach((animation) => animation.play());
          },
          {
            rootMargin: "0px 0px -12% 0px",
            threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5],
          },
        );
        observer.observe(section);
      } catch {
        settle();
      }
    }, settle);

    return () => {
      settle();
      window.removeEventListener("resize", resize);
      window.removeEventListener("hashchange", settle);
      preference.removeEventListener("change", changePreference);
      document.removeEventListener("visibilitychange", changeVisibility);
      section.removeEventListener("focusin", settle);
    };
  }, []);

  return null;
}
