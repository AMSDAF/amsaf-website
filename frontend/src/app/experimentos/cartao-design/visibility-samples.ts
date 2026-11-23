/**
 * Resting visibility of the `upper-left` artwork in `/experimentos/hero`.
 *
 * Measured in the in-app Chromium browser with animations disabled (resting
 * transform, no hover or focus). The artwork was sampled on a 40 × 20 grid:
 * each sample point was projected with getBoundingClientRect() and tested
 * against the Hero bounds and with elementFromPoint() for occlusion.
 *
 * `edge` lists, per row, how many leading columns fall outside the Hero clip.
 * `covered` lists, per row, the inclusive column range covered by the
 * `lower-right` card, or null.
 */
export const gridColumns = 40;
export const gridRows = 20;

type Run = [count: number, value: number];
type Covered = [start: number, end: number] | null;

export type VisibilitySample = {
  viewport: string;
  frame: string;
  edge: number[];
  covered: Covered[];
};

function expand(runs: Run[]) {
  return runs.flatMap(([count, value]) => Array<number>(count).fill(value));
}

const uncovered: Covered[] = Array<Covered>(gridRows).fill(null);

export const visibilitySamples: VisibilitySample[] = [
  {
    viewport: "320 × 568",
    frame: "202 × 121",
    edge: expand([
      [4, 2],
      [6, 1],
      [10, 0],
    ]),
    covered: [
      ...Array<Covered>(13).fill(null),
      [30, 30],
      [30, 33],
      [30, 36],
      [29, 39],
      [29, 39],
      [29, 39],
      [28, 39],
    ],
  },
  {
    viewport: "375 × 812",
    frame: "236 × 138",
    edge: expand([
      [5, 2],
      [5, 1],
      [10, 0],
    ]),
    covered: [
      ...Array<Covered>(11).fill(null),
      [31, 31],
      [30, 33],
      [30, 37],
      [30, 39],
      [30, 39],
      [29, 39],
      [29, 39],
      [29, 39],
      [28, 39],
    ],
  },
  {
    viewport: "768 × 1024",
    frame: "300 × 174",
    edge: expand([
      [9, 5],
      [11, 4],
    ]),
    covered: uncovered,
  },
  {
    viewport: "820 × 600",
    frame: "192 × 122",
    edge: expand([[20, 8]]),
    covered: uncovered,
  },
  {
    viewport: "820 × 1180",
    frame: "320 × 185",
    edge: expand([
      [10, 5],
      [10, 4],
    ]),
    covered: uncovered,
  },
  {
    viewport: "912 × 1368",
    frame: "356 × 206",
    edge: expand([
      [13, 5],
      [7, 4],
    ]),
    covered: uncovered,
  },
  {
    viewport: "1024 × 768",
    frame: "246 × 155",
    edge: expand([
      [18, 8],
      [2, 7],
    ]),
    covered: uncovered,
  },
  {
    viewport: "1280 × 800",
    frame: "461 × 266",
    edge: expand([
      [5, 3],
      [15, 4],
    ]),
    covered: uncovered,
  },
  {
    viewport: "1440 × 900",
    frame: "518 × 295",
    edge: expand([[20, 4]]),
    covered: uncovered,
  },
];

/** Union of hidden cells across every sample, as per-row column runs. */
export function hiddenRuns() {
  return Array.from({ length: gridRows }, (_, row) => {
    const edge = Math.max(...visibilitySamples.map((s) => s.edge[row]));
    const ranges = visibilitySamples
      .map((s) => s.covered[row])
      .filter((range): range is [number, number] => range !== null);
    const covered: Covered =
      ranges.length > 0
        ? [
            Math.min(...ranges.map(([start]) => start)),
            Math.max(...ranges.map(([, end]) => end)),
          ]
        : null;
    return { row, edge, covered };
  });
}

/** Share of the artwork's left edge lost at rest, per sample. */
export function leftCutPercent(sample: VisibilitySample) {
  return Math.round((Math.max(...sample.edge) / gridColumns) * 100);
}
