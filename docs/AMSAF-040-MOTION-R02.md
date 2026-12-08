# AMSAF-040 — Motion Revision 02

**Final closure — 2026-12-08:** AMSAF-040 is Done. This R02 record and its media are historical evidence; final mobile/lighting approvals, local verification and remaining platform limitations are in [the final report](AMSAF-040-FINAL-QA.md).

**Status at the R02 handoff (historical):** Motion Revision 02 manually reviewed and visually approved; scoped local commit authorized. AMSAF-040 stays In progress until final QA. Static `cdb702e` and carousel `7265ba1` remain preserved. No further motion refinement, push, deployment or closure.

## Why the previous direction was replaced

The owner found Revision 01 practically imperceptible during ordinary browsing. Technical correctness, tiny displacements and short transitions did not establish a successful motion experience. Its internal readiness verdict was scoped to manual review and never replaced owner visual approval. Preserve [Revision 01](AMSAF-040-MOTION.md) and its captures as rejected historical evidence.

Revision 02 treats the section as one proposition becoming visible: read the sentence, recognize its final blue word, then follow four arguments. This is a coordinated reveal chapter, not four independent fades. The approved static layout, copy, wrapping, type, spacing, Hero and native carousel remain unchanged.

## Coordinated visual sequence

| Stage                 | Timing                                    | Visible treatment                                                                                                       |
| --------------------- | ----------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Heading               | 1100ms from chapter start                 | Top-to-bottom mask reveals the actual wrapped lines, with 32px approach; no text splitting or altered line boxes        |
| Supporting paragraph  | 360ms delay, 800ms duration               | Complementary masked reveal and 20px approach                                                                           |
| “percebida.”          | 650ms delay, 900ms duration               | Distinct final-word arrival; accent-text briefly leads back to the approved blue accent                                 |
| Desktop arguments     | Starts around 650ms, then 200ms intervals | Four 900ms entrances combining opacity, 40px approach and partial-to-full reveal                                        |
| Tablet arguments      | Same chapter, 440ms row offset            | Row-major reading order; 200ms separation within each row, with each row waiting for actual viewport entry              |
| Mobile arguments      | No entrance                               | All four remain on the unchanged native horizontal track                                                                |
| Fine-pointer hover    | 300ms                                     | Stationary neutral surface/frame brightening and a white numeric marker; no lift, pointer cursor, arrow or link styling |
| Active mobile segment | 480ms fill, 300ms color handoff           | Finite growth from 20% to full width on the actual active segment; counter/state remain immediate                       |
| Reduced motion        | 80ms color feedback                       | No masks, spatial approach, blue-word pulse or segment growth                                                           |

The chapter reuses `cubic-bezier(0.38, 0, 0.28, 1)` for controlled acceleration/deceleration. The desktop sequence completes approximately 2.2 seconds after heading activation when its row is already approaching the viewport. A later tablet row starts when actually encountered, rather than spending its animation offscreen. There is no automatic carousel movement, replay, scrub, pinning, parallax, bounce, scroll correction or new decorative asset.

## Architecture, activation and interruption

Only the existing route-local motion installer and section stylesheet change application behavior in this revision. The server component/markup, carousel navigation effect, Hero, global tokens and package dependencies are unchanged. The existing PresenceCarousel effect remains the enhancement boundary.

After fonts and supported APIs are ready, native WAAPI effects are prepared at time zero, then played by a single IntersectionObserver. Preparation prevents visible content from flashing away when the reveal starts. The introduction container is the stable observation target; observing the fully masked heading itself would prevent its entrance. Grid rows use their first card as the visibility target. The reading-area inset is 22% of initial viewport height, with a 15% intersection threshold, so the heading does not spend its sequence in a thin strip beneath the Hero. A single-use passive first-scroll gate also prevents a tall initial viewport from spending the chapter while the visitor reads the Hero. It removes itself after browsing starts; there is no ongoing scroll listener, scroll-linked timeline or animation scrubbing.

