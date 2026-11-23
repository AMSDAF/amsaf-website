import { useId, type CSSProperties, type ReactNode } from "react";
import {
  currentArchesArt,
  currentCirclesArt,
  currentPeaksArt,
} from "./current-hero-art";
import { gridColumns, gridRows, hiddenRuns } from "./visibility-samples";

/** Browser-bar and frame values, resolved for one sampled viewport. */
export type FrameMetrics = {
  bar: number;
  radius: number;
  dot: number;
  pad: number;
  gap: number;
};

/** Roll, yaw, pitch in degrees (Hero order). */
export type Angles = [roll: number, yaw: number, pitch: number];

type Tier = "primary" | "depth";

function px(value: number) {
  return `${value}px`;
}

function SvgArt({ children }: { children: ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      className="dc-svg-art"
      focusable="false"
      viewBox="0 0 320 160"
    >
      {children}
    </svg>
  );
}

export function WindowFrame({
  children,
  depth,
  grayDots = false,
  label,
  metrics,
  tier = "primary",
}: {
  children: ReactNode;
  depth?: { blur: number; opacity: number };
  grayDots?: boolean;
  label?: string;
  metrics: FrameMetrics;
  tier?: Tier;
}) {
  const style = {
    "--bar-h": px(metrics.bar),
    "--frame-radius": px(metrics.radius),
    "--dot": px(metrics.dot),
    "--bar-pad": px(metrics.pad),
    "--bar-gap": px(metrics.gap),
    "--depth-blur": depth ? px(depth.blur) : undefined,
    "--depth-opacity": depth?.opacity,
  } as CSSProperties;

  return (
    <div
      aria-hidden={label ? undefined : true}
      aria-label={label}
      className="dc-frame"
      data-gray-dots={grayDots || undefined}
      data-tier={tier}
      role={label ? "img" : undefined}
      style={style}
    >
      <div className="dc-frame-bar">
        <span />
        <span />
        <span />
      </div>
      {children}
    </div>
  );
}

function foregroundTransform([roll, yaw, pitch]: Angles) {
  return `perspective(950px) translateZ(0px) rotateZ(${roll}deg) rotateY(${yaw}deg) rotateX(${pitch}deg)`;
}

export function ProjectedCard({
  angles,
  children,
  label,
  metrics,
  width,
}: {
  angles: Angles;
  children: ReactNode;
  label: string;
  metrics: FrameMetrics;
  width: number;
}) {
  return (
    <div
      className="dc-projected"
      style={{ inlineSize: px(width), transform: foregroundTransform(angles) }}
    >
      <WindowFrame label={label} metrics={metrics}>
        {children}
      </WindowFrame>
    </div>
  );
}

const mobileMetrics: FrameMetrics = {
  bar: 19.2,
  radius: 8.8,
  dot: 4.8,
  pad: 7.2,
  gap: 3.2,
};

const depthMetrics: FrameMetrics = {
  bar: 15.2,
  radius: 8.8,
  dot: 4.8,
  pad: 6.4,
  gap: 3.2,
};

type DepthCard = {
  key: string;
  inset: CSSProperties;
  width: number;
  roll: number;
  yaw: number;
  blur: number;
  opacity: number;
  art: ReactNode;
};

function mobileDepthCards(viewport: number): DepthCard[] {
  const clamp = (min: number, preferred: number, max: number) =>
    Math.min(Math.max(min, preferred), max);
  const vw = viewport / 100;

  return [
    {
      key: "high-left",
      inset: { insetBlockStart: "1rem", insetInlineStart: "-7%" },
      width: clamp(104, 32 * vw, 136),
      roll: 12,
      yaw: 24,
      blur: 3,
      opacity: 0.43,
      art: currentPeaksArt,
    },
    {
      key: "high-right",
      inset: { insetBlockStart: "1.55rem", insetInlineEnd: "-5%" },
      width: clamp(92, 28 * vw, 120),
      roll: -15,
      yaw: -25,
      blur: 4,
      opacity: 0.36,
      art: currentCirclesArt,
    },
    {
      key: "low-center",
      inset: { insetBlockEnd: "2.5rem", insetInlineStart: "7%" },
      width: clamp(108, 37 * vw, 160),
      roll: -7,
      yaw: 18,
      blur: 5,
      opacity: 0.38,
      art: currentCirclesArt,
    },
  ];
}

/**
 * Approximate mobile Hero (below 768 px) without the sticky header: the
 * headline block, the relative card stage, and the three visible depth cards.
 * The concept occupies `upper-left`; `lower-right` keeps today's placeholder.
 */
