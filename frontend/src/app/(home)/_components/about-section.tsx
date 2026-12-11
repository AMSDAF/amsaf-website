import Image from "next/image";
import type { ReactNode } from "react";
import { ActionLink } from "@/components/action-link";
import { professionalProfile } from "@/config/professional-profile";
import { AboutMotion } from "./about-motion";
import "./about-section.css";

// Outline icons adapted from Lucide (ISC), drawn in the site's 1.5 stroke.
const principles: { label: string; icon: ReactNode }[] = [
  {
    label: "Identidade acima de padrões.",
    icon: (
      <>
        <path pathLength={1} d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4" />
        <path pathLength={1} d="M14 13.12c0 2.38 0 6.38-1 8.88" />
        <path pathLength={1} d="M17.29 21.02c.12-.6.43-2.3.5-3.02" />
        <path pathLength={1} d="M2 12a10 10 0 0 1 18-6" />
        <path pathLength={1} d="M2 16h.01" />
        <path pathLength={1} d="M21.8 16c.2-2 .131-5.354 0-6" />
        <path pathLength={1} d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2" />
        <path pathLength={1} d="M8.65 22c.21-.66.45-1.32.57-2" />
        <path pathLength={1} d="M9 6.8a6 6 0 0 1 9 5.2v2" />
      </>
    ),
  },
  {
    label: "Qualidade em cada detalhe.",
    icon: (
      <>
        <path
          pathLength={1}
          d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"
        />
        <path pathLength={1} d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
        <path pathLength={1} d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
      </>
    ),
  },
  {
    label: "Proximidade e transparência.",
    icon: (
      <>
        <path pathLength={1} d="m11 17 2 2a1 1 0 1 0 3-3" />
        <path
          pathLength={1}
          d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"
        />
        <path pathLength={1} d="m21 3 1 11h-2" />
        <path pathLength={1} d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
        <path pathLength={1} d="M3 4h8" />
      </>
    ),
  },
];

/* The brand leads with its centered statement and principles; the founder
   follows as the person behind the work. */
export function AboutSection() {
  return (
    <section
      aria-labelledby="sobre-title"
      className="overflow-x-clip border-b border-border bg-canvas py-section"
      id="sobre"
    >
      <div className="site-container">
        <div className="text-center">
          <h2
            className="about-heading mx-auto font-display text-heading"
            id="sobre-title"
          >
            Tecnologia com propósito.{" "}
            <span className="text-accent">Design com identidade.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-[52ch] text-lede text-content-muted">
            A AMSAF nasceu com o propósito de desenvolver soluções digitais que
            respeitem a identidade e os objetivos de cada negócio.
          </p>
        </div>

        <ul
          aria-label="Princípios da AMSAF"
          className="about-principles"
          role="list"
        >
          {principles.map(({ label, icon }) => (
            <li className="about-principle" key={label}>
              <svg
                aria-hidden="true"
                className="about-icon"
                fill="none"
                focusable="false"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                viewBox="0 0 24 24"
              >
                {icon}
              </svg>
              <span className="about-principle-label font-display">
                {label}
              </span>
            </li>
          ))}
        </ul>

        <div className="about-founder-frame">
          <div className="about-founder">
            <Image
              alt={`Retrato de ${professionalProfile.name}, fundador e desenvolvedor da AMSAF.`}
              className="about-portrait"
              height={1254}
              quality={90}
              // The portrait covers the container's height beside the text, so
              // its rendered side exceeds its column from 40rem.
              sizes="(min-width: 64rem) 27rem, (min-width: 40rem) 24rem, calc(100vw - 2rem)"
              src="/gallery/about/antonio-marcos.webp"
              width={1254}
            />
            <div className="about-founder-body">
              <h3 className="text-body-sm text-content-muted">
                Quem está por trás da AMSAF
              </h3>
              <p className="about-name font-display">
                {professionalProfile.name}
              </p>
              <p className="mt-2 font-mono text-label text-accent-text">
                Fundador e desenvolvedor
              </p>
              <p className="about-bio text-content-muted">
                Responsável pela criação e pelo desenvolvimento dos projetos da
                AMSAF, unindo tecnologia, design e estratégia para construir
                soluções personalizadas.
              </p>
              <div className="mt-8">
                <ActionLink
                  href="/portfolio"
                  label="Conheça meu portfólio profissional"
                  variant="secondary"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <AboutMotion />
    </section>
  );
}
