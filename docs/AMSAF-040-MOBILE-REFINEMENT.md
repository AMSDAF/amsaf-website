# AMSAF-040 — Approved mobile motion refinement

**Final closure — 2026-12-08:** AMSAF-040 is Done after owner approval and the [complete final local QA](AMSAF-040-FINAL-QA.md). Earlier pending/commit restrictions in this stage record are historical; platform limitations remain explicit.

**Baseline:** approved Motion Revision 02, `e51e228fbf8ff33d8011693cd13097ae4bd8f373`. The owner approved the final overlapping fades and authorized the scoped local commit. AMSAF-040 remains **In progress** until final QA. No push, deployment or closure is authorized.

## Approved behavior

- Preserve the approved introduction and native mobile carousel. Reveal the first card and next-card peek together over 900ms with the existing 40px masked approach, starting no earlier than 650ms after the introduction and only when encountered.
- Begin the controls sequence no earlier than 600ms after track entry. Four whole bars appear from left to right, followed by current position, slash and total. Each has a 420ms opacity-only fade, at offsets 0/180/360/540/760/940/1120ms. Overlap makes the next element visible before its predecessor finishes, with the established easing and no horizontal growth during entrance.
- Keep the counter's original inline spacing, content and synchronization. Native navigation never repeats the entrance; touch, focus and keyboard engagement immediately settle pending/running effects. Reduced motion, direct anchors, restored scroll and missing enhancement retain complete content.
- Preserve the committed forward indicator keyframes, 480ms duration, cubic-bezier(0.38,0,0.28,1), scaleX(0.2) to none and 300ms color feedback. Actual nearest-card transitions update active index and direction atomically. Backward travel mirrors only the transform origin to the right; gesture intent alone does not change direction.

## Implementation and preservation

Reused the existing installer, observer, client boundary and interruption handling. One finite track effect and seven finite controls effects add no dependency, scroll loop, autoplay or new control. The server section/copy, typography, spacing, Hero and unrelated application files are untouched. Desktop/tablet animation branches and timings remain unchanged by source comparison; no new broad visual matrix was requested.

## Verification and evidence scope

- The initial focused refinement passed five Edge mobile cases: entrance/no replay; touch through all four cards in both directions with vertical page scrolling and early entrance interruption; exact forward animation/backward mirror and rapid keyboard reversal/focus; reduced-motion content/feedback; finger reversal before release. No-JS 375x667 verification found all four cards visible, native mandatory snap and no page overflow.
- Eight unit tests, TypeScript, scoped ESLint, production build, formatting and whitespace passed for that initial implementation. A frozen incumbent indicator sample at 240ms matched duration, easing, keyframes and scale matrix 0.786729 after the direction change.
- The sequential-controls revision passed two focused browser checks (once-only ordered entrance/keyboard navigation and reduced motion), scoped lint/type and whitespace. After the owner's final softness request, the updated 420ms overlapping-fade entrance/keyboard-navigation case passed again; whitespace passed. No new recordings, screenshots or full E2E matrix were generated for these timing refinements. No application change was made during commit preparation.
- Earlier compact normal/reduced recordings and independent **ship for focused owner review** verdict remain local in ignored `.impeccable/review/presence-mobile-refinement/`. They document the card/peek entrance and preceding collective controls entrance, not the final sequential fade. Owner visual approval covers the final refinement. Scratch capture frames are not committed QA artifacts.

Physical iOS/Android, Safari/Firefox, real assistive technology and sustained low-end frame pacing remain unverified. Local Edge evidence is not cross-browser or frame-rate certification. Final local QA and closure are recorded in [the final report](AMSAF-040-FINAL-QA.md); platform limitations remain unverified.
