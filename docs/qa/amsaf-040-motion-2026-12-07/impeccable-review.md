ship

**Scope: ready for the first owner manual-review iteration only.** This is an evidence-only design/motion disposition, not final owner approval, production performance certification, deployment permission, or AMSAF-040 completion. Full review repeated after the supplemental packet on 2026-12-07. No browser or implementation changes by this reviewer. The supplied owner brief substitutes for an interview.

## continuity

Re-inspected all six entrance filmstrips (1440, 820, 375; normal/reduced), both hover-entry filmstrips, both new hover-exit filmstrips, both new indicator filmstrips, and representative full-size first/intermediate/settled frames. Reviewed the associated JSON plus isolated performance, control comparison, static comparison, and available test logs. Prior full-frame observations remain valid because the application source is unchanged.

Desktop preserves the readable heading/paragraph relationship and the four-card left-to-right sequence. The controlled 250ms frame and opacity samples show distinct sibling progression; all cards settle by 720ms. Tablet repeats the 0/70ms relationship within each row, rather than carrying a four-card diagonal delay through the 2x2 layout. Mobile preserves the heading identity while all cards remain fully opaque and stationary during the entrance. No clipping, jump, text reflow, or competing card movement appears in the samples.

The indicator evidence now shows an actual second-card snap at scrollLeft 293, immediate `02 / 04`, and a continuous color handoff from segment one to two. At 0ms the old segment is still blue while the counter has updated, as expected for this brief color transition; intermediate frames converge clearly and the second segment alone is blue by 180ms. Card geometry remains stable during the sampled color transition. The capture verifies the native snapped state and feedback, not a physical finger gesture's complete trajectory.

Hover entry and exit both remain neutral frame-only changes. Exit returns to the original border without movement or adjacent reflow. The hover-only proxy disables existing Hero CSS animation for measurement; these captures do not independently establish Hero runtime behavior.

Static section evidence covers the eight required widths. The static-comparison report records identical dimensions/pixels at all eight; inspected narrow/mobile, tablet, intermediate desktop and four-column frames preserve the approved hierarchy, native next-card peek, equal-height rows, and content. The 36-test log passes. The additional before-entry retest passes after its viewport fixture correction; the earlier failed log remains historical evidence and should not be presented as an application defect or omitted without that explanation. Native touch-during-entry passing is reported by the implementer, rather than visually proven by these still frames.

## craft

The small approach and brief blue emphasis serve the approved reading hierarchy without adding depth, lift, shadow or a new visual language. Initial content is already readable; the sequence never makes visitors wait for access. The heading emphasis returns to the approved blue. The mobile indicator uses the established segmented control rather than adding ornamental discovery motion. No material visual or timing-design change is requested for this iteration.

Controlled WAAPI/CSS clocks provide valid state/sequence evidence, not real-time smoothness proof. Isolated production measurements report no long tasks, layout shifts or overflow at 1440/820/375 normal/reduced, with normal p95 gaps of 8.5ms; normal maximum gaps remain approximately 133–167ms. Two control/motion comparisons at 1440 and 375 vary in both directions, including large gaps with the section animations finished immediately. They do not establish a consistent section-attributable regression, and their small sample does not establish equivalence. The broad claim “smooth” or “60fps” remains unsupported. Physical-device manual review and profiling remain necessary before a production-quality performance sign-off; no Hero optimization is justified by this packet.

## reduced_motion

Reduced entrance samples have zero animations, heading opacity 1 / transform none, and four fully opaque cards. Stable filmstrips retain the composition and blue emphasis. Hover entry/exit are color-only at 80ms. The new reduced indicator frames show the same immediate counter and native snapped state, with the color handoff completed at 80ms instead of 180ms. Meaningful feedback survives while spatial movement is removed.

## material_fixes

No implementation fix required for the first manual-review iteration.

Prior recapture items:

1. **Resolved:** mobile active-segment normal/reduced before/intermediate/settled evidence and state/timing JSON supplied and inspected.
2. **Resolved:** separate normal/reduced hover exits supplied and inspected; both return cleanly to the neutral frame.
3. **Resolved for this review's evidence requirement:** isolated live performance and section-disabled comparison supplied and inspected. **Still a limitation for broader release:** variable frame pacing, physical-device performance, and other browser engines remain unverified. Preserve this caveat in the owner handoff.

The evidence supports stopping for owner manual review. It does not support marking Done, claiming final approval, or broadening the effect beyond this section.

## keep

- Readable default state, bounded distances and brief sibling delays.
- Same heading identity across responsive layouts and restrained blue emphasis.
- Static mobile cards, native scrolling and next-card discovery.
- Immediate carousel counter/state with short segment color feedback.
- Stationary neutral hover and its clean symmetric exit.
- Intentional reduced-motion alternative.
- Approved composition, copy, typography, spacing, Hero and unrelated sections.
