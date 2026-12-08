# AMSAF-040 — Responsive functional prototype

> Historical record: the latest 2026-12-07 request approves Exploration 4 and new exact marketing content, superseding this composition. See [current static card review](AMSAF-040-CARDS.md). Rendered owner approval remains pending.


> Superseded implementation direction (2026-12-07): the owner requested a static editorial list on the homepage and removal of the convergence experiment. See [current static review](AMSAF-040-STATIC.md). Previous descriptions and captures below are historical; final owner approval is still pending.


**Status:** In progress; ready for rendered owner review, not final visual acceptance or production promotion. AMSAF-016 remains Done.

## Approved prototype direction

On 2026-12-04 the owner rejected Editorial Convergence and its abstract website illustration. The current prototype implements original Direction 02 Convergence Map on wide desktop, original Direction 01 Editorial Passages on narrow screens, and chooses tablet presentation by readable content width. No new static composition studies were generated. Rejected ImageGen studies remain historical exploration outside the application, not implementation references.

Open `/experimentos/presenca-digital` on the local Next.js server. The validation server used `http://127.0.0.1:3131/experimentos/presenca-digital`. For ongoing development use `npm run dev` from frontend/ and open the same route on its port (normally 3000). The prototype is unlinked from production navigation, but its route is routable; it inherits noindex/nofollow. No preview or production deployment occurred.

## Implementation and isolation

- Four route-local files: `frontend/src/app/experimentos/presenca-digital/page.tsx`, `layout.tsx`, `presence-prototype.tsx`, and `presence.css`.
- The layout reuses the approved homepage shell and Hero surface. An experiment-only server adapter calls the current synchronous Home composition, validates one presence ContentSection with five string items, substitutes only that element, and returns the remaining elements unchanged. This keeps exact approved copy in one source and avoids duplicating the adjacent homepage sections. It intentionally fails if that page composition changes; this is a temporary prototype seam, not the proposed production API.
- A single semantic H2/introduction/H3/labelled ul carries all content. CSS changes presentation, not DOM order. No checklist controls, new claims, copied website illustration, browser frames or card collection.
- Existing local fonts, palette, shell and Hero are reused. All new styles are prefixed `presence-lab-` and apply only to the prototype. CSS Modules were tried but the existing Turbopack `*.css` Tailwind loader yielded no class exports; the prototype follows existing labs' prefixed-CSS convention instead. Build configuration and production files were not changed.
- No dependency, shipping raster, provider or global design token was added. PRODUCT.md, DESIGN.md and its sidecar remain unchanged. The per-surface development contract is stored under .impeccable/surfaces/.

## Responsive decisions

| Space                                  | Presentation                                             | Evidence                                                       |
| -------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------------- |
| Below 1120px usable container width    | Open editorial passages; map and hub absent              | 320, 375, 768, 820, 912, 1024, 1152 and 1183px viewport checks |
| At least 1120px usable container width | Five spatial text positions around one convergence point | 1184, 1280 and 1440px viewport checks                          |

With current gutters, the boundary is approximately 1184px viewport at default zoom. The container query responds to actual available space and zoom rather than assuming all tablets can support the map. The wide composition reads top-left, top-right, middle-left, bottom-left, bottom-right, matching the single semantic list.

Measured section heights were about 960px at 320, 906px at 375, 844px at 820 and 1003px at 1440. These are content heights, not pinned scroll distances. No extra scrolling region or artificial waiting was added.

## Motion behavior

The desktop uses five measured geometric SVG connections from the text terminals to a common point. Neutral guide paths establish the static relationships; blue stroke development advances in list order with the section's viewport position. On mobile/tablet, each passage has a short graphical mark whose development follows its own viewport position. Text is always readable; no fade-up cascade or text entrance is used.

A passive scroll listener schedules at most one requestAnimationFrame callback at a time. Progress is recomputed from current geometry rather than accumulated scroll deltas or chained timers. Reverse scroll unwinds the development; rapid jumps settle directly to the corresponding state. ResizeObserver and font readiness recalculate connector endpoints after wrapping or container changes. All listeners/observers/pending frames are cleaned up on unmount.

