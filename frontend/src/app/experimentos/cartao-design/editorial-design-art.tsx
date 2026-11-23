import { useId } from "react";

export const editorialDesignName =
  "Prévia de um site editorial de cerâmica artesanal, com título em serifa e foto de um vaso";

/**
 * Concept A — editorial. Static 2:1 body for the Hero "Design" card.
 * Every measurement is in container query units, so the composition scales
 * with the frame's interior width without layout changes.
 */
export function EditorialDesignArt() {
  const id = useId();
  const wall = `${id}-wall`;
  const table = `${id}-table`;
  const glaze = `${id}-glaze`;
  const bowl = `${id}-bowl`;
  const shadow = `${id}-shadow`;
  const light = `${id}-light`;

  return (
    <div className="dc-art dc-editorial" aria-hidden="true">
      <span className="dc-ed-numeral">07</span>
      <span className="dc-ed-rule" />

      <div className="dc-ed-nav">
        <span className="dc-ed-logo">
          Olaria <em>Lume</em>
        </span>
        <span className="dc-ed-links">
          <span>Coleção</span>
          <span>Ateliê</span>
          <span>Diário</span>
          <span className="dc-ed-bag">Sacola (0)</span>
        </span>
      </div>

      <div className="dc-ed-copy">
        <span className="dc-ed-kicker">Coleção Nº 07 — Outono</span>
        <span className="dc-ed-title">
          A forma
          <br />
          do <em>tempo.</em>
        </span>
        <span className="dc-ed-deck">
          Peças de grés moldadas à mão, em fornadas pequenas no interior de
          Minas.
        </span>
        <span className="dc-ed-link">
          Ver a coleção <span className="dc-ed-arrow">→</span>
        </span>
      </div>

      <div className="dc-ed-photo">
        <svg
          viewBox="0 0 280 310"
          preserveAspectRatio="xMidYMid slice"
          focusable="false"
        >
          <defs>
            <linearGradient id={wall} x1="0" y1="0" x2="0.35" y2="1">
              <stop offset="0" stopColor="#e2d3bd" />
              <stop offset="1" stopColor="#bfa88b" />
            </linearGradient>
            <radialGradient id={light} cx="0.22" cy="0.18" r="0.75">
              <stop offset="0" stopColor="#f6ecdc" stopOpacity="0.85" />
              <stop offset="1" stopColor="#f6ecdc" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={table} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#9f8063" />
              <stop offset="1" stopColor="#6f553f" />
            </linearGradient>
            <linearGradient id={glaze} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#f5efe4" />
              <stop offset="0.45" stopColor="#e6dccb" />
              <stop offset="1" stopColor="#a8977f" />
            </linearGradient>
            <linearGradient id={bowl} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#b2714b" />
              <stop offset="1" stopColor="#6e3d25" />
            </linearGradient>
            <radialGradient id={shadow} cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor="#3b2a1c" stopOpacity="0.55" />
              <stop offset="1" stopColor="#3b2a1c" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect width="280" height="310" fill={`url(#${wall})`} />
          <rect width="280" height="310" fill={`url(#${light})`} />
          <path d="M0 40 150 0h70L0 150z" fill="#fbf4e8" opacity="0.18" />

          <rect y="228" width="280" height="82" fill={`url(#${table})`} />
          <rect y="226" width="280" height="4" fill="#c2a383" />

          <ellipse cx="168" cy="233" rx="86" ry="11" fill={`url(#${shadow})`} />

          <path
            d="M137 88c-6-24-22-44-41-58m41 58c4-26 18-46 38-60"
            fill="none"
            stroke="#6b5640"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <g fill="#8a7657">
            <ellipse
              cx="104"
              cy="38"
              rx="11"
              ry="4.5"
              transform="rotate(38 104 38)"
            />
            <ellipse
              cx="117"
              cy="56"
              rx="10"
              ry="4"
              transform="rotate(-24 117 56)"
            />
            <ellipse
              cx="166"
              cy="34"
              rx="11"
              ry="4.5"
              transform="rotate(-40 166 34)"
            />
            <ellipse
              cx="155"
              cy="54"
              rx="10"
              ry="4"
              transform="rotate(22 155 54)"
            />
          </g>

          <path
            d="M120 232c-27-2-38-30-36-56 2-31 28-48 42-63 4-6 2-14-2-20v-7h32v7c-4 6-6 14-2 20 14 15 40 32 42 63 2 26-9 54-36 56z"
            fill={`url(#${glaze})`}
          />
          <path
            d="M103 168c2-15 12-27 22-35"
            fill="none"
            stroke="#fffaf2"
            strokeWidth="5"
            strokeLinecap="round"
            opacity="0.7"
          />
          <ellipse cx="140" cy="86" rx="16" ry="3" fill="#8f806b" />

          <path
            d="M196 212h64c-2 13-13 21-32 21s-30-8-32-21z"
            fill={`url(#${bowl})`}
          />
          <ellipse cx="228" cy="212" rx="32" ry="4" fill="#4e2c1b" />
        </svg>
      </div>

      <span className="dc-ed-caption">Fig. 01 — Vaso Duna, grés</span>
      <span className="dc-ed-pager">01 / 06</span>
    </div>
  );
}
