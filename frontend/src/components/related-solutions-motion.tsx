"use client";

import { useEffect, useRef, type ComponentPropsWithoutRef } from "react";

import { isInViewport } from "@/lib/is-in-viewport";
import { serviceEntranceTiming as timing } from "./service-entrance-timing";

const entranceEase = timing.easing;

export function RelatedSolutionsMotion({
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
    const list = section.querySelector<HTMLElement>(".service-solutions-list");
    const action = section.querySelector<HTMLElement>(
      ".service-solutions-action",
    );
    const rows = [
      ...(list?.querySelectorAll<HTMLElement>(":scope > li") ?? []),
    ];
    if (!heading || !paragraph || !list || !action || !rows.length) return;

    const desktop = window.matchMedia("(width >= 64rem)").matches;
    const shift = desktop ? 24 : 14;
    const animations: Animation[] = [];
    const pending = new Set<Animation>();
    const visible = new Set<Element>();
    const played = new Set<Element>();
    const groups = new Map<Element, Animation[]>();
    const follows = new Map<Element, { target: Element; after: number }>();
    const starts = new Map<Element, number>();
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
      section?.setAttribute("data-solutions-motion", "settled");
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
        groups.forEach((_, target) => {
          if (visible.has(target)) playGroup(target);
        });
      }
    }
    function playGroup(target: Element) {
      if (disposed || retired || !scrollIntent || played.has(target)) return;
      played.add(target);
      section?.setAttribute("data-solutions-motion", "running");
      const now = performance.now();
      const preceding = follows.get(target);
      const start = preceding
        ? Math.max(
            now,
            (starts.get(preceding.target) ?? now - preceding.after) +
              preceding.after,
          )
        : now;
      starts.set(target, start);
      groups.get(target)?.forEach((animation) => {
        const delay = Number(animation.effect?.getTiming().delay ?? 0);
        animation.effect?.updateTiming({ delay: delay + start - now });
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
      animation.id = `solutions-${id}`;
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
        if (!accent) {
          finish();
          return;
        }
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
        const copy = prepare(
          paragraph,
          [
            { opacity: 0, transform: `translateY(${shift * 0.65}px)` },
            { opacity: 1, transform: "none" },
          ],
          timing.copy,
          0,
          "introduction",
        );
        groups.set(heading.parentElement!, [title, emphasis]);
        groups.set(paragraph, [copy]);
        follows.set(paragraph, {
          target: heading.parentElement!,
          after: timing.afterHeading,
        });
        rows.forEach((row, index) => {
          const reveal = prepare(
            row,
            [
              { opacity: 0, transform: `translateY(${shift * 0.65}px)` },
              { opacity: 1, transform: "none" },
            ],
            timing.item,
            0,
            `row-${index + 1}`,
          );
          // Borders enter with their rows. Observe unmasked row geometry.
          groups.set(row, [reveal]);
          follows.set(row, {
            target: index === 0 ? paragraph : rows[index - 1],
            after: index === 0 ? 220 : timing.stagger,
          });
        });
        const link = prepare(
          action,
          [
            { opacity: 0, transform: `translateY(${shift * 0.65}px)` },
            { opacity: 1, transform: "none" },
          ],
          timing.action,
          0,
          "all-link",
        );
        groups.set(action, [link]);
        follows.set(action, {
          target: rows[rows.length - 1],
          after: timing.item,
        });
        observer = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (entry.isIntersecting && entry.intersectionRatio >= 0.12) {
                visible.add(entry.target);
              } else visible.delete(entry.target);
            }
            groups.forEach((_, target) => {
              if (visible.has(target)) playGroup(target);
            });
          },
          { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
        );
        groups.forEach((_, target) => observer!.observe(target));
        section.setAttribute("data-solutions-motion", "ready");
      } catch {
        finish();
      }
    }, finish);

    return () => {
      disposed = true;
      detach();
      animations.forEach((animation) => animation.cancel());
      section.removeAttribute("data-solutions-motion");
    };
  }, []);

  return (
    <section {...props} ref={ref}>
      {children}
    </section>
  );
}