export function MobileScene({
  children,
  label,
  viewport,
}: {
  children: ReactNode;
  label: string;
  viewport: 320 | 375;
}) {
  const stageHeight = Math.min(Math.max(216, viewport * 0.62), 320);

  return (
    <div
      aria-label={label}
      className="dc-scene"
      role="img"
      style={{ inlineSize: px(viewport) }}
    >
      <div className="dc-scene-depth">
        {mobileDepthCards(viewport).map((card) => (
          <div
            className="dc-scene-depth-card"
            key={card.key}
            style={{
              ...card.inset,
              inlineSize: px(card.width),
              transform: `perspective(680px) rotateZ(${card.roll}deg) rotateY(${card.yaw}deg)`,
            }}
          >
            <WindowFrame
              depth={{ blur: card.blur, opacity: card.opacity }}
              metrics={depthMetrics}
              tier="depth"
            >
              <SvgArt>{card.art}</SvgArt>
            </WindowFrame>
          </div>
        ))}
      </div>

      <div className="dc-scene-content">
        <p className="dc-scene-headline">
          Seu negócio é <span className="dc-scene-accent">único.</span>{" "}
          <span className="dc-scene-headline-secondary">
            Seu site também deve ser.
          </span>
        </p>
        <p className="dc-scene-lede">
          Crio sites que valorizam a identidade do seu negócio e fazem sua marca
          se destacar.
        </p>
        <div className="dc-scene-actions">
          <span className="dc-scene-button" data-variant="accent">
            Ver serviços e preços
          </span>
          <span className="dc-scene-button">Ver trabalhos</span>
        </div>
      </div>

      <div className="dc-scene-stage" style={{ blockSize: px(stageHeight) }}>
        <div
          className="dc-scene-card"
          style={{
            insetBlockStart: 0,
            insetInlineStart: "-2%",
            inlineSize: "63%",
            transform: foregroundTransform([-10, 12, 5]),
          }}
        >
          <WindowFrame grayDots metrics={mobileMetrics}>
            {children}
          </WindowFrame>
        </div>
        <div
          className="dc-scene-card"
          style={{
            insetBlockEnd: "0.5rem",
            insetInlineEnd: "-4%",
            inlineSize: "61%",
            transform: foregroundTransform([9, -13, -7]),
          }}
        >
          <WindowFrame grayDots metrics={mobileMetrics}>
            <SvgArt>{currentArchesArt}</SvgArt>
          </WindowFrame>
        </div>
      </div>
    </div>
  );
}

/** Essential area, in grid cells: x >= 22%, minus x > 72% with y > 57%. */
const essentialArea = "8.8,0.6 39.4,0.6 39.4,11.4 28.8,11.4 28.8,19.4 8.8,19.4";

export function VisibilityOverlay({
  focal,
  mode,
}: {
  focal?: { x: number; y: number; label: string };
  mode: "crop" | "annotate";
}) {
  const id = useId();
  const edgeHatch = `${id}-edge`;
  const coverHatch = `${id}-cover`;
  const runs = hiddenRuns();
  // One path per cause, so adjacent rows rasterize without seams.
  const edgePath = runs
    .filter(({ edge }) => edge > 0)
    .map(({ row, edge }) => `M0 ${row}h${edge}v1H0z`)
    .join("");
  const coveredPath = runs
    .flatMap(({ row, covered }) =>
      covered
        ? [`M${covered[0]} ${row}H${covered[1] + 1}v1H${covered[0]}z`]
        : [],
    )
    .join("");

  return (
    <div aria-hidden="true" className="dc-overlay" data-mode={mode}>
      <svg
        focusable="false"
        preserveAspectRatio="none"
        viewBox={`0 0 ${gridColumns} ${gridRows}`}
      >
        <defs>
          <pattern
            height="0.8"
            id={edgeHatch}
            patternTransform="rotate(45)"
            patternUnits="userSpaceOnUse"
            width="0.8"
          >
            <rect fill="#ff5a4f55" height="0.8" width="0.8" />
            <rect fill="#ff5a4f" height="0.8" width="0.22" />
          </pattern>
          <pattern
            height="0.8"
            id={coverHatch}
            patternTransform="rotate(-45)"
            patternUnits="userSpaceOnUse"
            width="0.8"
          >
            <rect fill="#f5b94255" height="0.8" width="0.8" />
            <rect fill="#f5b942" height="0.8" width="0.22" />
          </pattern>
        </defs>
        <path
          d={edgePath}
          fill={mode === "crop" ? "#060606" : `url(#${edgeHatch})`}
        />
        <path
          d={coveredPath}
          fill={mode === "crop" ? "#060606" : `url(#${coverHatch})`}
        />
        {mode === "annotate" && (
          <polygon
            className="dc-overlay-safe"
            fill="none"
            points={essentialArea}
            vectorEffect="non-scaling-stroke"
          />
        )}
      </svg>
      {mode === "annotate" && focal && (
        <span
          className="dc-overlay-focal"
          style={{ left: `${focal.x}%`, top: `${focal.y}%` }}
        >
          {focal.label}
        </span>
      )}
    </div>
  );
}
