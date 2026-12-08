---
name: AMSAF
description: "Approved dark identity and existing shared visual foundations; page-level acceptance remains separate."
colors:
  canvas: "#0d0d0d"
  surface: "#141416"
  surface-muted: "#1a1a1d"
  border: "#1f1f21"
  rule: "#2a2a2d"
  border-strong: "#6a6c67"
  content: "#f4f5f1"
  content-muted: "#9d9f9a"
  content-subtle: "#82847f"
  accent: "#3973ff"
  accent-hover: "#5a8bff"
  accent-active: "#4a7eff"
  accent-text: "#6e98ff"
  on-accent: "#0d0d0d"
  inverse: "#f4f5f1"
  inverse-hover: "#ffffff"
  inverse-active: "#dcddd8"
  on-inverse: "#0d0d0d"
  focus: "#3973ff"
typography:
  display:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 1rem + 6vw, 5.5rem)"
    lineHeight: "0.98"
    fontWeight: 800
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2rem, 1.25rem + 3vw, 3.25rem)"
    lineHeight: "1.05"
    fontWeight: 700
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 1.25rem + 1vw, 2rem)"
    lineHeight: "1.1"
    fontWeight: 700
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Instrument Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    lineHeight: "1.6"
  label:
    fontFamily: "JetBrains Mono, ui-monospace, Consolas, monospace"
    fontSize: "0.8125rem"
    lineHeight: "1.5"
rounded:
  tag: "0.25rem"
  control: "0.375rem"
  card: "0.625rem"
spacing:
  hero: "clamp(4.5rem, 2rem + 8vw, 9rem)"
  section: "clamp(4rem, 2.5rem + 5vw, 7rem)"
components:
  button-primary:
    backgroundColor: "{colors.inverse}"
    textColor: "{colors.on-inverse}"
    rounded: "{rounded.control}"
    padding: "0 16px"
  button-contact:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.control}"
    padding: "0 18px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.content}"
    rounded: "{rounded.control}"
    padding: "0 16px"
---

# Design System: AMSAF

## Overview

This is a scan-mode record of the existing approved dark AMSAF identity, not a redesign or approval of complete pages. It transcribes frontend/src/app/globals.css and the shared components against docs/DESIGN_SYSTEM.md. Current owner decisions and repository instructions prevail; docs/DESIGN_SYSTEM.md retains detailed approval provenance and constraints. Keep this portable snapshot and its sidecar synchronized when an approved token changes; report contradictions instead of inventing a replacement.

The approved identity combines dark neutral surfaces, one blue accent, display/body/mono roles, restrained geometric corners, a spacious Hero, compact cards and editorial professional pages. The homepage Hero has final section-level approval. The Digital Presence static composition is owner-approved with the final requested accent implemented; its interactions remain deferred and AMSAF-040 stays In progress. Other section/page compositions remain under independent review.

No creative metaphor, new color ramp, new component, or new visual rejection is established here.

**Key Characteristics:**

- Dark identity across public routes.
- Local display, body and monospace fonts.
- Shared geometric primitives with visible interaction states.
- Approved cinematic Hero preserved as a scoped exception.

## Colors

### Primary

The existing blue accent identifies contact actions, the wordmark dot, selected states and focus. The lighter accent-text role is used for small accent text; contact fills keep dark labels. Hover/active primitives are already extracted above. Detailed approved contrast pairings remain in docs/DESIGN_SYSTEM.md#tested-pairings.

### Neutral

Canvas and tonal surfaces establish the dark background; content, muted and subtle roles distinguish reading hierarchy. Decorative border/rule roles do not serve as the sole control boundary; border-strong provides the established stronger boundary. Inverse/on-inverse roles provide the shared light action treatment. Frontmatter contains the exact existing values, not a new palette.

## Typography

**Display Font:** Bricolage Grotesque with the existing sans-serif fallback.
**Body Font:** Instrument Sans with the existing sans-serif fallback.
**Label/Mono Font:** JetBrains Mono with the existing monospace fallback.

The machine-readable hierarchy is a representative subset of existing global roles. The complete 15-role scale and local WOFF2 loading rules remain in docs/DESIGN_SYSTEM.md#typography. Global headings balance wrapping; paragraphs use pretty wrapping and a maximum 65ch. Keep Portuguese diacritics, labels as written and proportional standalone prices. No new font or optical-size axis is introduced.