Default/server/no-JS styles are complete and visible. Reduced-motion, direct-fragment and restored-scroll visits bypass preparation. Setup errors cancel prepared effects and restore all content; missing/failed observation APIs are explicitly tested. All four semantic list items remain accessible to assistive technology. No hidden/inert/aria-hidden state is applied to content, and no interaction is gated behind animation completion.

Track pointer/key/focus engagement, horizontal mobile wheel gestures, width/orientation changes, fragment navigation, hidden documents and live reduced-motion changes cancel both waiting and running effects and restore the final static design. Ordinary vertical wheel browsing no longer cancels the chapter. Height-only mobile browser-chrome changes also preserve it. These corrections address ordinary-browsing continuity, not only larger timing values. All listeners/observers/effects are cleaned up on unmount.

Native scrolling/snapping, forward/back keyboard commands, Home/End, focus retention, Tab exit, vertical gestures, actual-position indicator/counter, resize behavior and polite settled feedback remain the approved functional implementation. The CSS active-segment animation follows the same real active class and adds no navigation behavior or controls.

## Real-time playback evidence

Evidence is in `docs/qa/amsaf-040-motion-r02-2026-12-07/`. Previous approved and Revision 01 directories are preserved.

- `entrance-{1440,820,375}-{normal,reduced}/`: complete compositor recordings, actual frame timestamps, sampled visual state reports, normal-speed MP4 and filmstrips. Each run uses the actual local production page and four native vertical wheel strokes, ending with the introduction at a reading position. QA does not pause, scrub or slow animation clocks; the application's own waiting/preparation phase is part of the recorded experience.
- `carousel-normal/` and `carousel-reduced/`: actual CDP touch swipes through all four cards forward and back, with native snapping, active fill and real counter feedback. These are unpaused recordings, not scripted scrollLeft substitution.
- `cli-entrance-normal/` and `cli-entrance-reduced/`: matched Impeccable motion-capture URL/action/region. A QA-only HTTP proxy suppresses the already-approved Hero's perpetual CSS drift, which otherwise prevents the tool's global rest check, and supplies an out-of-region capture button for an instant section jump. It never changes production source. These controlled tool samples supplement, and do not replace, the ordinary-browsing recordings.
- Hover entry/exit captures use the same tool and normal/reduced pairing. Resting viewport captures and comparisons cover all eight established widths.

Compositor timestamps drive video duration; variable-frame encoding preserves normal elapsed time, with video timestamp quantization rather than intentional slow motion. Raw compositor JPEGs stay local under the ignored review directory; selected frames, manifests and videos are retained in QA. Filmstrips show actual successive live states, not manually assigned keyframe times.

## Verification and review

### Responsive and static preservation

All eight established widths passed: 320, 375, 768, 820, 912, 1024, 1280 and 1440px. Their resting section PNGs are pixel-identical to the approved functional-carousel baseline (`static-comparison.json`). This verifies the static return, not motion quality. Desktop card headings stay on one line, alignment/spacing remain unchanged, and native mobile next-card peeking remains intact. SHA comparisons show only `presence-motion.ts` and `digital-presence.css` changed application source during this revision; Hero, content/markup, native navigation implementation and unrelated source are unchanged.

### Actual normal-speed stage assessment

The live full-frame sequences distinguish the top-down sentence reveal, its final blue word, supporting copy and card progression. In the 1440px ordinary-wheel recording, cards reached 80% opacity at 1725, 1928, 2117 and 2326ms after recording began: roughly 200ms separation, not four simultaneous arrivals. Tablet reached the same point at 1510, 1707, 1949 and 2150ms, preserving first-row then second-row order. Mobile card opacity remains 1 throughout; its blue-word emphasis reaches 80% at approximately 1051ms. See `live-stage-summary.json` and the actual frames/video. These thresholds describe temporal separation; they are not a substitute for visual approval.

The heading mask visibly progresses across lines, the final blue word resolves later, and the final recorded state returns to opacity 1 / no clip / no transform. Normal-time recordings show stages without manually assigning animation times. Reduced recordings retain the complete static content during identical native scrolling. Native touch recordings visit all four cards and return through every card, with the active counter/segment following the actual snapped position.

### Automated checks

