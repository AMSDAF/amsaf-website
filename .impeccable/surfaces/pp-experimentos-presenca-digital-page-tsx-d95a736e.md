---
version: 1
slug: "pp-experimentos-presenca-digital-page-tsx-d95a736e"
primary_target: "frontend/src/app/experimentos/presenca-digital/page.tsx"
related_targets: ["frontend/src/app/(home)/_components/digital-presence.tsx", "frontend/src/app/(home)/page.tsx", "frontend/src/app/(home)/_components/presence-carousel.tsx"]
---

# AMSAF-040 — Digital presence and native carousel

Scope: /#presenca-digital and its review alias. Persuade. Owner-approved concept, new exact marketing copy and four-card structure supersede all previous explorations. The owner approved the static composition, the blue accent on “percebida.” and final titles “Mostre seu valor.” / “Gere oportunidades.” The owner approved native mobile carousel functionality and authorized its scoped local commit. The owner rejected Motion Revision 01 as imperceptible and has now manually reviewed and visually approved Motion Revision 02 and authorized its scoped local commit. AMSAF-040 stays In progress until final QA; no further motion refinement, push or deployment.

## Direction contract

THESIS: Present four reasons a business should be perceived online through flat, distinct argument cards with a centered introduction; replace the earlier divider list.

OWN-WORLD: Existing AMSAF dark canvas, tonal cards, fine borders, 10px corners and local display/body/mono roles; 24px card titles and blue indices. No imagery, icons, perspective or shadows.

STORY: Understand the value, read four arguments in order, then continue into services. No new CTA or clickable card.

FIRST VIEWPORT: Preserve the approved Hero. Center the 22ch heading and paragraph; place four equal-height cards in one row from 1280px, 2x2 from 768px, and a proportional native horizontal track below that with next-card peek. The approved segments and counter synchronize to the actual card using native scrolling/snapping. Mobile keyboard/focus, settled accessible feedback and resize handling are authorized; all four card contents stay server-rendered.

FORM: seed: none (pinned). Owner: "Exploration 4 supersedes all previous visual explorations" and "Treat these values as visual references rather than mandatory hardcoded implementation requirements." Implement the supplied PDF's responsive composition with actual project fonts and localized adjustments; account for export scaling. No new concept/asset round or standing buildPath change.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

Acceptance: exact approved copy, semantic H2/four H3/list/anchor/order; equal card heights per row; mobile native scroll and keyboard access; no unintended page overflow; all eight established widths captured and Hero transition inspected. Global tokens and Hero unchanged. Motion Revision 02 entrance/hover/indicator motion is manually reviewed and visually approved under the latest thesis below. No autoplay, extra controls, deployment or Done status. Static/carousel owner approvals remain; its scoped local commit is now authorized. Cross-browser, physical-device and final QA remain pending.

## First motion thesis - authorized 2026-12-07, subsequently rejected

- **Focal moment:** perception becomes reading clarity: the approved heading settles with a small approach, its blue “percebida.” briefly brightens within the existing accent roles, then the four arguments become a left-to-right reading sequence. Preserve the Hero's zero-slope arrival curve at a quieter scale, not its depth/imagery.
- **Continuity:** heading 540ms / 8px, paragraph 460ms / 6px with a short 65ms relationship delay; desktop cards 500ms / 10px staggered 70ms left-to-right, tablet pairs 70ms per visible row. Mobile cards stay still and native-scrollable. No element starts invisible; opacity floors remain readable. Entrances run once per mount, never scrub/replay with reverse scroll.
- **Feedback:** fine-pointer card frames receive a restrained neutral border response without movement, pointer cursor, lift or CTA cues. The mobile indicator crossfades existing background roles over 180ms; the accessible counter/status remain immediate. Reduced motion skips entrances and keeps only 80ms color feedback.
- **Budget:** one IntersectionObserver, no scroll loop/listener for entrances, no animated layout/filter/blur/shadow, at most four transient card transforms. Default/no-JS CSS is fully static. Direct fragment/restored-scroll visits are settled; focus/touch/keyboard on the track, resize, hidden document or reduced-motion changes finish/retire the sequence without blocking input. Reuse the existing client boundary through a local installer module.

This is the first implementation for manual motion review, not final visual approval or task completion. Normal/reduced motion capture, eight-width regressions, functional carousel checks and an independent Impeccable motion review are required before stopping.

## Motion Revision 02 — owner rejection and new thesis

Revision 01 is rejected, not approved: its small opacity/displacement changes were imperceptible in ordinary browsing. This supersedes the first motion thesis and its readiness verdict; approved static/carousel composition remains binding.

- **Focal moment:** the proposition becomes visible as a sentence: reveal the heading vertically across its actual wrapped lines, reserve the final blue word for a recognizable resolution, bring the supporting paragraph into the same chapter, then articulate four commercial arguments. Masks supply a visible reading reveal rather than another generic fade/slide.
- **Continuity:** one heading-triggered chapter clock; 1100ms/32px heading mask, blue-word resolution from 650ms over 900ms, 800ms/20px paragraph at 360ms. Grid cards combine opacity, 40px travel and partial-to-full reveal over 900ms, 200ms apart, starting around 650ms. Tablet rows preserve row-major order (440ms row spacing), but wait for their actual visibility. No replays or automatic carousel motion.
- **Feedback:** stationary hover visibly brightens the neutral surface/frame and numeric marker over 300ms, without lift/cursor/link treatment. Native mobile state changes grow the active segment over 480ms alongside color handoff; reduced motion keeps 80ms color-only feedback, no scale/entrance.
- **Budget/access:** same existing client installer/boundary and one IntersectionObserver. No dependency, new wrappers, altered line breaks, animated layout, blur, shadow, parallax or pinning. Static/no-JS content remains fully visible; active finite masks finish independently of JS. Track input, resize/fragment/visibility/preference interruption settle immediately. Full native accessibility remains. Evaluate real-time unpaused recordings and stage separation, not just tests or deterministic frames. Owner visual approval is now recorded and the scoped local motion commit is authorized; no further refinement, push, deployment or Done status.

Revision 02 outcome: eight resting captures are pixel-identical to the approved carousel; actual unpaused normal/reduced compositor recordings show the complete chapter and native swipes both ways. Independent Impeccable review returned ship for owner review only, finding perceptible stages and no material motion-design fix. Actual-frame assessment does not certify continuous playback/physical-device frame pacing. See docs/AMSAF-040-MOTION-R02.md for 44-case browser coverage, verification, source preservation and remaining limits. Explicit owner visual approval and scoped local commit authorization are now recorded; no Done status.