## Layout

The shared site container has a 77.5rem maximum width and inline gutters of 16px, 24px from 640px, and 32px from 1024px. Existing breakpoints are 640, 768, 1024 and 1280px. Section and Hero spacing primitives are extracted above. Existing section headers and presence checklist split at 1024px; professional rows split at 768px. These are incumbent patterns, not final composition approvals. DOM reading order and approved anchors remain intact. Surface-specific composition decisions belong in the authorized task/brief, not global tokens.

## Elevation & Depth

Shared foundations use flat tonal surfaces and borders. The approved cinematic Hero is a scoped exception: its existing perspective, blur, gradients, shadows, card drift, entrance, brightness and responsive distribution are preserved through AMSAF-016 and its handoff. Do not generalize Hero effects to other sections or apply the shared flat-surface rule retroactively to the Hero. Reduced-motion behavior and essential content remain usable.

## Shapes

Existing tag, control and card corner primitives are extracted above. Shared borders are 1px; editorial/scope rows use rules and price blocks use a dashed divider. The approved geometric component foundation supersedes the prototype's pill shapes. Preserve the Hero's separate approved frame treatment.

## Components

### Buttons

ActionLink has primary (inverse), contact (blue with dark label and generic chat SVG), secondary (transparent with strong boundary) and the existing accent-primary variant used by the Hero/header. Shared targets are at least 44px; color/background/border transitions are 150ms. Focus is a 2px focus outline with 2px offset. Contact hover/active colors and inverse hover/active colors use the extracted primitives. The Hero's existing color-mix variant is scoped evidence, not a new global contact-label rule.

### Cards / Containers

Shared containers use surface, border and card radius with existing compact padding. Static checklist cards have no hover behavior; linked project cards retain their current hover/focus/active treatment. Their presence in this record does not grant section-level approval.

### Navigation

Preserve route-specific destinations, amsaf. wordmark, current-page indicators and the existing mobile native dialog below 1024px. It supports focus containment, Escape/focus return, scroll lock and dismissal through navigation. Existing menu motion is 550ms entry, 450ms exit over 24px, instant with reduced motion. Service/project headers retain their separate return composition.

### Tags

Only render skill tags with verified skills. Existing tag geometry and label typography are foundations; empty profile fields are not invented to populate a preview.

### Digital Presence

AMSAF-040 preserves the approved static four-card composition and native mobile carousel. The owner rejected the first motion pass as imperceptible. Motion Revision 02 uses progressive heading masks, a distinct blue-word resolution, a shared chapter clock and 200ms grid-card progression. Stationary hover changes neutral surface/frame and numeric marker; mobile indicators use a finite fill transition. Mobile cards remain still during native navigation. The subsequent mobile-only refinement adds a once-only shared track/next-card-peek entrance and a controls conclusion, plus a backward-only indicator origin mirror; this focused refinement awaits owner visual approval (docs/AMSAF-040-MOBILE-REFINEMENT.md). Default/server/no-JS content remains complete; native input, reduced motion and interruption stay accessible. Normal-speed recordings, stage separation and perceptibility require review alongside technical checks. See docs/AMSAF-040-MOTION-R02.md; the owner has manually reviewed and visually approved this revision and authorized its scoped local commit. Cross-browser, physical-device and final QA remain pending. Keep In progress.

### Hero

AMSAF-016 is Done. docs/HERO_CARD_DESIGN_HANDOFF.md owns its scoped implementation evidence. Preserve the approved result; future work is regression checking, not redesign.

No input system is established for the public site; administrative fields remain pending AMSAF-042.

## Do's and Don'ts

### Do:

- Do preserve approved identity, content and the Done status of AMSAF-016.
- Do use accent-text for small blue text and retain visible focus.
- Do verify each authorized surface in rendered mobile, tablet and desktop views.

### Don't:

- Don't treat shared component approval or base UI as final page approval.
- Don't promote conceptual Hero screenshots into verified portfolio claims.
- Don't add new inputs, palettes, shadows, imagery, copy claims or motion without an approved task/decision.
