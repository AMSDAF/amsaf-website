"use client";

import { useEffect, useRef, type ComponentPropsWithoutRef } from "react";

import { isInViewport } from "@/lib/is-in-viewport";
import { serviceEntranceTiming as timing } from "./service-entrance-timing";

const entranceEase = timing.easing;

export function IdentificationMotion({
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
    const list = section.querySelector<HTMLElement>(".service-editorial-rows");
    const rows = [
      ...section.querySelectorAll<HTMLElement>(
        ".service-editorial-audienceRow",
      ),
    ];
    if (!heading || !paragraph || !list || !rows.length) return;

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
      section?.setAttribute("data-identification-motion", "settled");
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
      section?.setAttribute("data-identification-motion", "running");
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
      animation.id = `identification-${id}`;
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
      if (window.scrollY > 0 || location.hash || document.hidden) {
        finish();
        return;
      }
      try {
        // Anything painted in the first viewport stays readable. Only content
        // still below the fold is prepared for its scroll entrance.
        const introduction = heading.parentElement!;
        const animateIntroduction = !isInViewport(introduction);
        const animateList = !isInViewport(list);
        const hiddenRows = rows.filter((row) => !isInViewport(row));
        // The desktop chapter needs the whole section below the fold; otherwise
        // the remaining blocks enter on their own, as on narrower screens.
        const chapter =
          desktop &&
          animateIntroduction &&
          animateList &&
          hiddenRows.length === rows.length;

        const introductionAnimations = animateIntroduction
          ? [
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
              ),
              prepare(
                paragraph,
                [
                  {
                    opacity: 0,
                    transform: `translateY(${shift * 0.65}px)`,
                    clipPath: "inset(0 -2% 100% -2%)",
                  },
                  {
                    opacity: 1,
                    transform: "none",
                    clipPath: "inset(-8% -2% -8% -2%)",
                  },
                ],
                timing.copy,
                desktop ? 100 : 60,
                "introduction",
              ),
            ]
          : [];
        // Fading the list with its first row includes the existing top rule.
        const topRuleAnimations = animateList
          ? [
              prepare(
                list,
                [{ opacity: 0 }, { opacity: 1 }],
                timing.ruleFade,
                chapter ? 100 : 0,
                "top-rule",
              ),
            ]
          : [];
        const rowAnimations = hiddenRows.map((row, index) =>
          prepare(
            row,
            [
              {
                opacity: 0,
                transform: `translateY(${shift}px)`,
                ...(chapter && { clipPath: "inset(0 -2px 100% -2px)" }),
              },
              {
                opacity: 1,
                transform: "none",
                ...(chapter && { clipPath: "inset(-2px)" }),
              },
            ],
            timing.item,
            chapter ? 160 + index * timing.stagger : 0,
            `item-${rows.indexOf(row) + 1}`,
          ),
        );

        if (chapter) {
          groups.set(introduction, [
            ...introductionAnimations,
            ...topRuleAnimations,
            ...rowAnimations,
          ]);
        } else {
          // Observe the unmasked block, not the heading's initially empty clip.
          if (animateIntroduction)
            groups.set(introduction, introductionAnimations);
          hiddenRows.forEach((row, index) =>
            groups.set(
              row,
              index === 0
                ? [...topRuleAnimations, rowAnimations[index]]
                : [rowAnimations[index]],
            ),
          );
        }
        if (!groups.size) {
          finish();
          return;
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
        section.setAttribute("data-identification-motion", "ready");
      } catch {
        finish();
      }
    }, finish);

    return () => {
      disposed = true;
      detach();
      animations.forEach((animation) => animation.cancel());
      section.removeAttribute("data-identification-motion");
    };
  }, []);

  return (
    <section {...props} ref={ref}>
      {children}
    </section>
  );
}
