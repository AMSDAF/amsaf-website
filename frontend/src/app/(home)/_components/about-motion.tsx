"use client";

import { useEffect } from "react";
import { serviceEntranceTiming as timing } from "@/components/service-entrance-timing";
import { isInViewport } from "@/lib/is-in-viewport";

interface Group {
  /** The element whose arrival starts the group. */
  target: HTMLElement;
  animations: Animation[];
  /** When the next group may begin, relative to this one's start. */
  handoff: number;
}

/**
 * A one-time entrance: the statement and introduction, then each principle
 * with its icon drawn before its text, then the founder card, whose portrait
 * is unveiled by a mask (across beside the text, downward when stacked) while
 * the information beside it arrives. Server styles are the final state.
 */
export function AboutMotion() {
  useEffect(() => {
    const section = document.getElementById("sobre");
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
    const introduction = header?.querySelector<HTMLElement>("p");
    const principles = section.querySelector<HTMLElement>(".about-principles");
    const frame = section.querySelector<HTMLElement>(".about-founder-frame");
    const portrait = section.querySelector<HTMLElement>(".about-portrait");
    const body = section.querySelector<HTMLElement>(".about-founder-body");
    if (
      !header ||
      !heading ||
      !introduction ||
      !principles ||
      !frame ||
      !portrait ||
      !body
    )
      return;

    const beside = window.matchMedia("(width >= 40rem)").matches;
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
        const light = styles.getPropertyValue("--color-accent-text").trim();

        groups.push({
          target: header,
          handoff: timing.afterHeading + 300,
          animations: [
            // The mask uncovers the statement from its first line down.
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
                {
                  opacity: 1,
                  color: styles.getPropertyValue("--color-accent").trim(),
                },
              ],
              timing.accent,
              timing.accentDelay,
            ),
            ...prepare(
              introduction,
              rise(20),
              timing.copy,
              timing.afterHeading,
            ),
          ],
        });

        // Each icon draws its outline, then its statement follows.
        const items = Array.from(principles.children) as HTMLElement[];
        const itemGap = 260;
        groups.push({
          target: principles,
          handoff: (items.length - 1) * itemGap + 500,
          animations: items.flatMap((item, index) => {
            const at = index * itemGap;
            return [
              ...prepare(
                item.querySelector("svg"),
                [
                  { opacity: 0, transform: "scale(0.85)" },
                  { opacity: 1, transform: "none" },
                ],
                500,
                at,
              ),
              ...Array.from(item.querySelectorAll("path")).flatMap((path) =>
                prepare(
                  path,
                  [
                    { strokeDasharray: "1 1", strokeDashoffset: 1 },
                    { strokeDasharray: "1 1", strokeDashoffset: 0 },
                  ],
                  900,
                  at,
                ),
              ),
              ...prepare(
                item.querySelector(".about-principle-label"),
                beside
                  ? rise(16)
                  : [
                      { opacity: 0, transform: "translateX(-12px)" },
                      { opacity: 1, transform: "none" },
                    ],
                timing.copy,
                at + 320,
              ),
            ];
          }),
        });

        // The portrait opens toward the text beside it, or downward when the
        // card stacks; the information arrives from the same direction.
        groups.push({
          target: frame,
          handoff: 0,
          animations: [
            ...prepare(frame, rise(24), timing.frame, 0),
            ...prepare(
              portrait,
              [
                {
                  clipPath: beside ? "inset(0 100% 0 0)" : "inset(0 0 100% 0)",
                },
                { clipPath: "inset(0 0 0 0)" },
              ],
              1300,
              240,
            ),
            ...(Array.from(body.children) as HTMLElement[]).flatMap(
              (child, index) =>
                prepare(
                  child,
                  beside
                    ? [
                        { opacity: 0, transform: "translateX(-20px)" },
                        { opacity: 1, transform: "none" },
                      ]
                    : rise(16),
                  timing.copy,
                  (beside ? 640 : 900) + index * 110,
                ),
            ),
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
              // Groups keep their order when several arrive together.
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