No scroll interception, sticky/pinned section, autoplay loop, animation library or input capture. Reduced motion renders fully developed static connections/marks; preference changes during use are handled. Without JavaScript the server renders all five texts and complete static paths; exact connector geometry is refined after hydration when JavaScript is available. Decorative SVG/hub/terminals are hidden from assistive technology, leaving headings and the list as the complete information structure.

## Validation evidence

- Production build, standalone typecheck, lint and eight existing Vitest tests passed. The six new Playwright tests in `frontend/tests/browser/presence.e2e.ts` passed with installed Microsoft Edge against the production build. Default bundled Chromium was not required; the temporary override lives under ignored .next/.
- Eleven viewport widths from 320 to 1440px passed no unintended horizontal overflow, no item bounding-box collisions and no page errors. All five statements matched production copy. See [machine-readable results](qa/amsaf-040-2026-12-04/responsive-results.json).
- Browser tests exercised rapid forward jumps, partial/reverse progress, return to top, responsive resizing, live reduced-motion change, expected semantic structure and no-JavaScript rendering at 375/1280px.
- Rendered Hero, all five subsequent unchanged content sections and footer matched the production homepage outerHTML. All 84 previously tracked frontend files were byte-identical; only new experimental files and a new browser test were added.
- Existing text palette preserved: content-muted on canvas is documented at 7.27:1, primary content at 17.75:1. Decorative paths do not carry required text information. This is not a new whole-site axe certification.
- One Impeccable detector pass on the new route returned an empty finding list. No second detector or identity rewrite was performed.

## Actual rendered captures

| Capture             | File                                                                                                                                                                                               |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Desktop 1440        | [Section](qa/amsaf-040-2026-12-04/section-1440.png), [full homepage context](qa/amsaf-040-2026-12-04/full-1440.png)                                                                                |
| Desktop 1280        | [Section](qa/amsaf-040-2026-12-04/section-1280.png)                                                                                                                                                |
| Tablet 820          | [Editorial presentation](qa/amsaf-040-2026-12-04/section-820.png)                                                                                                                                  |
| Mobile 375          | [Section](qa/amsaf-040-2026-12-04/section-375.png), [full homepage context](qa/amsaf-040-2026-12-04/full-375.png)                                                                                  |
| Mobile 320          | [Section](qa/amsaf-040-2026-12-04/section-320.png)                                                                                                                                                 |
| JavaScript disabled | [375](qa/amsaf-040-2026-12-04/no-js-375.png), [1280](qa/amsaf-040-2026-12-04/no-js-1280.png)                                                                                                       |
| Motion              | [Browser scroll recording](qa/amsaf-040-2026-12-04/scroll-desktop.webm), [forward state](qa/amsaf-040-2026-12-04/motion-complete.png), [reverse state](qa/amsaf-040-2026-12-04/motion-reverse.png) |

Other tested-width section captures are in the same directory. Resting captures use reduced motion; the recording uses normal motion. Captures are browser output, not generated mockups.

## Limitations and acceptance gates

Validation used local desktop Edge, emulated viewports and no-JS contexts. Physical mobile, Firefox/Safari/WebKit, screen-reader operation, a full axe pass, throttled-device frame pacing and formal performance budgets were not tested in this pass. Shared navigation retains production route destinations; scroll within the experiment to review this section. The static no-JS diagram uses normalized fallback geometry, while the enhanced version measures exact endpoints.

The owner must review composition, typography, transition rhythm, scroll behavior and the chosen tablet cutoff in the browser. All AMSAF-040 acceptance subtasks remain open pending that review. No production promotion, commit, push, deploy or Graphify regeneration was performed. The independent review disposition is recorded below.

## Independent Impeccable finish review

**Disposition: ship — ready for owner review as an isolated functional prototype.** The fresh-context reviewer inspected desktop 1440, mobile 375, tablet 820, no-JS 1280 and both full-page captures, plus source and supplied behavior evidence. It identified no material fixes within the authorized prototype scope. It confirmed the distinct desktop map and narrow editorial presentations, preserved identity, complete static defaults and continuity with adjacent sections. The reviewer did not rerun browser tests. This disposition is readiness for owner review, not final visual approval, task completion or production promotion. AMSAF-040 remains In progress.
