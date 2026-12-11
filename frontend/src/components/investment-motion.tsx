"use client";

import { useEffect, useRef, type ComponentPropsWithoutRef } from "react";

import { isInViewport } from "@/lib/is-in-viewport";
import { serviceEntranceTiming as timing } from "./service-entrance-timing";

const entranceEase = timing.easing;

export function InvestmentMotion({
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
    const value = section.querySelector<HTMLElement>(
      ".service-editorial-investmentValue",
    );
    const label = section.querySelector<HTMLElement>(
      ".service-editorial-priceLabel",
    );
    const price = section.querySelector<HTMLElement>(
      ".service-editorial-price",
    );
    const description = section.querySelector<HTMLElement>(
      ".service-editorial-investmentDescription",
    );
    const upper = section.querySelector<HTMLElement>(
      ".service-editorial-investmentRuleUpper",
    );
    const middle = section.querySelector<HTMLElement>(
      ".service-editorial-investmentRuleMiddle",
    );
    const lower = section.querySelector<HTMLElement>(
      ".service-editorial-investmentRuleLower",
    );
    const note = section.querySelector<HTMLElement>(
      ".service-editorial-priceNote",
    );
    const proposal = note?.querySelector<HTMLElement>("p");
    const cta = section.querySelector<HTMLElement>(
      ".service-editorial-investmentPresentation > a",
    );
    if (
      !heading ||
      !paragraph ||
      !value ||
      !label ||
      !price ||
      !description ||
      !upper ||
      !middle ||
      !lower ||
      !note ||
      !proposal ||
      !cta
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
      section?.setAttribute("data-investment-motion", "settled");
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
      section?.setAttribute("data-investment-motion", "running");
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
      animation.id = `investment-${id}`;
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
        const line = (target: HTMLElement, delay: number, id: string) =>
          prepare(
            target,
            [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }],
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
        const investmentLabel = reveal(
          label,
          desktop ? 600 : 90,
          "label",
          timing.label,
        );
        // Reveal the complete catalog value; never mutate or count its digits.
        const investmentPrice = reveal(
          price,
          desktop ? 700 : 180,
          "price",
          timing.item,
        );
        const supporting = reveal(
          description,
          desktop ? 800 : 270,
          "description",
          timing.copy,
        );
        const middleLine = line(middle, desktop ? 950 : 0, "middle-rule");
        const explanation = reveal(proposal, desktop ? 1100 : 160, "proposal");
        const action = reveal(cta, desktop ? 1260 : 0, "cta", timing.action);
        const bottomLine = line(lower, desktop ? 1450 : 200, "lower-rule");
        if (desktop) {
          groups.set(section.querySelector<HTMLElement>(".site-container")!, [
            title,
            emphasis,
            copy,
            topLine,
            investmentLabel,
            investmentPrice,
            supporting,
            middleLine,
            explanation,
            action,
            bottomLine,
          ]);
        } else {
          groups.set(heading.parentElement!, [title, emphasis]);
          groups.set(paragraph, [copy]);
          groups.set(value, [
            topLine,
            investmentLabel,
            investmentPrice,
            supporting,
          ]);
          groups.set(note, [middleLine, explanation]);
          groups.set(cta, [action, bottomLine]);
          follows.set(paragraph, {
            target: heading.parentElement!,
            after: timing.afterHeading,
          });
          follows.set(value, { target: paragraph, after: 180 });
          follows.set(note, { target: value, after: 480 });
          follows.set(cta, { target: note, after: 380 });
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
        section.setAttribute("data-investment-motion", "ready");
      } catch {
        finish();
      }
    }, finish);

    return () => {
      disposed = true;
      detach();
      animations.forEach((animation) => animation.cancel());
      section.removeAttribute("data-investment-motion");
    };
  }, []);

  return (
    <section {...props} ref={ref}>
      {children}
    </section>
  );
}
