# AMSAF-040 - Mobile carousel functional implementation

**Date:** 2026-12-07. **Baseline:** approved static commit `cdb702ed95f2a7a116d249ed806ac3f2a6c2d9ce`. **Status:** In progress; functional implementation approved by the owner on 2026-12-07. The owner authorized the scoped local commit `feat(home): implement presence carousel navigation`. Push, deployment and animation development remain unauthorized. Entrance/hover/scroll-trigger animations remain outside scope.

## Scope and architecture

The latest owner request authorizes the mobile carousel functionality while preserving the approved static composition and exact copy. This supersedes only the static-stage interaction deferral in [the original implementation record](AMSAF-040-CARDS.md); it does not reopen the approved visual design or Hero.

The section/header, four content records and all card markup stay in the DigitalPresence server component. A route-local PresenceCarousel client boundary receives server-rendered card children plus four short titles. It owns only the native list track, indicator/counter, keyboard handling and accessible status. The homepage, Hero and shared components do not become client components. No package, generic carousel abstraction, duplicated content or custom drag/animation engine is introduced.

Changed application files:

- `frontend/src/app/(home)/_components/digital-presence.tsx`: wraps the unchanged card children in PresenceCarousel; retains the approved introduction and blue accent.
- `frontend/src/app/(home)/_components/presence-carousel.tsx`: minimal feature-specific browser boundary for the required synchronized behavior.
- `frontend/src/app/(home)/_components/digital-presence.css`: only switches the existing mobile snap from proximity to mandatory. All visual values and the tablet/desktop snap override are unchanged.

Existing Graphify outputs were consulted as a stale architecture map and checked against current source. No graph regeneration. Installed Next.js server/client composition guidance informed the child-slot boundary. Impeccable's craft floor/detector guide the visual regression checks; no identity/tokens were redesigned.

## Functional decisions

- **Native gestures/alignment:** keep `overflow-x: auto`, browser touch/inertia and scroll padding. CSS mandatory snapping settles the nearest valid card without a custom drag system or scroll correction loop. First/intermediate cards align to the start gutter; the fourth clamps to the real end limit, preserving its complete content and final gutter.
- **Actual position:** a passive scroll listener samples the nearest measured, clamped snap position once per animation frame. It updates exactly one active segment and the visible counter from the actual scroll position, not only from keyboard intent.
- **Keyboard:** while mobile, a focused list handles Left/Right one card at a time, plus Home/End. Targets clamp at the first/fourth card; rapid presses accumulate deliberately. Focus stays on the list. Tab exits normally, modifier combinations and vertical navigation keys keep their browser behavior. No arrow controls or extra card tab stops are added.
- **Accessible feedback:** all four informational items remain in one labelled semantic list, with no inactive-card hiding/inert state. A visually hidden polite, atomic status announces the settled argument number and title. It is silent initially and hidden in grid layouts. `aria-keyshortcuts` is applied only while the mobile enhancement is active. Static mobile help describes native scrolling/arrow use.
- **Settling compatibility:** use native scrollend plus a 180ms idle fallback for browsers that do not deliver it. The fallback only updates feedback; it never moves or blocks the track. Timers, observers, animation frames and event listeners are cleaned up on unmount/Strict Mode cleanup.
- **Resizing/orientation:** ResizeObserver and the same 768px media boundary retain the active logical card and recalculate its physical offset. Changes to orientation/mobile width realign instantly; desktop/tablet remain their original non-scrollable grids. Returning from a grid restores the previous mobile card. Vertical-only viewport changes do not reset the track.
- **Reduced motion:** keyboard commands use browser smooth scrolling normally and instant scrolling when reduced motion is requested, including a live preference change. There is no custom animated timeline. Resize correction is always instant.
- **Page scrolling:** no touch-action restriction or touch/wheel preventDefault is installed. Passive pointer/wheel observations only clear pending keyboard intent; native vertical page scroll remains available over the cards.
- **No JavaScript:** all four card headings/descriptions and native horizontal/snap behavior remain server-rendered and accessible. The visible decorative indicator retains its initial state without hydration; dynamic position/status and explicit one-card keyboard commands require JavaScript. No content is hidden or gated by hydration.

## Verification results and evidence

The browser suite extends the approved static regressions with bidirectional keyboard/touch navigation, actual-position feedback, snapping, focus, resize/orientation, rapid commands, reduced motion and scrollend-fallback tests. A temporary configuration uses installed Edge; it is removed after checks. Touch uses browser mobile emulation and native CDP touch sequences, not scripted changes to scrollLeft. This is browser emulation, not physical-device verification.

Static viewport captures are retained at all eight established widths in `docs/qa/amsaf-040-carousel-2026-12-07/`: 320, 375, 768, 820, 912, 1024, 1280 and 1440px. The same directory includes three actual Hero-transition viewports and mobile final-card states with the synchronized 04 / 04 display. Baseline geometry was captured before edits for heading, intro, list, each card/title/description and position display at all eight widths.

### Final automated results

