# AMSAF-040 — First motion implementation

**Date:** 2026-12-07. **Baseline:** approved static `cdb702e` and functional carousel `7265ba1`. **Status:** Rejected by the owner after normal-browsing review. Superseded by [Motion Revision 02](AMSAF-040-MOTION-R02.md). No staging, commit, push, deployment, task closure or Graphify regeneration.

## Owner decision — Motion Revision 02

The owner rejected this first iteration because its entrances were practically imperceptible during ordinary browsing. Technical verification and the earlier Impeccable manual-review readiness verdict did not establish visual approval. Preserve this record and its captures as historical evidence only; do not treat the small-distance thesis as the current direction. Static design and native carousel approvals remain valid. The new request calls for expressive, coordinated revelation and real-time stage assessment. AMSAF-040 remains In progress, with no commit/push/deployment authorization.

## Intent and scope

Connect the Hero's arrival language to a calmer reading sequence: a small heading approach, brief blue emphasis on “percebida.”, then four commercial arguments in reading order. Preserve approved copy, fonts, geometry, responsive breakpoints and native carousel. This request supersedes historical motion deferrals only for this section. Hero and unrelated source files remain unchanged.

## Architecture and motion decisions

The server-rendered DigitalPresence component and its content are unchanged. A new route-local `presence-motion.ts` installer is called by a separate effect inside the existing PresenceCarousel client boundary. The existing navigation effect remains intact. No dependency, new client boundary, global motion abstraction or design token is added. Installed Next.js server/client and CSS guides, project architecture/design documents and the existing Graphify map were consulted; source verification takes precedence over the stale graph.

One IntersectionObserver observes the heading, paragraph and grid cards, at 12% intersection with a 24px bottom inset. It starts one bounded WAAPI animation per target, then unobserves that target. No entrance scroll listener, scrub timeline, pinned section, parallax or repeating animation. WAAPI enables immediate cancellation without adding hidden markup or persistent animation classes.

| Element                 | Duration / delay                       | Treatment                                                        |
| ----------------------- | -------------------------------------- | ---------------------------------------------------------------- |
| Heading                 | 540ms / 0                              | 8px approach, opacity 0.88 → 1                                   |
| Supporting paragraph    | 460ms / 65ms                           | 6px approach, opacity 0.9 → 1                                    |
| Blue word               | 720ms / 100ms                          | Existing accent → accent-text → accent, no scale/glow            |
| Grid cards              | 500ms / 0–210ms desktop, 0–70ms tablet | 10px approach, opacity 0.86 → 1; reading-order intervals of 70ms |
| Fine-pointer card frame | 160ms                                  | Existing border → rule color; no movement or pointer cursor      |
| Active mobile segments  | 180ms                                  | Background-color interpolation between existing roles            |
| Reduced-motion feedback | 80ms                                   | Color only; no entrance, pulse or spatial displacement           |

Entrances reuse the Hero's `cubic-bezier(0.38, 0, 0.28, 1)` with much shorter distances and durations. CSS feedback uses `ease`. Four-column motion applies from 1280px; tablet uses two-card pairs from 768px, each row observed when visible. Mobile cards have no entrance animation, preserving native discovery and touch geometry. Only heading/paragraph/accent participate on mobile. Counter and live-position feedback are never delayed by the visual transition.

There is no hidden initial state. Text remains legible even during the initial/delayed frame; `fill: backwards` applies only during a pending interval, and final styles revert to the approved static CSS. No animated width, height, padding, margin, filter, blur or shadow; no permanent will-change layers.

## Interruption and accessibility

- Direct fragment visits, restored scroll positions, reduced motion, hidden documents and unsupported enhancement APIs start settled. No scroll-restoration override.
- Pointer/wheel/key/focus input on the track immediately cancels and retires choreography without preventing or redirecting the input. Resize/orientation, fragment navigation, hidden document and live reduced-motion changes do the same. Interrupted entries do not replay.
- Native horizontal gestures, mandatory snap, bidirectional keyboard navigation, Home/End, focus retention, Tab exit, normal vertical scrolling, actual-position counter/segments and polite settled announcements remain the approved carousel behavior.
- All four items remain in the server-rendered semantic list. No inactive content is hidden/inert; no-JS access remains native and complete. Without JavaScript, decorative position feedback retains its existing initial fallback.
- Conservative transient contrast calculation against existing backgrounds: heading blue at opacity 0.88 is 3.86:1 (large text), card body at 0.86 is 5.37:1, and supporting paragraph at 0.9 is 6.06:1. Resting colors are unchanged. Global colors/fonts/focus styles remain intact.

## Verification

**Established widths:** 320, 375, 768, 820, 912, 1024, 1280 and 1440px. All eight static section PNGs are pixel-identical to the approved functional-carousel baseline; see `qa/amsaf-040-motion-2026-12-07/static-comparison.json`. No new wrapping, clipping, horizontal page overflow or card/title/description alignment change. Desktop headings remain one line. Hero-transition screenshots and source hashes preserve the approved Hero and unrelated application files.

