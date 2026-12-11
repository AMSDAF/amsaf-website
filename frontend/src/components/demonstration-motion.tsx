"use client";

import { useEffect, useRef, type ComponentPropsWithoutRef } from "react";

import { isInViewport } from "@/lib/is-in-viewport";
import { serviceEntranceTiming as timing } from "./service-entrance-timing";

const entranceEase = timing.easing;

export function DemonstrationMotion({
  children,
  ...props
}: ComponentPropsWithoutRef<"section">) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = ref.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (
      !section ||
      reduced.matches ||
      window.scrollY > 0 ||
      location.hash ||
      !("IntersectionObserver" in window) ||
      typeof section.animate !== "function"
    )
      return;

    const heading = section.querySelector<HTMLElement>("h2");
    const paragraph = section.querySelector<HTMLElement>(
      ".service-editorial-description",
    );
    const list = section.querySelector<HTMLElement>(
      ".service-editorial-demoFeatures",
    );
    const stage = section.querySelector<HTMLElement>(
      ".service-editorial-demoStage",
    );
    const grid = section.querySelector<HTMLElement>(
      ".service-editorial-demoGrid",
    );
    const note = section.querySelector<HTMLElement>(
      ".service-editorial-demoNote",
    );
    const caption = section.querySelector<HTMLElement>(
      ".service-editorial-demoCaption",
    );
    const rows = [
      ...section.querySelectorAll<HTMLElement>(".service-editorial-demoOption"),
    ];
    if (
      !heading ||
      !paragraph ||
      !list ||
      !stage ||
      !grid ||
      !note ||
      !rows.length
    )
      return;

    const desktop = window.matchMedia("(width >= 64rem)").matches;
    const shift = desktop ? 24 : 14;
    const animations: Animation[] = [];
    const pending = new Set<Animation>();
    const visible = new Set<Element>();
    const played = new Set<Element>();
    const groups = new Map<Element, Animation[]>();
    let observer: IntersectionObserver | undefined;
    let disposed = false;
    let retired = false;
    let scrollIntent = false;
    let width = window.innerWidth;

    const detach = () => {
      observer?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("hashchange", finish);
      reduced.removeEventListener("change", onPreference);
      section.removeEventListener("focusin", finish);
      document.removeEventListener("visibilitychange", onVisibility);
    };
    function finish() {
      if (disposed || retired) return;
      retired = true;
      detach();
      animations.forEach((animation) => animation.cancel());
      pending.clear();
      section?.setAttribute("data-demonstration-motion", "settled");
    }
    function onResize() {
      if (window.innerWidth !== width) finish();
      width = window.innerWidth;
    }
    function onPreference() {
      if (reduced.matches) finish();
    }
    function onVisibility() {
      if (document.hidden) finish();
    }
    function onScroll() {
      if (!scrollIntent && window.scrollY > 0) {
        scrollIntent = true;
        visible.forEach(playGroup);
      }
    }
    function playGroup(target: Element) {
      if (disposed || retired || !scrollIntent || played.has(target)) return;
      played.add(target);
      section?.setAttribute("data-demonstration-motion", "running");
      groups.get(target)?.forEach((animation) => {
        animation.play();
        void animation.finished.then(
          () => {
            if (disposed || retired) return;
            pending.delete(animation);
            animation.cancel();
            if (!pending.size) finish();
          },
          () => {},
        );
      });
      observer?.unobserve(target);
    }
    function prepare(
      target: HTMLElement,
      frames: Keyframe[],
      duration: number,
      delay: number,
      id: string,
    ) {
      const animation = target.animate(frames, {
        duration,
        delay,
        easing: entranceEase,
        fill: "both",
      });
      animation.id = `demonstration-${id}`;
      animation.pause();
      animations.push(animation);
      pending.add(animation);
      return animation;
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("hashchange", finish);
    reduced.addEventListener("change", onPreference);
    section.addEventListener("focusin", finish);
    document.addEventListener("visibilitychange", onVisibility);

    void document.fonts.ready.then(() => {
      if (disposed || retired) return;
      // Restored/deep navigation and late initialization retain readable content.
      if (
        window.scrollY > 0 ||
        location.hash ||
        document.hidden ||
        isInViewport(section.querySelector(".site-container") ?? section)
      ) {
        finish();
        return;
      }
      try {
        const styles = getComputedStyle(section);
        const accent = heading.querySelector<HTMLElement>("span");
        if (!accent) return;
        const emphasis = prepare(
          accent,
          [
            { color: styles.getPropertyValue("--color-content").trim() },
            { color: styles.getPropertyValue("--color-accent").trim() },
          ],
          timing.accent,
          timing.accentDelay,
          "accent",
        );
        const title = prepare(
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
        const copy = prepare(
          paragraph,
          [
            {
              opacity: 0,
              transform: `translateY(${shift * 0.65}px)`,
            },
            {
              opacity: 1,
              transform: "none",
            },
          ],
          timing.copy,
          desktop ? 160 : 80,
          "introduction",
        );
        // Fading the list with its first row includes the existing top rule.
        const topRule = prepare(
          list,
          [{ opacity: 0 }, { opacity: 1 }],
          timing.ruleFade,
          desktop ? 100 : 0,
          "top-rule",
        );
        const itemAnimations = rows.map((row, index) =>
          prepare(
            row,
            [
              {
                opacity: 0,
                transform: `translateY(${shift}px)`,
                ...(desktop && { clipPath: "inset(0 -2px 100% -2px)" }),
              },
              {
                opacity: 1,
                transform: "none",
                ...(desktop && { clipPath: "inset(-2px)" }),
              },
            ],
            timing.item,
            desktop ? 120 + index * timing.stagger : 0,
            `item-${index + 1}`,
          ),
        );

        const frame = prepare(
          stage,
          [
            { opacity: 0, transform: `translateY(${shift * 0.65}px)` },
            { opacity: 1, transform: "none" },
          ],
          timing.frame,
          desktop ? 160 : 0,
          "frame",
        );
        const disclaimer = prepare(
          note,
          [
            { opacity: 0, transform: `translateY(${shift * 0.65}px)` },
            { opacity: 1, transform: "none" },
          ],
          timing.copy,
          desktop ? 160 : 0,
          "note",
        );
        if (desktop) {
          groups.set(heading.parentElement!, [title, emphasis, copy]);
          groups.set(grid, [topRule, ...itemAnimations, frame, disclaimer]);
        } else {
          // Observe unmasked layout containers, never the clipped heading itself.
          groups.set(heading.parentElement!, [title, emphasis]);
          groups.set(paragraph, [copy]);
          groups.set(stage, [frame]);
          rows.forEach((row, index) =>
            groups.set(
              row,
              index === 0
                ? [topRule, itemAnimations[index]]
                : [itemAnimations[index]],
            ),
          );
          groups.set(note, [disclaimer]);
          // The caption is only rendered by the compact phone layout.
          if (caption?.offsetParent)
            groups.set(caption, [
              prepare(
                caption,
                [{ opacity: 0 }, { opacity: 1 }],
                timing.copy,
                0,
                "caption",
              ),
            ]);
        }
        observer = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (entry.isIntersecting && entry.intersectionRatio >= 0.12) {
                visible.add(entry.target);
                playGroup(entry.target);
              } else visible.delete(entry.target);
            }
          },
          { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
        );
        groups.forEach((_, target) => observer!.observe(target));
        section.setAttribute("data-demonstration-motion", "ready");
      } catch {
        finish();
      }
    }, finish);

    return () => {
      disposed = true;
      detach();
      animations.forEach((animation) => animation.cancel());
      section.removeAttribute("data-demonstration-motion");
    };
  }, []);

  return (
    <section {...props} ref={ref}>
      {children}
    </section>
  );
}
