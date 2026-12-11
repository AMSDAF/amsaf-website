"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { installProjectsMotion } from "./projects-motion";

const arrowPaths = {
  previous: "M20 12H4m6-6-6 6 6 6",
  next: "M4 12h16m-6-6 6 6-6 6",
};

export function ProjectsCarousel({ children }: { children: ReactNode }) {
  const carouselRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  // Destination of a scroll in progress, so quick clicks accumulate.
  const targetRef = useRef<number | null>(null);
  const [{ overflows, atStart, atEnd }, setPosition] = useState({
    overflows: false,
    atStart: true,
    atEnd: true,
  });

  useEffect(() => {
    const carousel = carouselRef.current;
    const track = trackRef.current;
    if (!carousel || !track) return;
    let settleTimer: ReturnType<typeof setTimeout> | undefined;

    const update = () => {
      const maximum = track.scrollWidth - track.clientWidth;
      const next = {
        overflows: maximum > 1,
        atStart: track.scrollLeft <= 1,
        atEnd: track.scrollLeft >= maximum - 1,
      };
      carousel.style.setProperty(
        "--projects-visible",
        String(track.clientWidth / track.scrollWidth),
      );
      carousel.style.setProperty(
        "--projects-progress",
        String(
          next.overflows
            ? Math.min(1, Math.max(0, track.scrollLeft / maximum))
            : 0,
        ),
      );
      setPosition((previous) =>
        previous.overflows === next.overflows &&
        previous.atStart === next.atStart &&
        previous.atEnd === next.atEnd
          ? previous
          : next,
      );
    };
    const scroll = () => {
      update();
      clearTimeout(settleTimer);
      settleTimer = setTimeout(() => {
        targetRef.current = null;
      }, 150);
    };
    const observer = new ResizeObserver(update);
    observer.observe(track);
    track.addEventListener("scroll", scroll, { passive: true });
    return () => {
      observer.disconnect();
      track.removeEventListener("scroll", scroll);
      clearTimeout(settleTimer);
    };
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    const section = track?.closest<HTMLElement>("section");
    if (track && section) return installProjectsMotion(section, track);
  }, []);

  // Advances by as many cards as fit entirely in view.
  const move = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const [first, second] = Array.from(track.children) as HTMLElement[];
    if (!second) return;
    const stride = second.offsetLeft - first.offsetLeft;
    const gap = stride - first.offsetWidth;
    const styles = getComputedStyle(track);
    const available =
      track.clientWidth -
      parseFloat(styles.paddingInlineStart) -
      parseFloat(styles.paddingInlineEnd);
    const visible = Math.max(1, Math.floor((available + gap) / stride));
    const current = Math.round(
      (targetRef.current ?? track.scrollLeft) / stride,
    );
    const left = Math.min(
      track.scrollWidth - track.clientWidth,
      Math.max(0, (current + direction * visible) * stride),
    );
    targetRef.current = left;
    track.scrollTo({
      left,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  };

  const control = (
    label: string,
    path: string,
    direction: 1 | -1,
    inactive: boolean,
  ) => (
    <button
      aria-controls="trabalhos-lista"
      aria-disabled={inactive}
      aria-label={label}
      className="completed-projects-control"
      onClick={() => {
        if (!inactive) move(direction);
      }}
      type="button"
    >
      <svg
        aria-hidden="true"
        className="size-5"
        fill="none"
        focusable="false"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        viewBox="0 0 24 24"
      >
        <path d={path} />
      </svg>
    </button>
  );

  return (
    <div
      className="completed-projects-carousel"
      data-more-after={overflows && !atEnd ? "" : undefined}
      data-more-before={overflows && !atStart ? "" : undefined}
      data-overflows={overflows ? "" : undefined}
      ref={carouselRef}
    >
      <ul
        className="completed-projects-track"
        id="trabalhos-lista"
        ref={trackRef}
        role="list"
      >
        {children}
      </ul>
      <div className="completed-projects-navigation" hidden={!overflows}>
        {control("Projetos anteriores", arrowPaths.previous, -1, atStart)}
        <span aria-hidden="true" className="completed-projects-progress">
          <span />
        </span>
        {control("Próximos projetos", arrowPaths.next, 1, atEnd)}
      </div>
    </div>
  );
}
