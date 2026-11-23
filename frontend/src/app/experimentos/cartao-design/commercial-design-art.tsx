import { useId } from "react";

export const commercialDesignName =
  "Prévia de um site de padaria de bairro, com título, botão de encomenda e foto de um pão";

function Loaf({ id }: { id: string }) {
  const crust = `${id}-crust`;
  const flour = `${id}-flour`;

  return (
    <svg viewBox="0 0 200 130" focusable="false">
      <defs>
        <radialGradient id={crust} cx="0.4" cy="0.3" r="0.75">
          <stop offset="0" stopColor="#eab06c" />
          <stop offset="0.55" stopColor="#bf7136" />
          <stop offset="1" stopColor="#7b3f1a" />
        </radialGradient>
        <radialGradient id={flour} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff8ec" stopOpacity="0.55" />
          <stop offset="1" stopColor="#fff8ec" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="104" cy="118" rx="88" ry="9" fill="#7a3f12" opacity="0.35" />
      <path
        d="M14 98C10 50 58 16 100 16s90 34 86 82c-2 16-28 22-86 22S16 114 14 98z"
        fill={`url(#${crust})`}
      />
      <ellipse cx="88" cy="46" rx="56" ry="22" fill={`url(#${flour})`} />
      <path
        d="M46 66c30-26 82-30 114-8"
        fill="none"
        stroke="#f6d7a2"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M72 46l8 14m18-21 4 15m22-12-1 15m20-6-6 13"
        fill="none"
        stroke="#f3cf95"
        strokeWidth="4.5"
        strokeLinecap="round"
        opacity="0.85"
      />
    </svg>
  );
}

/**
 * Concept B — commercial. Static 2:1 body for the Hero "Design" card.
 * Every measurement is in container query units, so the composition scales
 * with the frame's interior width without layout changes.
 */
export function CommercialDesignArt() {
  const id = useId();
  const sticker = `${id}-sticker`;

  return (
    <div className="dc-art dc-commercial" aria-hidden="true">
      <span className="dc-co-sun" />

      <div className="dc-co-nav">
        <span className="dc-co-logo">
          <span className="dc-co-mark">
            <svg viewBox="0 0 24 24" focusable="false">
              <path
                d="M12 21V8m0 4c-3 0-5-2-5-5 3 0 5 2 5 5zm0 0c3 0 5-2 5-5-3 0-5 2-5 5zm0 4c-3 0-5-2-5-5 3 0 5 2 5 5zm0 0c3 0 5-2 5-5-3 0-5 2-5 5zM12 8c-1.6-1.2-1.6-3.6 0-5 1.6 1.4 1.6 3.8 0 5z"
                fill="#fff6ea"
                stroke="#fff6ea"
                strokeWidth="0.6"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          forno miúdo
        </span>
        <span className="dc-co-links">
          <span>Pães</span>
          <span>Doces</span>
          <span>Cafés</span>
          <span>Encomendas</span>
        </span>
        <span className="dc-co-nav-cta">Pedir agora</span>
      </div>

      <div className="dc-co-copy">
        <span className="dc-co-badge">
          <span className="dc-co-dot" />
          Fornada das 7h saindo agora
        </span>
        <span className="dc-co-title">
          O pão do
          <br />
          seu <span className="dc-co-mark-word">bairro.</span>
        </span>
        <span className="dc-co-sub">
          Fermentação natural, fornadas às 7h e às 16h e entrega a pé na
          vizinhança.
        </span>
        <span className="dc-co-actions">
          <span className="dc-co-primary">
            Encomendar <span aria-hidden="true">→</span>
          </span>
          <span className="dc-co-secondary">Ver cardápio</span>
        </span>
      </div>

      <span className="dc-co-panel" />
      <span className="dc-co-plate" />
      <span className="dc-co-loaf">
        <Loaf id={`${id}-hero`} />
      </span>

      <span className="dc-co-sticker">
        <svg viewBox="0 0 100 100" focusable="false">
          <defs>
            <path id={sticker} d="M50 15a35 35 0 1 1 0 70 35 35 0 1 1 0-70" />
          </defs>
          <circle cx="50" cy="50" r="48" fill="#fff6ea" />
          <text className="dc-co-sticker-ring">
            <textPath href={`#${sticker}`}>
              fermentação natural • 48 horas •
            </textPath>
          </text>
          <text
            x="50"
            y="58"
            textAnchor="middle"
            className="dc-co-sticker-core"
          >
            48h
          </text>
        </svg>
      </span>

      <span className="dc-co-product">
        <span className="dc-co-thumb">
          <Loaf id={`${id}-thumb`} />
        </span>
        <span className="dc-co-product-text">
          <span className="dc-co-product-tag">Mais pedido</span>
          <span className="dc-co-product-name">Campanha integral</span>
          <span className="dc-co-product-note">Encomende até 22h</span>
        </span>
        <span className="dc-co-add">+</span>
      </span>
    </div>
  );
}
