"use client";

import { useEffect } from "react";
import { serviceEntranceTiming as timing } from "@/components/service-entrance-timing";
import { isInViewport } from "@/lib/is-in-viewport";

type Step = {
  target: HTMLElement;
  frames: Keyframe[];
  duration: number;
  delay?: number;
};

const storyDelay = 700;

const rise = (distance: number): Keyframe[] => [
  { opacity: 0, transform: `translateY(${distance}px)` },
  { opacity: 1, transform: "none" },
];

/**
 * One-time entrances below the presentation. The presentation and description
 * are CSS-only, so they start with the first paint. Content already on screen when this runs is
 * never hidden, and nothing replays on return.
 */
export function ProjectMotion() {
  useEffect(() => {
    const page = document.querySelector<HTMLElement>("[data-project-page]");
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (
      !page ||
      preference.matches ||
      window.location.hash ||
      window.scrollY > 0 ||
      document.hidden ||
      !("IntersectionObserver" in window) ||
      typeof page.animate !== "function"
    )
      return;

    const one = (selector: string) => page.querySelector<HTMLElement>(selector);
    const all = (selector: string) =>
      Array.from(page.querySelectorAll<HTMLElement>(selector));
    const groups = new Map<HTMLElement, Animation[]>();
    // Groups whose shared delay is skipped when they are reached.
    const skipped = new Set<HTMLElement>();
    const initialWidth = window.innerWidth;
    let lastStart = -Infinity;
    let observer: IntersectionObserver | undefined;

    const prepare = (trigger: HTMLElement | null, steps: Step[]) => {
      if (!trigger || isInViewport(trigger)) return;
      groups.set(
        trigger,
        steps.map(({ target, frames, duration, delay = 0 }) => {
          const animation = target.animate(frames, {
            duration,
            delay,
            easing: timing.easing,
            fill: "backwards",
          });
          animation.pause();
          animation.currentTime = 0;
          animation.finished.catch(() => {});
          return animation;
        }),
      );
    };
    const settle = () => {
      observer?.disconnect();
      groups.forEach((group) =>
        group.forEach((animation) => animation.cancel()),
      );
      groups.clear();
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

    try {
      // The description starts with the presentation (CSS, delayed by
      // `storyDelay`). Below the first viewport it waits to be reached.
      const story = one(".project-story");
      const css = story
        ?.getAnimations({ subtree: true })
        .filter((animation) => animation instanceof CSSAnimation);
      // Held only while every part is still pending, whatever its progress:
      // off screen, nothing has been seen yet.
      const parts = story?.querySelectorAll(
        "h2, h2 .text-accent, .project-story-copy > *",
      ).length;
      if (story && css && css.length === parts && !isInViewport(story)) {
        css.forEach((animation) => {
          animation.pause();
          animation.currentTime = 0;
        });
        groups.set(story, css);
        skipped.add(story);
      }
      // Screens and characteristics enter as each reaches the reader, so the
      // same rhythm holds in rows and in stacked layouts.
      for (const target of all(".project-gallery > *"))
        prepare(target, [{ target, frames: rise(32), duration: timing.frame }]);
      for (const target of all(".project-features > *"))
        prepare(target, [{ target, frames: rise(16), duration: timing.label }]);
      const closing = one(".project-closing");
      if (closing)
        prepare(
          closing,
          Array.from(closing.children as HTMLCollectionOf<HTMLElement>).map(
            (target, index) => ({
              target,
              frames: rise(16),
              duration: timing.copy,
              delay: index * timing.stagger,
            }),
          ),
        );
    } catch {
      settle();
      return;
    }

    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const target = entry.target as HTMLElement;
          const group = groups.get(target);
          const passed =
            !entry.isIntersecting && entry.boundingClientRect.bottom < 0;
          if (!group || !(entry.intersectionRatio >= 0.12 || passed)) continue;
          observer?.unobserve(target);
          groups.delete(target);
          // Fast scrolling must never leave skipped content hidden on return.
          if (passed) {
            group.forEach((animation) => animation.cancel());
            continue;
          }
          // A capped stagger when several elements arrive together.
          const now = performance.now();
          const wait = Math.min(
            3 * timing.stagger,
            Math.max(0, lastStart + timing.stagger - now),
          );
          lastStart = now + wait;
          group.forEach((animation) => {
            if (skipped.has(target)) animation.currentTime = storyDelay - wait;
            else
              animation.effect?.updateTiming({
                delay: Number(animation.effect.getTiming().delay ?? 0) + wait,
              });
            animation.play();
          });
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: [0, 0.12] },
    );
    groups.forEach((_, target) => observer?.observe(target));

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("hashchange", settle);
    preference.addEventListener("change", changePreference);
    document.addEventListener("visibilitychange", changeVisibility);
    page.addEventListener("focusin", settle);
    return () => {
      // Held CSS entrances survive Strict Mode's effect replay, which holds them
      // again; a real unmount removes them with their elements.
      groups.forEach((group, target) => {
        if (!skipped.has(target))
          group.forEach((animation) => animation.cancel());
      });
      groups.clear();
      observer?.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("hashchange", settle);
      preference.removeEventListener("change", changePreference);
      document.removeEventListener("visibilitychange", changeVisibility);
      page.removeEventListener("focusin", settle);
    };
  }, []);

  return null;
}