**Browser checks:** 36 Edge E2E cases passed together: 3 unchanged Hero regressions, 12 static/no-JS/alias checks, 5 carousel scenarios and 16 motion cases. Two additional cases passed separately: input before entry at a short mobile viewport and actual native CDP touch interrupting a running heading entrance. Total final coverage: 38 cases. The before-entry test uses 640px height deliberately; at 900px the heading can already be visible and legitimately animate during initial loading. The test fixture was corrected to distinguish that situation from an interruption defect.

Motion cases cover all eight widths, duration/stagger bounds, readable opacity floors, stationary mobile cards, slow traversal, fast/reverse scroll, once-only repeat visits, direct anchors, resize/live preference/hash interruption, keyboard and pointer during entrance, focus and neutral stationary hover. Existing native-touch scenarios navigate all four cards forward/back and preserve vertical gestures; native touch during the normal heading entry also passed. Existing no-JS cases expose every card at 375/820/1440px. No layout-shift entries were recorded in the controlled section traversal.

**Automated checks:** eight unit tests, ESLint, route type generation, TypeScript and production build passed. Scoped Prettier and final whitespace checks are recorded at handoff. The build preserves static rendering of public routes. Browser verification used installed Edge through a temporary local Playwright channel override; that override is removed after checks. No package/configuration dependency changes.

## Visual evidence and capture method

New evidence lives in `docs/qa/amsaf-040-motion-2026-12-07/`; previous approved QA directories are preserved.

- `section-{width}.png`: all eight resting compositions; `hero-transition-{width}.png`: integration samples; mobile final-card and orientation captures retain functional checks.
- `entrance-{1440,820,375}-{normal,reduced}/`: complete frames, filmstrips, live WebM and live timing reports. `keyframes.json` identifies deterministic samples at 0/70/140/250/400/600/720/900ms, produced by pausing only the actual WAAPI animation clock in QA instrumentation. These demonstrate intermediate visual states, not real-time frame pacing. Live recordings are separate; screenshot overhead caused some live PNGs to miss the short entrance, so controlled samples replaced those PNGs.
- `hover-normal/`, `hover-reduced/`, `hover-exit-normal/`, `hover-exit-reduced/`: Impeccable motion-capture output with frame PNGs, filmstrip, HTML and report. Entry and exit show the 160ms/80ms neutral border response. The CLI requires global rest, which the approved Hero's perpetual drift prevents. A temporary measurement proxy disables only Hero CSS motion in captured HTML; application source remains unchanged. Both preference paths use the same proxy URL, action and fixed 1000×760 viewport/region. These captures assess hover, not the Hero or heading entrance.
- `indicator-normal/`, `indicator-reduced/`: native track scroll to the second card, actual counter state and deterministic CSS transition frames. JSON records normal 180ms versus reduced 80ms segment colors. The counter updates immediately while the colors interpolate; cards retain native snapping.
- `performance.json` and `performance-comparison.json`: production-build, isolated live sampling, distinct from instrumented screenshot timing. See limitations below.

Impeccable's animate workflow supplied the thesis and capture/review process. A fresh independent evidence-only motion reviewer inspected normal/reduced entrances and hover entry, found no material implementation defect, and requested missing indicator, hover-exit and isolated performance evidence. The supplemental packet resolved the missing evidence. The final independent verdict is **ship — first owner manual-review iteration only**, with no material implementation fix and no certification of smoothness. See `qa/amsaf-040-motion-2026-12-07/impeccable-review.md`. A review verdict is limited to its evidence and never replaces owner approval.

## Performance and remaining limitations

No layout shifts, horizontal overflow or main-thread long tasks were recorded in the isolated 1500ms production samples at 1440/820/375px. Normal-path p95 frame intervals were 8.5ms, but isolated maximum gaps reached 133–167ms; reduced samples reached 8.5–17.8ms. These spikes require qualification, not a claim of guaranteed smoothness. A control with only presence WAAPI finished immediately, preserving the normal Hero, is recorded separately: desktop control maxima 166.8/141.7ms versus motion 125/16.8ms; mobile control 100.2/42.2ms versus motion 33.6/57.9ms across two visits each. These short variable samples do not isolate a consistent section-attributable regression. Frame pacing remains an unresolved local/runtime validation limit, not a claim of guaranteed smoothness.

This is one local Windows Edge environment without CPU/network throttling. Headless captures, deterministic clocks and short timing samples do not establish physical-device frame pacing, battery cost or production Core Web Vitals. Physical iOS/Android, Safari/Firefox, assistive-technology announcement quality and sustained low-end-device profiling remain unverified. Manual owner review of rhythm, accent emphasis and hover restraint remains pending. Keep AMSAF-040 In progress; no new commit is authorized.

## Subsequent owner decision

Revision 02 is now manually reviewed and visually approved, with its scoped local commit authorized. This rejected first iteration remains historical evidence. See [approved Revision 02](AMSAF-040-MOTION-R02.md). AMSAF-040 stays In progress for final QA; no push or deployment.
