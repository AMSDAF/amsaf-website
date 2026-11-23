import type { Metadata } from "next";
import type { ComponentType, CSSProperties } from "react";
import {
  CommercialDesignArt,
  commercialDesignName,
} from "./commercial-design-art";
import {
  MobileScene,
  ProjectedCard,
  VisibilityOverlay,
  type Angles,
  type FrameMetrics,
} from "./design-card-lab";
import {
  EditorialDesignArt,
  editorialDesignName,
} from "./editorial-design-art";
import { leftCutPercent, visibilitySamples } from "./visibility-samples";
import "./design-card-art.css";
import "./design-card-lab.css";

export const metadata: Metadata = {
  title: "Cartão Design: conceitos | AMSAF",
  description:
    "Prévia isolada de dois conceitos para o cartão Design da abertura experimental.",
  robots: { index: false, follow: false },
};

type Concept = {
  key: string;
  letter: string;
  name: string;
  brand: string;
  summary: string;
  Art: ComponentType;
  label: string;
  focal: { x: number; y: number };
  focalName: string;
  type: string;
  cost: string;
  palette: { name: string; value: string }[];
};

const concepts: Concept[] = [
  {
    key: "editorial",
    letter: "A",
    name: "Editorial",
    brand: "Olaria Lume · ateliê de cerâmica (fictício)",
    summary:
      "Revista de ateliê: título serifado grande, muito respiro, fotografia em arco e legendas discretas. A sofisticação vem da tipografia e do ritmo.",
    Art: EditorialDesignArt,
    label: editorialDesignName,
    focal: { x: 71, y: 51 },
    focalName: "Foto do vaso em arco, ao lado do título “A forma do tempo.”",
    cost: "60 nós DOM, dos quais 38 em SVG (o corpo atual tem 8), cerca de 3,4 KB de marcação.",
    type: "Serifa do sistema (Palatino / Iowan Old Style) no título e na marca; Instrument Sans no texto; JetBrains Mono nas legendas.",
    palette: [
      { name: "Papel", value: "#f1ece4" },
      { name: "Tinta", value: "#1e1c19" },
      { name: "Argila", value: "#9a4628" },
      { name: "Areia", value: "#c9b497" },
    ],
  },
  {
    key: "commercial",
    letter: "B",
    name: "Comercial",
    brand: "Forno Miúdo · padaria de bairro (fictícia)",
    summary:
      "Site de pequeno negócio orientado à conversão: selo de urgência, título curto, dois botões claros, produto em destaque e cartão de “mais pedido”.",
    Art: CommercialDesignArt,
    label: commercialDesignName,
    focal: { x: 77.5, y: 42 },
    focalName:
      "Pão sobre o prato mostarda no painel tomate; botão “Encomendar”.",
    cost: "70 nós DOM, dos quais 37 em SVG (o corpo atual tem 8), cerca de 4 KB de marcação.",
    type: "Bricolage Grotesque 800 no título e na marca; Instrument Sans no texto e nos botões.",
    palette: [
      { name: "Creme", value: "#fff1df" },
      { name: "Café", value: "#2b170d" },
      { name: "Tomate", value: "#d9512f" },
      { name: "Mostarda", value: "#f3b83e" },
    ],
  },
];

const desktopAngles: Angles = [-6, 23, -36];
const tabletAngles: Angles = [-8, 21, -24];
const tabletMetrics: FrameMetrics = {
  bar: 24.6,
  radius: 9.02,
  dot: 5.33,
  pad: 8.2,
  gap: 3.28,
};

const cardSizes: {
  viewport: string;
  note: string;
  width: number;
  angles: Angles;
  metrics: FrameMetrics;
}[] = [
  {
    viewport: "1440 × 900",
    note: "Desktop amplo",
    width: 518.4,
    angles: desktopAngles,
    metrics: { bar: 34.4, radius: 15.2, dot: 9.12, pad: 13.6, gap: 5.76 },
  },
  {
    viewport: "1280 × 800",
    note: "Desktop",
    width: 460.8,
    angles: desktopAngles,
    metrics: { bar: 34.4, radius: 14.08, dot: 8.32, pad: 12.8, gap: 5.12 },
  },
  {
    viewport: "820 × 1180",
    note: "Tablet retrato",
    width: 319.8,
    angles: tabletAngles,
    metrics: tabletMetrics,
  },
  {
    viewport: "1024 × 768",
    note: "Tablet paisagem",
    width: 245.76,
    angles: tabletAngles,
    metrics: { bar: 30.72, radius: 11.26, dot: 6.66, pad: 10.24, gap: 4.1 },
  },
  {
    viewport: "820 × 600",
    note: "Paisagem baixa (menor versão)",
    width: 192,
    angles: tabletAngles,
    metrics: tabletMetrics,
  },
];

