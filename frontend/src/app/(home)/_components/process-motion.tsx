"use client";

import { useEffect } from "react";
import { serviceEntranceTiming as timing } from "@/components/service-entrance-timing";
import { isInViewport } from "@/lib/is-in-viewport";

/** Time from one number to the next while the blue line travels between them. */
const stepInterval = 480;

interface Group {
  /** The element whose arrival starts the group. */
  target: HTMLElement;
  animations: Animation[];
  /** When the next group may begin, relative to this one's start. */
  handoff: number;
}

/**
 * A one-time entrance that walks the process: each number lights up as the
 * blue line reaches it, publication resolves with a brief emphasis, and only
 * then does the dashed path lead to the optional care. On desktop the row
 * plays as one sequence; below 64rem each step waits for the visitor to scroll
 * to it, with the line drawing down into it. Server styles are the final state.
 */
export function ProcessMotion() {
  useEffect(() => {
    const section = document.getElementById("como-funciona");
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

    const header = section.querySelector<HTMLElement>(".text-center");
    const heading = header?.querySelector<HTMLElement>("h2");
    const description = header?.querySelector<HTMLElement>("p");
    const list = section.querySelector<HTMLElement>(".process-steps");
    const care = section.querySelector<HTMLElement>(".process-care");
    const steps = Array.from(
      section.querySelectorAll<HTMLElement>(".process-step"),
    );
    if (!header || !heading || !description || !list || !care || !steps.length)
      return;

    const wide = window.matchMedia("(width >= 64rem)").matches;
    const initialWidth = window.innerWidth;
    const groups: Group[] = [];
    let observer: IntersectionObserver | undefined;
    let nextStart = 0;
    let retired = false;

    const settle = () => {
      retired = true;
      observer?.disconnect();
      groups.forEach(({ animations }) =>
        animations.forEach((animation) => animation.cancel()),
      );
      groups.length = 0;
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
      target: Element | null,
      frames: Keyframe[],
      duration: number,
      delay: number,
      easing: string = timing.easing,
    ) => {
      if (!target) return [];
      const animation = target.animate(frames, {
        duration,
        delay,
        easing,
        fill: "backwards",
      });
      animation.pause();
      animation.currentTime = 0;
      animation.finished.catch(() => {});
      return [animation];
    };
    const rise = (distance: number) => [
      { opacity: 0, transform: `translateY(${distance}px)` },
      { opacity: 1, transform: "none" },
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
        const color = (name: string) =>
          styles.getPropertyValue(`--color-${name}`).trim();
        const light = color("accent-text");
        // The line travels at an even pace so it reads as one movement.
        const travel = "cubic-bezier(0.45, 0, 0.55, 1)";
        const scale = wide ? "scaleX" : "scaleY";

        // Lights a number and reveals its step; publication gets the emphasis.
        const reveal = (step: HTMLElement, at: number) => {
          const last = step === steps.at(-1);
          const title = step.querySelector(".process-title");
          return [
            ...prepare(
              step.querySelector(".process-index"),
              last
                ? [
                    { opacity: 0.3, transform: "scale(1)" },
                    { opacity: 1, transform: "scale(1.3)", offset: 0.35 },
                    { opacity: 1, transform: "scale(1)" },
                  ]
                : [{ opacity: 0.3 }, { opacity: 1 }],
              last ? 900 : 400,
              at,
            ),
            ...prepare(title, rise(16), 700, at + 60),
            ...(last
              ? prepare(
                  title,
                  [{ color: light }, { color: light, offset: 0.3 }, {}],
                  1200,
                  at + 60,
                )
              : []),
            ...prepare(
              step.querySelector(".process-description"),
              rise(16),
              700,
              at + 140,
            ),
          ];
        };
        const fill = (step: HTMLElement | undefined, at: number) =>
          prepare(
            step?.querySelector(".process-fill") ?? null,
            [{ transform: `${scale}(0)` }, { transform: `${scale}(1)` }],
            stepInterval - 40,
            at,
            travel,
          );

        groups.push({
          target: header,
          handoff: timing.afterHeading + 300,
          animations: [
            ...prepare(
              heading,
              [
                {
                  clipPath: "inset(0 -4% 100% -4%)",
                  transform: "translateY(32px)",
                },
                { clipPath: "inset(-12% -4% -18% -4%)", transform: "none" },
              ],
              timing.heading,
              0,
            ),
            ...prepare(
              heading.querySelector(".text-accent"),
              [
                { opacity: 0, color: light },
                { opacity: 1, color: light, offset: 0.6 },
                { opacity: 1, color: color("accent") },
              ],
              timing.accent,
              timing.accentDelay,
            ),
            ...prepare(description, rise(20), timing.copy, timing.afterHeading),
          ],
        });

        if (wide)
          groups.push({
            target: list,
            handoff: (steps.length - 1) * stepInterval + 700,
            animations: steps.flatMap((step, index) => [
              ...reveal(step, index * stepInterval),
              ...fill(step, index * stepInterval + 40),
            ]),
          });
        else
          steps.forEach((step, index) =>
            groups.push({
              target: step,
              handoff: index ? stepInterval + 300 : 300,
              // The line draws down from the previous number into this one.
              animations: index
                ? [...fill(steps[index - 1], 0), ...reveal(step, stepInterval)]
                : reveal(step, 0),
            }),
          );

        // The dashed connection follows publication, then the optional care.
        const dashed = steps.at(-1)?.querySelector(".process-line");
        groups.push({
          target: care,
          handoff: 0,
          animations: [
            ...prepare(
              dashed ?? null,
              wide
                ? [
                    { clipPath: "inset(0 100% calc(100% - 2px) 0)" },
                    { clipPath: "inset(0 0 calc(100% - 2px) 0)", offset: 0.55 },
                    { clipPath: "inset(0 0 0 0)" },
                  ]
                : [
                    { clipPath: "inset(0 0 100% 0)" },
                    { clipPath: "inset(0 0 0 0)" },
                  ],
              wide ? 1000 : 700,
              0,
              travel,
            ),
            ...prepare(care, rise(16), timing.copy, wide ? 820 : 520),
          ],
        });

        observer = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              const group = groups.find(
                ({ target }) => target === entry.target,
              );
              const visible =
                entry.isIntersecting && entry.intersectionRatio >= 0.12;
              const passed =
                !entry.isIntersecting && entry.boundingClientRect.bottom < 0;
              if (!group || !(visible || passed)) continue;
              observer?.unobserve(entry.target);
              // Fast scrolling must never leave skipped content hidden.
              if (passed) {
                group.animations.forEach((animation) => animation.cancel());
                continue;
              }
              // Steps keep their order when several arrive together.
              const now = performance.now();
              const start = Math.max(now, nextStart);
              nextStart = start + group.handoff;
              group.animations.forEach((animation) => {
                animation.effect?.updateTiming({
                  delay:
                    Number(animation.effect.getTiming().delay ?? 0) +
                    start -
                    now,
                });
                animation.play();
              });
            }
          },
          { rootMargin: "0px 0px -12% 0px", threshold: [0, 0.12] },
        );
        groups.forEach(({ target }) => observer?.observe(target));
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
