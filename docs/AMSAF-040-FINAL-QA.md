# AMSAF-040 — Final local QA and closure

**Status: Done — 2026-12-08.** The owner approved the final implementation and authorized finalization. All current automated gates passed once, with no blocking section issue. AMSAF-040 and 040-A/B/C/D are closed; its scoped final local commit is authorized. No push or deployment is authorized.

## Approved implementation

The section retains the exact approved Portuguese copy, blue “percebida.” accent, four desktop cards, two-column tablet grid and native mobile carousel. Approved commits: `cdb702e` (static), `7265ba1` (carousel), `e51e228` (Motion Revision 02), `97a9964` (mobile refinement) and `6774ba1` (background continuity/shared light). The owner explicitly approved each final visual iteration in this chat.

Mobile entrance reveals the card/peek track, then four whole bars and current position/slash/total through overlapping 420ms fades. Forward indicator feedback is unchanged; backward travel mirrors its origin from actual active-card changes. Touch, keyboard, native vertical scrolling and immediate interruption remain available.

The section background continues the Hero's lower light using its existing height variable, then blends into canvas. Desktop/fine-pointer ambient lighting is one stationary, neutral field behind the card group: only opacity varies over 16 seconds, with low-light intervals, progressive transparency stops and 18px diffusion. It starts after entrance completion, pauses offscreen/when hidden and disables for reduced motion and tablet/mobile. Cards, typography, spacing, borders and approved hover stay stationary. Hero source remains unchanged from the approved motion baseline.

## Current automated verification

| Check                             | Result                                                                                                                                                                                         |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm test`                        | Passed once: 8 tests in 2 files. Existing Vite configuration-loader warning is non-blocking.                                                                                                   |
| `npm run lint`                    | Passed once.                                                                                                                                                                                   |
| `npm run typecheck`               | Passed once.                                                                                                                                                                                   |
| `npm run build`                   | Passed once: production compilation, types and 15 static pages.                                                                                                                                |
| Complete current Playwright suite | Passed once: 51 cases in 6.4 minutes across six files, serial installed Microsoft Edge, isolated development server, including targeted lighting regressions. Zero failures, retries or skips. |

The production build finished before browser execution, avoiding the earlier `.next/browser` artifact collision. An ephemeral configuration selects installed Edge, one worker and screenshot/video/trace off. No application design or runtime behavior is changed during final QA. The only test-maintenance change makes existing capture calls opt-in with `AMSAF_CAPTURE_QA=1`; this run uses `0`, preserving their assertions and earlier image files.

Targeted regression coverage includes final mobile timing/order/no replay; all cards in both directions; rapid and pre-release direction changes; focus/position feedback; touch/vertical scrolling; lighting deferred until entrance settlement; one fixed light field with changing opacity and stationary card geometry; offscreen pause/resume; live reduced motion; tablet/mobile exclusion and carousel operation. The existing suite also covers eight viewport widths, no-JS content, API failures, direct anchors, repeated visits, Hero/landmarks/links and no overflow.

## Reused evidence and acceptance

Use [approved static composition/copy](AMSAF-040-CARDS.md), [native carousel](AMSAF-040-CAROUSEL.md), [Motion Revision 02](AMSAF-040-MOTION-R02.md), [mobile refinement](AMSAF-040-MOBILE-REFINEMENT.md) and existing [R02 QA evidence](qa/amsaf-040-motion-r02-2026-12-07/). Earlier eight-width pixel-equality results and recordings describe their recorded versions; they are not pixel comparisons or new motion recordings of the final background/mobile fades. Current owner visual approval covers the final refinements. No previously documented manual checks are needlessly repeated, no design skills are invoked, and no new screenshots/videos are generated.

| Acceptance                  | Evidence                                                                                                                                                                        |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 040-A — introduction        | Owner-approved exact heading/paragraph/accent; current automated text/order/landmark checks.                                                                                    |
| 040-B — argument cards      | Owner-approved titles/descriptions, semantic list/H3s, alignment/headings/heights and stationary surfaces; current responsive checks.                                           |
| 040-C — responsive/visual   | Existing eight-width captures and owner approvals; current eight-width geometry/overflow, native mobile and resize/orientation regressions.                                     |
| 040-D — scoped interface QA | Existing visual/contrast/focus review and current Hero, links, indexing, no-JS, keyboard/touch and motion regressions; remaining platform coverage is explicitly limited below. |

## Remaining verification limitations

Only local installed Edge/Chromium desktop and touch/viewport emulation are exercised. Physical iOS/Android, Safari/WebKit, Firefox, real assistive-technology announcement quality, a new full automated accessibility audit and sustained low-end-device/GPU frame pacing are unverified. Earlier motion recordings have variable frame pacing and do not certify 60fps; the final blur/light has no new physical-device performance certification. Production build success does not constitute production-browser or deployment verification.

These are documented platform/global QA follow-ups, not evidence of a demonstrated section defect. Section closure does not approve unrelated homepage sections, global acceptance (AMSAF-038/043/044/045), publication or deployment. Earlier stage-level “In progress” and “no closure” statements are historical and are superseded by the owner's current finalization request and this completed record. No blocking section issue was found.