function ConceptLabel({ concept }: { concept: Concept }) {
  return (
    <div className="dc-panel-label">
      <p className="font-display text-[1.125rem] font-bold">
        <span className="text-accent-text">{concept.letter}</span> ·{" "}
        {concept.name}
      </p>
      <p className="font-mono text-[0.75rem] text-content-subtle">
        {concept.brand}
      </p>
    </div>
  );
}

export default function DesignCardConcepts() {
  return (
    <main className="dc-lab" id="main-content">
      <div className="dc-lab-inner">
        <header className="grid max-w-[68ch] gap-3">
          <p className="font-mono text-label text-accent-text">
            AMSAF / Experimentos / Abertura
          </p>
          <h1 className="font-display text-heading">
            Cartão Design: dois conceitos
          </h1>
          <p className="text-content-muted">
            Prévia isolada do corpo do cartão <strong>upper-left</strong> da
            abertura experimental. Nada aqui altera{" "}
            <code className="font-mono text-[0.875em]">/experimentos/hero</code>
            . As molduras, ângulos e recortes reproduzem as medidas do handoff;
            todas as vistas estão em repouso, equivalentes ao modo de movimento
            reduzido.
          </p>
        </header>

        <div className="dc-pair mt-8">
          {concepts.map((concept) => (
            <article className="dc-panel" key={concept.key}>
              <ConceptLabel concept={concept} />
              <p className="text-[0.9375rem] text-content-muted">
                {concept.summary}
              </p>
              <div className="dc-swatches">
                {concept.palette.map((swatch) => (
                  <span
                    className="dc-swatch"
                    key={swatch.value}
                    style={{ "--swatch": swatch.value } as CSSProperties}
                  >
                    {swatch.name} {swatch.value}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <section className="dc-section" aria-labelledby="dc-full">
          <div className="dc-section-head">
            <h2 className="font-display text-title" id="dc-full">
              1. Arte completa · 2:1
            </h2>
            <p className="text-content-muted">
              Corpo plano em 640 × 320 px (2× o viewBox atual de 320 × 160). A
              composição é feita em unidades de contêiner e escala sem mudar o
              layout.
            </p>
          </div>
          <div className="dc-pair">
            {concepts.map((concept) => (
              <figure className="dc-panel" key={concept.key}>
                <ConceptLabel concept={concept} />
                <div className="dc-flat" role="img" aria-label={concept.label}>
                  <concept.Art />
                </div>
              </figure>
            ))}
          </div>
        </section>

        <section className="dc-section" aria-labelledby="dc-card">
          <div className="dc-section-head">
            <h2 className="font-display text-title" id="dc-card">
              2. Tamanho real no cartão
            </h2>
            <p className="text-content-muted">
              Moldura principal com a largura CSS calculada e a projeção do slot{" "}
              <code className="font-mono text-[0.875em]">upper-left</code>{" "}
              (rotação, guinada e inclinação) em cada amostra. Veja em zoom
              100%.
            </p>
          </div>
          {cardSizes.map((size) => (
            <div className="dc-viewport-row" key={size.viewport}>
              <div>
                <p className="font-mono text-[0.875rem]">{size.viewport}</p>
                <p className="text-[0.8125rem] text-content-muted">
                  {size.note} · {Math.round(size.width)} px ·{" "}
                  {size.angles.join("°, ")}°
                </p>
              </div>
              <div className="dc-scroll-x">
                <div className="dc-viewport-cards">
                  {concepts.map((concept) => (
                    <div className="dc-viewport-card" key={concept.key}>
                      <ProjectedCard
                        angles={size.angles}
                        label={concept.label}
                        metrics={size.metrics}
                        width={size.width}
                      >
                        <concept.Art />
                      </ProjectedCard>
                      <p className="font-mono text-[0.75rem] text-content-subtle">
                        {concept.letter} · {concept.name}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </section>

        <section className="dc-section" aria-labelledby="dc-mobile">
          <div className="dc-section-head">
            <h2 className="font-display text-title" id="dc-mobile">
              3. Escala mobile
            </h2>
            <p className="text-content-muted">
              Simulação aproximada da abertura abaixo de 768 px, sem o cabeçalho
              fixo. O conceito ocupa{" "}
              <code className="font-mono text-[0.875em]">upper-left</code>; o
              cartão{" "}
              <code className="font-mono text-[0.875em]">lower-right</code> e os
              cartões de fundo mantêm a arte atual. A cena corta nas bordas
              laterais como a seção real.
            </p>
          </div>
          {([375, 320] as const).map((viewport) => (
            <div className="mb-8" key={viewport}>
              <p className="mb-3 font-mono text-[0.875rem]">
                {viewport === 375 ? "375 × 812" : "320 × 568"}
              </p>
              <div className="dc-scroll-x">
                <div className="dc-scenes">
                  {concepts.map((concept) => (
                    <div className="grid gap-2" key={concept.key}>
                      <MobileScene
                        label={`Simulação mobile com ${viewport} px de largura: conceito ${concept.letter}, ${concept.name}`}
                        viewport={viewport}
                      >
                        <concept.Art />
                      </MobileScene>
                      <p className="font-mono text-[0.75rem] text-content-subtle">
                        {concept.letter} · {concept.name}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </section>

        <section className="dc-section" aria-labelledby="dc-crop">
          <div className="dc-section-head">
            <h2 className="font-display text-title" id="dc-crop">
              4. Área visível recortada
            </h2>
            <p className="text-content-muted">
              Medido na abertura real em repouso, numa grade de 40 × 20 pontos
              por amostra. À esquerda, só o que aparece em todas as amostras; à
              direita, as causas do corte e a área essencial proposta.
            </p>
          </div>
          <div className="dc-legend mb-4">
            <span className="dc-key">
              <span
                className="dc-key-swatch"
                style={{ background: "#ff5a4f" }}
              />
              Corte da borda da seção (até 20% à esquerda)
            </span>
            <span className="dc-key">
              <span
                className="dc-key-swatch"
                style={{ background: "#f5b942" }}
              />
              Sobreposição do cartão Resultado (abaixo de 768 px)
            </span>
            <span className="dc-key">
              <span
                className="dc-key-swatch"
                style={{ border: "1.5px dashed #fff" }}
              />
              Área essencial: x ≥ 22%, sem o canto x &gt; 72% · y &gt; 57%
            </span>
          </div>
          <div className="grid gap-5">
            {concepts.map((concept) => (
              <figure className="dc-panel" key={concept.key}>
                <ConceptLabel concept={concept} />
                <div className="dc-crop-pair">
                  <div
                    className="dc-flat"
                    role="img"
                    aria-label={`${concept.label}, recortada à área visível`}
                  >
                    <concept.Art />
                    <VisibilityOverlay mode="crop" />
                  </div>
                  <div
                    className="dc-flat"
                    role="img"
                    aria-label={`${concept.label}, com zonas de corte anotadas`}
                  >
                    <concept.Art />
                    <VisibilityOverlay
                      focal={{ ...concept.focal, label: "Foco" }}
                      mode="annotate"
                    />
                  </div>
                </div>
              </figure>
            ))}
          </div>
          <ul
            className="dc-samples mt-5"
            aria-label="Corte à esquerda por amostra"
          >
            {visibilitySamples.map((sample) => (
              <li key={sample.viewport}>
                {sample.viewport} · moldura {sample.frame} · corte{" "}
                {leftCutPercent(sample)}%
                {sample.covered.some(Boolean) ? " · sobreposição" : ""}
              </li>
            ))}
          </ul>
        </section>

        <section className="dc-section" aria-labelledby="dc-notes">
          <div className="dc-section-head">
            <h2 className="font-display text-title" id="dc-notes">
              Notas para aprovação
            </h2>
          </div>
          <div className="dc-pair">
            {concepts.map((concept) => (
              <article className="dc-panel" key={concept.key}>
                <ConceptLabel concept={concept} />
                <dl className="dc-notes">
                  <div>
                    <dt>Elemento focal</dt>
                    <dd>{concept.focalName}</dd>
                  </div>
                  <div>
                    <dt>Tipografia</dt>
                    <dd>{concept.type}</dd>
                  </div>
                  <div>
                    <dt>Nome acessível proposto (pt-BR)</dt>
                    <dd>“{concept.label}”</dd>
                  </div>
                  <div>
                    <dt>Ativos e custo</dt>
                    <dd>
                      HTML e CSS estáticos com SVG embutido. Nenhuma imagem,
                      requisição, fonte nova, timer ou animação. {concept.cost}
                    </dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