- **20 Edge E2E tests passed:** three unchanged Hero regressions, eight established viewport checks, four no-JS/alias checks with native no-JS content coverage, and five functional carousel scenarios. The functional scenarios cover every card in both directions, live counter/segments and settled status, keyboard boundaries/Home/End/rapid keys/Tab/vertical keys, native touch swipes and vertical gestures, orientation-width changes, all grid transitions and return to the retained mobile card, scrollend fallback and reduced-motion keyboard behavior.
- **8 unit tests passed**, along with `npm run lint`, `npm run build` and `npm run typecheck`. Scoped Prettier and whitespace checks passed. Strict TypeScript issues in test instrumentation were corrected before the final successful build; production code required no type workaround.
- **Visual regression:** all eight initial section captures are pixel-identical to the approved cdb702e captures. Independent before/after measurements also preserve every checked box, font, color, padding and gap. An initial glyph-rasterization difference from splitting the counter into text nodes was removed by rendering it as one string, preserving the original pixels.
- **Scope:** source hashes confirm the Hero, homepage, content strings and all unrelated source files remain byte-identical. Only the section wrapper and the existing mobile snap declaration changed, plus the new local client component. Package manifests/global tokens are unchanged. At implementation verification time, the index was empty and HEAD was the approved static baseline cdb702e; the subsequent owner approval authorizes only this scoped local functional commit.
- **Impeccable detector:** `[]` on the scoped application targets. No new dependency, image asset or global style.

The resize scenario was additionally rechecked at a true landscape viewport (667x375), a height-only change to 667x700, and return to portrait/mobile/grid layouts. Focus and the third active card remained stable. Landscape evidence uses a viewport capture: an element screenshot can temporarily expand a short viewport and disturb native scrolling, so the test verifies position both before and after the non-resizing capture. This was a capture-side effect, not a production carousel correction.

### Captures

| Viewport width | Initial section |
| --- | --- |
| 320px | [Capture](qa/amsaf-040-carousel-2026-12-07/section-320.png) |
| 375px | [Capture](qa/amsaf-040-carousel-2026-12-07/section-375.png) |
| 768px | [Capture](qa/amsaf-040-carousel-2026-12-07/section-768.png) |
| 820px | [Capture](qa/amsaf-040-carousel-2026-12-07/section-820.png) |
| 912px | [Capture](qa/amsaf-040-carousel-2026-12-07/section-912.png) |
| 1024px | [Capture](qa/amsaf-040-carousel-2026-12-07/section-1024.png) |
| 1280px | [Capture](qa/amsaf-040-carousel-2026-12-07/section-1280.png) |
| 1440px | [Capture](qa/amsaf-040-carousel-2026-12-07/section-1440.png) |

Synchronized fourth card with keyboard focus: [320px](qa/amsaf-040-carousel-2026-12-07/mobile-last-320.png), [375px](qa/amsaf-040-carousel-2026-12-07/mobile-last-375.png). The counter and fourth segment now show the actual 04 / 04 state.

Actual Hero transition: [375px](qa/amsaf-040-carousel-2026-12-07/hero-transition-375.png), [820px](qa/amsaf-040-carousel-2026-12-07/hero-transition-820.png), [1440px](qa/amsaf-040-carousel-2026-12-07/hero-transition-1440.png).

Landscape viewport emulation (card retention is asserted separately by the browser test): [667x375](qa/amsaf-040-carousel-2026-12-07/orientation-667x375.png).

## Acceptance and remaining work

The static visual approval remains valid. The owner explicitly approved this functional iteration and authorized its local commit. Entrance/scroll animation work still requires a separately defined and authorized stage. AMSAF-040 stays In progress; broad final QA (physical devices, other engines, assistive-technology testing and performance validation) remains pending. No autoplay, arrows, new controls, hover, entrance/stagger or scroll-trigger effects were added.

## Owner approval and commit scope

On 2026-12-07 the owner approved the mobile carousel implementation and requested the Conventional Commit `feat(home): implement presence carousel navigation`. The commit contains the three scoped application files, two browser test files, task-specific documentation/surface contract and 14 carousel verification captures. Shared README/architecture/backlog/design-system/roadmap/development-log files contribute only carousel-specific content; unrelated existing documentation restructuring, Impeccable setup and old explorations remain local. Existing verification results above apply to the unchanged approved application code; this approval step changes documentation only.

AMSAF-040 remains In progress for entrance/scroll animation definition and final QA. No push, deployment or animation implementation is part of this commit. The functional commit can be identified through this file's Git history.

## Subsequent motion authorization — 2026-12-07

The owner approved and committed the functional carousel as `7265ba1`, then authorized its first motion iteration. Earlier animation restrictions in this record are historical. Native scrolling/snapping, position feedback, keyboard/touch and accessible server-rendered children remain the approved baseline. The new installer reuses this client boundary without rewriting its navigation effect. See [current motion record](AMSAF-040-MOTION.md). No new commit, push, deployment or task closure is authorized; manual motion validation is pending.

The owner subsequently rejected the first motion pass as imperceptible. [Motion Revision 02](AMSAF-040-MOTION-R02.md) is now manually reviewed and visually approved; it preserves this native functional baseline. Its scoped local motion commit is authorized. Keep AMSAF-040 In progress until final QA; no further motion refinement, push, deployment or closure.
