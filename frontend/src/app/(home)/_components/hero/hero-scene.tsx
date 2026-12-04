import Image from "next/image";
import type { ReactNode } from "react";
import { randomFromSeed } from "@/app/experimentos/galaxy-renderer";

const random = randomFromSeed("AMSAF-hero-entrance");
const stars = Array.from({ length: 120 }, (_, index) => ({
  index,
  x: Math.round(random() * 1000),
  y: Math.round(random() * 1000),
  opacity: 0.2 + random() * 0.6,
}));

const assets = {
  architecture: "/gallery/hero/architecture.webp",
  cycling: "/gallery/hero/cycling.webp",
  dashboard: "/gallery/hero/dashboard.webp",
  restaurant: "/gallery/hero/restaurant.webp",
  furniture: "/gallery/hero/furniture.webp",
  photography: "/gallery/hero/photography.webp",
};

const previews = [
  {
    position: "upper-left",
    prominence: "primary",
    src: assets.architecture,
    sizes:
      "(min-width: 80rem) min(36vw, 57.6svh, 33.2rem), (min-width: 72rem) min(31.2vw, 28.8rem), (min-width: 48rem) min(39vw, 32svh, 25rem), min(63vw, 22.05rem)",
  },
  {
    position: "upper-right",
    prominence: "secondary",
    src: assets.cycling,
    sizes:
      "(min-width: 80rem) min(25.3vw, 40.5svh, 24rem), (min-width: 72rem) min(21.85vw, 20.7rem), min(26vw, 24svh, 17.5rem)",
  },
  {
    position: "lower-left",
    prominence: "secondary",
    src: assets.dashboard,
    sizes:
      "(min-width: 80rem) min(24.2vw, 39svh, 22.8rem), (min-width: 72rem) min(20.7vw, 19.55rem), min(25vw, 26svh, 17rem)",
  },
  {
    position: "lower-right",
    prominence: "primary",
    src: assets.restaurant,
    sizes:
      "(min-width: 80rem) min(40vw, 64svh, 36rem), (min-width: 72rem) min(34.8vw, 31.2rem), (min-width: 48rem) min(42vw, 36svh, 27rem), min(61vw, 21.35rem)",
  },
];

const distantWindows = [
  { position: "high-left", src: assets.furniture },
  { position: "high-right", src: assets.photography },
  { position: "mid-left", src: assets.photography },
  { position: "mid-right", src: assets.furniture },
  { position: "low-center", src: assets.furniture },
];

export function HeroScene({ children }: { children: ReactNode }) {
  return (
    <section aria-labelledby="hero-title" className="hero-experiment">
      <svg
        aria-hidden="true"
        className="entrance-starfield"
        focusable="false"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="xMidYMid slice"
      >
        {stars.map(({ index, x, y, opacity }) => (
          <circle
            key={index}
            cx={x}
            cy={y}
            r={index % 11 === 0 ? 1.25 : 0.65}
            opacity={opacity}
          />
        ))}
      </svg>
      {children}
      <div className="distant-windows" aria-hidden="true">
        {distantWindows.map(({ position, src }) => (
          <div className={`distant-window ${position}`} key={position}>
            <div className="window-entrance">
              <div className="window-frame">
                <div className="window-bar">
                  <span />
                  <span />
                  <span />
                </div>
                <Image
                  alt=""
                  className="window-art object-cover"
                  src={src}
                  width={1774}
                  height={887}
                  sizes="(min-width: 80rem) 12rem, (min-width: 48rem) 9.5rem, 10rem"
                  loading="eager"
                  fetchPriority="low"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="project-windows" aria-hidden="true">
        {previews.map(({ position, prominence, src, sizes }) => (
          <div
            className={`project-window ${position} window-${prominence}`}
            key={position}
          >
            <div className="window-entrance">
              <div className="window-frame">
                <div className="window-bar">
                  <span />
                  <span />
                  <span />
                </div>
                <Image
                  alt=""
                  className="window-art object-cover"
                  src={src}
                  width={1774}
                  height={887}
                  sizes={sizes}
                  loading="eager"
                  fetchPriority="low"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
