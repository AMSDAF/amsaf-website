"use client";

import { useEffect, useRef, type ComponentPropsWithoutRef } from "react";

import { isInViewport } from "@/lib/is-in-viewport";
import { serviceEntranceTiming as timing } from "./service-entrance-timing";

const entranceEase = timing.easing;
const timelineDuration = 1400;

export function BenefitsMotion({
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

    const container = section.querySelector<HTMLElement>(".site-container");
    const heading = section.querySelector<HTMLElement>("h2");
    const accent = heading?.querySelector<HTMLElement>("span");
    const copy = section.querySelector<HTMLElement>(".service-editorial-lede");
    const detail = section.querySelector<HTMLElement>(
      ".service-editorial-benefitDetail",
    );
    const timeline = section.querySelector<HTMLElement>(
      ".service-editorial-day",
    );
    const track = timeline?.querySelector<HTMLElement>("div");
    const fill = timeline?.querySelector<HTMLElement>(
      ".service-editorial-dayFill",
    );
    const labels = [
      ...(timeline?.querySelectorAll<HTMLElement>(":scope > span") ?? []),
    ];
    if (
      !container ||
      !heading ||
      !accent ||
      !copy ||
      !detail ||
      !timeline ||
      !track ||
      !fill ||
      !labels.length
    )
      return;

    const desktop = window.matchMedia("(width >= 64rem)").matches;
    const shift = desktop ? 24 : 14;
    const animations: Animation[] = [];
    const pending = new Set<Animation>();
    const visible = new Set<Element>();
    const groups: {
      target: Element;
      animations: Animation[];
      played: boolean;
      timeline?: boolean;
    }[] = [];
    let observer: IntersectionObserver | undefined;
    let disposed = false;
    let retired = false;
    let scrollIntent = false;
    let detailStartedAt: number | undefined;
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
      section?.setAttribute("data-benefits-motion", "settled");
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
      if (!scrollIntent && window.scrollY > 0) scrollIntent = true;
      playVisible();
    }
    function playVisible() {
      if (disposed || retired || !scrollIntent) return;
      for (const group of groups) {
        if (group.played || !visible.has(group.target)) continue;
        group.played = true;
        if (group.target === detail) detailStartedAt = performance.now();
        // The timeline waits for the preceding block to finish entering, even
        // when both observers report visibility during the same scroll frame.
        if (group.timeline) {
          const wait = Math.max(
            0,
            (detailStartedAt ?? performance.now()) +
              timing.copy +
              120 -
              performance.now(),
          );
          group.animations.forEach((animation) => {
            const delay = Number(animation.effect?.getTiming().delay ?? 0);
            animation.effect?.updateTiming({ delay: delay + wait });
          });
        }
        section?.setAttribute("data-benefits-motion", "running");
        group.animations.forEach((animation) => {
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
        observer?.unobserve(group.target);
      }
    }
    function prepare(
      target: HTMLElement,
      frames: Keyframe[],
      duration: number,
      delay: number,
      id: string,
      easing: string = entranceEase,
    ) {
      const animation = target.animate(frames, {
        duration,
        delay,
        easing,
        fill: "both",
      });
      animation.id = `benefits-${id}`;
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
        const blue = styles.getPropertyValue("--color-accent").trim();
        const labelBlue = styles.getPropertyValue("--color-accent-text").trim();
        const muted = styles.getPropertyValue("--color-content-muted").trim();
        const content = styles.getPropertyValue("--color-content").trim();
        const trackBox = track.getBoundingClientRect();
        const positions = labels.map((label, index) => {
          if (!index) return 0;
          if (index === labels.length - 1) return 1;
          const box = label.getBoundingClientRect();
          return Math.min(
            1,
            Math.max(0, (box.x + box.width / 2 - trackBox.x) / trackBox.width),
          );
        });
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
        const reveal = (target: HTMLElement, delay: number, id: string) =>
          prepare(
            target,
            [
              { opacity: 0, transform: `translateY(${shift * 0.65}px)` },
              { opacity: 1, transform: "none" },
            ],
            timing.copy,
            delay,
            id,
          );
        const introduction = reveal(copy, desktop ? 160 : 80, "introduction");
        const supporting = reveal(detail, desktop ? 260 : 120, "detail");
        const timelineDelay = desktop ? 1100 : 0;
        const line = prepare(
          fill,
          [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }],
          timelineDuration,
          timelineDelay,
          "timeline",
          "linear",
        );
        const times = labels.map((label, index) =>
          prepare(
            label,
            [{ color: muted }, { color: labelBlue }],
            120,
            timelineDelay + positions[index] * timelineDuration,
            `time-${index}`,
            "linear",
          ),
        );

        if (desktop) {
          groups.push({
            target: container,
            animations: [
              title,
              emphasis,
              introduction,
              supporting,
              line,
              ...times,
            ],
            played: false,
          });
        } else {
          groups.push(
            { target: container, animations: [title, emphasis], played: false },
            { target: copy, animations: [introduction], played: false },
            { target: detail, animations: [supporting], played: false },
            {
              target: timeline,
              animations: [line, ...times],
              played: false,
              timeline: true,
            },
          );
        }
        observer = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (entry.isIntersecting && entry.intersectionRatio >= 0.08)
                visible.add(entry.target);
              else visible.delete(entry.target);
            }
            playVisible();
          },
          { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
        );
        groups.forEach(({ target }) => observer!.observe(target));
        section.setAttribute("data-benefits-motion", "ready");
      } catch {
        finish();
      }
    }, finish);

    return () => {
      disposed = true;
      detach();
      animations.forEach((animation) => animation.cancel());
      section.removeAttribute("data-benefits-motion");
    };
  }, []);

  return (
    <section {...props} ref={ref}>
      {children}
    </section>
  );
}
