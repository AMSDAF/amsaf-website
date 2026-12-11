"use client";

import { useEffect, useRef, type ComponentPropsWithoutRef } from "react";

import { isInViewport } from "@/lib/is-in-viewport";
import { serviceEntranceTiming as timing } from "./service-entrance-timing";

const entranceEase = timing.easing;

export function ScopeMotion({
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
    const columns = section.querySelector<HTMLElement>(
      ".service-editorial-scopeColumns",
    );
    const upper = section.querySelector<HTMLElement>(
      ".service-editorial-scopeRuleUpper",
    );
    const lower = section.querySelector<HTMLElement>(
      ".service-editorial-scopeRuleLower",
    );
    const divider = section.querySelector<HTMLElement>(
      ".service-editorial-scopeDivider",
    );
    const closing = section.querySelector<HTMLElement>(
      ".service-editorial-scopeConclusion",
    );
    const blocks = [
      ...section.querySelectorAll<HTMLElement>(".service-editorial-scopeBlock"),
    ];
    if (
      !heading ||
      !paragraph ||
      !columns ||
      !upper ||
      !lower ||
      !divider ||
      !closing ||
      blocks.length !== 2
    )
      return;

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
      section?.setAttribute("data-scope-motion", "settled");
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
      section?.setAttribute("data-scope-motion", "running");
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
      animation.id = `scope-${id}`;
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
        const closingAccent = closing.querySelector<HTMLElement>("span");
        if (!accent || !closingAccent) {
          finish();
          return;
        }
        const content = styles.getPropertyValue("--color-content").trim();
        const blue = styles.getPropertyValue("--color-accent").trim();
        const smallBlue = styles.getPropertyValue("--color-accent-text").trim();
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
          [{ color: content }, { color: blue }],
          timing.accent,
          timing.accentDelay,
          "accent",
        );
        const reveal = (
          target: HTMLElement,
          delay: number,
          id: string,
          duration: number = timing.copy,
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
        const line = (
          target: HTMLElement,
          delay: number,
          id: string,
          vertical = false,
        ) =>
          prepare(
            target,
            [
              { transform: vertical ? "scaleY(0)" : "scaleX(0)" },
              { transform: vertical ? "scaleY(1)" : "scaleX(1)" },
            ],
            timing.rule,
            delay,
            id,
          );
        const copy = reveal(
          paragraph,
          desktop ? timing.afterHeading : 0,
          "introduction",
        );
        const topLine = line(upper, desktop ? 420 : 0, "upper-rule");
        const first = reveal(
          blocks[0],
          desktop ? 600 : 120,
          "included",
          timing.item,
        );
        const second = reveal(
          blocks[1],
          desktop ? 600 : 80,
          "additional",
          timing.item,
        );
        const middle = line(divider, desktop ? 600 : 0, "divider", desktop);
        const bottomLine = line(lower, desktop ? 850 : 0, "lower-rule");
        const conclusion = reveal(closing, desktop ? 1000 : 160, "closing");
        const conclusionAccent = prepare(
          closingAccent,
          [{ color: content }, { color: smallBlue }],
          timing.accent,
          desktop ? 1180 : 320,
          "closing-accent",
        );
        if (desktop) {
          // A single editorial sequence; its unmasked container owns visibility.
          groups.set(section.querySelector<HTMLElement>(".site-container")!, [
            title,
            emphasis,
            copy,
            topLine,
            first,
            second,
            middle,
            bottomLine,
            conclusion,
            conclusionAccent,
          ]);
        } else {
          groups.set(heading.parentElement!, [title, emphasis]);
          groups.set(paragraph, [copy]);
          groups.set(blocks[0], [topLine, first]);
          groups.set(blocks[1], [middle, second]);
          groups.set(closing, [bottomLine, conclusion, conclusionAccent]);
          // Coordinate visible blocks; later viewport entries start promptly
          // once the preceding reading moment has elapsed.
          follows.set(paragraph, {
            target: heading.parentElement!,
            after: timing.afterHeading,
          });
          follows.set(blocks[0], { target: paragraph, after: 180 });
          follows.set(blocks[1], { target: blocks[0], after: 240 });
          follows.set(closing, { target: blocks[1], after: 260 });
        }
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
        section.setAttribute("data-scope-motion", "ready");
      } catch {
        finish();
      }
    }, finish);

    return () => {
      disposed = true;
      detach();
      animations.forEach((animation) => animation.cancel());
      section.removeAttribute("data-scope-motion");
    };
  }, []);

  return (
    <section {...props} ref={ref}>
      {children}
    </section>
  );
}
