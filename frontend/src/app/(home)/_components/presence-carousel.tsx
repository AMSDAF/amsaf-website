"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { installPresenceLight } from "./presence-light";
import { installPresenceMotion } from "./presence-motion";

interface PresenceCarouselProps {
  children: ReactNode;
  titles: readonly string[];
}

export function PresenceCarousel({ children, titles }: PresenceCarouselProps) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [{ activeIndex, direction }, setPosition] = useState({
    activeIndex: 0,
    direction: "forward",
  });
  const [announcement, setAnnouncement] = useState("");

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const cards = Array.from(track.children) as HTMLElement[];
    const mobile = window.matchMedia("(width < 48rem)");
    let active = 0;
    let announced = 0;
    let requested: number | null = null;
    let width = track.clientWidth;
    let wasMobile = mobile.matches;
    let scrollFrame = 0;
    let resizeFrame = 0;
    let settleTimer: ReturnType<typeof setTimeout> | undefined;

    // Clamp the final card to the real scroll limit: it aligns at the end gutter.
    const offsets = () => {
      const left = track.getBoundingClientRect().left;
      const padding =
        parseFloat(getComputedStyle(track).scrollPaddingInlineStart) || 0;
      const maximum = track.scrollWidth - track.clientWidth;
      return cards.map((card) =>
        Math.max(
          0,
          Math.min(
            maximum,
            card.getBoundingClientRect().left -
              left +
              track.scrollLeft -
              padding,
          ),
        ),
      );
    };
    const nearest = () => {
      const targets = offsets();
      return targets.reduce(
        (best, target, index) =>
          Math.abs(track.scrollLeft - target) <
          Math.abs(track.scrollLeft - targets[best])
            ? index
            : best,
        0,
      );
    };
    const resize = () => {
      if (width === track.clientWidth && wasMobile === mobile.matches) return;
      width = track.clientWidth;
      wasMobile = mobile.matches;
      requested = null;
      clearTimeout(settleTimer);
      cancelAnimationFrame(scrollFrame);
      scrollFrame = 0;
      cancelAnimationFrame(resizeFrame);
      const retained = active;
      resizeFrame = requestAnimationFrame(() => {
        resizeFrame = 0;
        if (mobile.matches) {
          track.setAttribute(
            "aria-keyshortcuts",
            "ArrowLeft ArrowRight Home End",
          );
          track.scrollTo({ left: offsets()[retained], behavior: "instant" });
          setPosition((previous) => ({ ...previous, activeIndex: retained }));
        }
        if (!mobile.matches) track.removeAttribute("aria-keyshortcuts");
        announced = retained;
        setAnnouncement("");
      });
    };
    const synchronize = () => {
      if (!mobile.matches || resizeFrame) return;
      // A scroll event may precede ResizeObserver after a viewport change.
      if (width !== track.clientWidth || wasMobile !== mobile.matches) {
        resize();
        return;
      }
      const next = nearest();
      if (next !== active) {
        // Actual active-card transitions, never keyboard intent or gesture jitter.
        const direction = next > active ? "forward" : "backward";
        active = next;
        setPosition({ activeIndex: next, direction });
      }
    };
    const settle = () => {
      clearTimeout(settleTimer);
      if (!mobile.matches || resizeFrame) return;
      synchronize();
      requested = null;
      if (announced !== active) {
        announced = active;
        setAnnouncement(
          `Argumento ${active + 1} de ${titles.length}: ${titles[active]}`,
        );
      }
    };
    const scroll = () => {
      if (!mobile.matches) return;
      if (!scrollFrame) {
        scrollFrame = requestAnimationFrame(() => {
          scrollFrame = 0;
          synchronize();
        });
      }
      clearTimeout(settleTimer);
      // Fallback for browsers without scrollend; never drives or blocks scrolling.
      settleTimer = setTimeout(settle, 180);
    };
    const keydown = (event: KeyboardEvent) => {
      if (
        !mobile.matches ||
        event.target !== track ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey
      )
        return;
      const current = requested ?? nearest();
      let next: number;
      switch (event.key) {
        case "ArrowRight":
          next = Math.min(titles.length - 1, current + 1);
          break;
        case "ArrowLeft":
          next = Math.max(0, current - 1);
          break;
        case "Home":
          next = 0;
          break;
        case "End":
          next = titles.length - 1;
          break;
        default:
          return;
      }
      event.preventDefault();
      requested = next;
      track.scrollTo({
        left: offsets()[next],
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
      clearTimeout(settleTimer);
      settleTimer = setTimeout(settle, 180);
    };
    const interruptKeyboard = () => {
      requested = null;
    };
    const initialFrame = requestAnimationFrame(() => {
      if (mobile.matches) {
        track.setAttribute(
          "aria-keyshortcuts",
          "ArrowLeft ArrowRight Home End",
        );
        active = nearest();
        announced = active;
        setPosition((previous) => ({ ...previous, activeIndex: active }));
      }
    });
    const observer = new ResizeObserver(resize);
    observer.observe(track);
    mobile.addEventListener("change", resize);
    track.addEventListener("scroll", scroll, { passive: true });
    track.addEventListener("scrollend", settle);
    track.addEventListener("keydown", keydown);
    track.addEventListener("pointerdown", interruptKeyboard, { passive: true });
    track.addEventListener("wheel", interruptKeyboard, { passive: true });
    return () => {
      track.removeAttribute("aria-keyshortcuts");
      observer.disconnect();
      mobile.removeEventListener("change", resize);
      track.removeEventListener("scroll", scroll);
      track.removeEventListener("scrollend", settle);
      track.removeEventListener("keydown", keydown);
      track.removeEventListener("pointerdown", interruptKeyboard);
      track.removeEventListener("wheel", interruptKeyboard);
      clearTimeout(settleTimer);
      cancelAnimationFrame(initialFrame);
      cancelAnimationFrame(scrollFrame);
      cancelAnimationFrame(resizeFrame);
    };
  }, [titles]);

  useEffect(() => {
    const track = trackRef.current;
    const section = track?.closest<HTMLElement>(".digital-presence");
    if (!track || !section) return;
    const light = installPresenceLight(section, track);
    const stopEntrance = installPresenceMotion(section, track, light?.start);
    return () => {
      light?.cleanup();
      stopEntrance?.();
    };
  }, []);

  return (
    <>
      <ul
        aria-describedby="presence-carousel-help"
        aria-label="Argumentos sobre presença digital"
        className="digital-presence-arguments"
        ref={trackRef}
        role="list"
        tabIndex={0}
      >
        {children}
      </ul>
      <p className="sr-only" id="presence-carousel-help">
        Em telas pequenas, role horizontalmente ou use as setas do teclado para
        ler os quatro argumentos.
      </p>
      <div
        aria-hidden="true"
        className="digital-presence-position"
        data-navigation-direction={direction}
      >
        <div className="digital-presence-segments">
          {titles.map((title, index) => (
            <span
              className={index === activeIndex ? "bg-accent" : "bg-rule"}
              key={title}
            />
          ))}
        </div>
        <span className="shrink-0 font-mono text-label text-content-subtle">
          <span data-presence-counter-part>
            {String(activeIndex + 1).padStart(2, "0")}
          </span>{" "}
          <span data-presence-counter-part>/</span>{" "}
          <span data-presence-counter-part>
            {String(titles.length).padStart(2, "0")}
          </span>
        </span>
      </div>
      <p
        aria-atomic="true"
        aria-live="polite"
        className="sr-only md:hidden"
        role="status"
      >
        {announcement}
      </p>
    </>
  );
}