- **44 distinct Edge E2E cases passed across the final runs:** 40 cases in the production presence suite, one corrected observer-failure retest, and three unchanged Hero development/Strict Mode regressions. Coverage comprises eight normal-motion widths, eight static widths, no-JS/alias checks, native keyboard/touch navigation, repeat/direct-anchor/reverse/slow traversal, interruption, ordinary vertical wheel, height-only resize, finite segment feedback, missing/failed observer fallback and a tall mobile first viewport.
- **Eight unit tests, ESLint, route type generation, TypeScript, production build, scoped Prettier and whitespace checks passed.** Final lint/type/format results are checked at handoff; no dependency or application configuration change.
- The first failure-injection fixture incorrectly made every IntersectionObserver constructor throw, also breaking Next Link prefetch outside the section. It was corrected to fail only the section observer; the fallback/content/native-navigation case passed. Earlier development runs also revealed a build/test artifact collision under `.next/browser`; subsequent production build and browser verification ran in separate phases. Neither issue required unrelated application changes.

### Capture interpretation

The Impeccable entrance report flags five 730px start jumps on html/body/page/main containers. They come from the explicit QA capture button's instant section jump, not application scroll manipulation; the independent ordinary-wheel recordings demonstrate actual navigation. The tool entrance clip covers the introduction/first tablet row; the complete real-time tablet recording covers both rows. Hover entry/exit reports have no findings. The CLI's sampling limitations remain applicable.

A static compositor may emit no additional frames once settled; reduced videos hold its last unchanged frame through the comparison window. Video timestamps come from actual compositor events, with encoding quantization, not slow motion. JPEG/H.264 compression is evidence transport, not a change to website rendering.

### Review and remaining limits

Explicit owner manual visual approval is now recorded, and the scoped local motion commit is authorized. Automated checks and the independent review remain supporting evidence; final QA is pending. The fresh independent Impeccable reviewer returned **ship — ready for owner motion review only**, with no material motion-design fix demonstrated. The review explicitly assessed perceptibility, rhythm, expressiveness and continuity from actual timestamped frames and reports, including normal/reduced entrances, native swipes and hover entry/exit. It did not continuously play the MP4s and does not certify micro-cadence or physical-device smoothness. See `qa/amsaf-040-motion-r02-2026-12-07/impeccable-review.md`. This evidence-limited verdict does not replace owner approval.

The isolated 2800ms production samples recorded zero main-thread long tasks, layout shifts and horizontal overflow at 1440/820/375 normal and reduced. Normal p95 frame intervals were 8.5–8.6ms, but maximum gaps reached 150–208ms during instant section-jump samples. In actual ordinary-wheel recordings, desktop gaps above 34ms occurred near 227/568/837/1259ms (104/71/78/37ms); tablet had one 49ms gap near 85ms and mobile one 67ms gap near 185ms. These local measurements cannot certify constant frame pacing or attribute every stall to the section. The card progression in those live recordings remains temporally distinct. No “60fps” or unconditional smoothness claim is made.

Physical iOS/Android, Safari/Firefox, real assistive-technology announcement quality and sustained low-end-device profiling remain unverified. No unrelated Hero optimization is authorized or inferred from these samples. Owner motion approval is recorded; final QA remains pending. Keep AMSAF-040 In progress. Only the scoped local motion commit is authorized; no further refinement, push, deployment or closure.

## Owner visual approval and authorized local commit

The owner manually reviewed and visually approved Motion Revision 02 and authorized the scoped local commit `feat(home): animate digital presence section`. Preserve the approved static composition, content, native carousel and Hero without further motion refinement. AMSAF-040 remains In progress until final QA. Physical iOS/Android, Safari/Firefox, real assistive technology and sustained low-end-device frame pacing remain unverified. No push, deployment or closure is authorized.

This approval step changes documentation only. The recorded 44 distinct Edge cases, eight unit tests, lint/type/build checks, eight pixel-identical resting compositions and final QA evidence apply to the unchanged approved implementation. Review staged scope, source preservation, artifact integrity and whitespace before committing. Unrelated documentation restructuring, unversioned context setup and earlier exploration captures remain local.
