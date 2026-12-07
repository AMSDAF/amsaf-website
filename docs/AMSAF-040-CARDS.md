# AMSAF-040 - Exploration 4 static implementation

**Date:** 2026-12-07. **Version:** approved static implementation; use this file's Git history for the commit. **Status:** In progress by explicit owner instruction. The owner approved the static rendered composition, the blue “percebida.” accent, and final titles “Mostre seu valor.” / “Gere oportunidades.”. Carousel synchronization, animations and final QA remain pending. Concept, exact marketing copy and card structure are approved. Interaction/animation development and deployment are not authorized.

## Authority and reference

The latest owner request in the attached text selects [Exploration 4](references/AMSAF-040-exploration-4.pdf), superseding every prior composition, including the divider list. The PDF is the visual reference; the attached request supplies the implementation requirements and exact copy. All three PDF pages were rendered and visually inspected. Export dimensions/scaling were treated as reference geometry, not a fixed screenshot size.

The old five-item checklist and its heading are replaced by the explicitly approved H2, introductory paragraph and four argument titles/descriptions. The initial strings were verified independently against the owner's attached request. The later explicitly approved third/fourth headings are “Mostre seu valor.” and “Gere oportunidades.”; these override only those two PDF headings. All four descriptions remain byte-for-byte identical, including accents and punctuation.

## Implementation and technical decisions

- `frontend/src/app/(home)/_components/digital-presence.tsx`: route-local server component with the four content records, section/H2, four H3 headings, labelled informational list and decorative indices. The native scroll list is keyboard-focusable with an existing visible focus ring. The cards have no links, buttons, pointer cursor or hover effect.
- `frontend/src/app/(home)/_components/digital-presence.css`: prefixed local styles for this composition, imported by the component; the existing Tailwind setup and global styles remain unchanged.
- `frontend/src/app/(home)/page.tsx`: replaces only the previous inline presence block with DigitalPresence. The Hero, all other sections, prices, links and metadata are unchanged. `/experimentos/presenca-digital` continues to reuse Home directly.
- `frontend/tests/browser/presence.e2e.ts`: current four-card content, responsive geometry, actual font loading, native keyboard scroll, last-card reachability, no-JS and review-alias regressions, with capture output.

Reused the existing site container (77.5rem maximum), gutters (16/24/32px), local Bricolage/Instrument/JetBrains fonts, color roles, focus ring and 10px card radius. The existing ContentSection API does not expose this track/header geometry; a local section avoids extending a shared API solely for one composition or changing unrelated surfaces. No package, carousel library, client boundary, state listener, asset or global token was added.

The existing Graphify report was consulted for homepage/content relationships and verified against source; its stale checklist vocabulary was not treated as the current requirement. No graph regeneration. Impeccable established-world and approved-reference guidance, craft floor, surface contract and detector were used. This is a pinned local composition, not a new global identity or new image-generation round. DESIGN.md and its token sidecar are preserved.

## Responsive decisions and results

| Widths | Layout | Verified result |
| --- | --- | --- |
| 320, 375px | Native horizontal track | Four equal-height cards in one grid row, proportional 82% columns and a next-card peek; keyboard arrow scroll and last card reachable, also without JavaScript. |
| 768, 820, 912, 1024px | 2x2 grid | Equal heights within each row; no narrow four-column intermediate layout. |
| 1280, 1440px | Four columns | All four cards share one row and equal heights; headings remain legible with bounded line lengths. |

Grid stretching provides natural equal heights without fixed card heights or JavaScript measurement. Section padding varies from 64 to 96px; the heading is centered at 22ch with the existing responsive heading scale. Cards use 24px display titles, 16px body copy, 20px padding on mobile/desktop and 28px in the tablet grid. Gaps are 12px on mobile and 20px in the grid; introduction-to-cards distance is 40/48/64px. Keeping 2x2 until 1280px gives the two longer titles enough width. The final approved short titles fit naturally on one line at 1280/1440px, without changing font size, weight, tracking, padding or introducing nowrap. All spacing changes are local.

No page-level horizontal overflow or unintended text clipping was found. The partial adjacent card on mobile is deliberate; every card remains fully reachable. Bricolage, Instrument and JetBrains font faces were checked as loaded in the rendered browser. Semantic hierarchy and one main/H1 are preserved. Text contrast uses existing tested pairings: content/surface 16.80:1, muted/surface 6.89:1, accent-text/surface 6.66:1 and subtle/canvas 5.14:1. The focus ring exceeds 3:1. Decorative card borders and segments are not controls.

## Screenshots

Edge desktop engine with emulated widths; source is the actual homepage, not a standalone mock. Section captures retain complete section bounds. Integration captures show the real viewport with the unchanged sticky header, final Hero area, presence section and start of services. Reduced motion settles the approved Hero for captures; the new section has no animation with either motion preference. The developer indicator is hidden only in screenshot options.

| Width | Section capture |
| --- | --- |
| 320px | [Section](qa/amsaf-040-final-2026-12-07/section-320.png) |
| 375px | [Section](qa/amsaf-040-final-2026-12-07/section-375.png) |
| 768px | [Section](qa/amsaf-040-final-2026-12-07/section-768.png) |
| 820px | [Section](qa/amsaf-040-final-2026-12-07/section-820.png) |
| 912px | [Section](qa/amsaf-040-final-2026-12-07/section-912.png) |
| 1024px | [Section](qa/amsaf-040-final-2026-12-07/section-1024.png) |
| 1280px | [Section](qa/amsaf-040-final-2026-12-07/section-1280.png) |
| 1440px | [Section](qa/amsaf-040-final-2026-12-07/section-1440.png) |

Final Hero transition evidence: [375px](qa/amsaf-040-final-2026-12-07/hero-transition-375.png), [820px](qa/amsaf-040-final-2026-12-07/hero-transition-820.png), [1440px](qa/amsaf-040-final-2026-12-07/hero-transition-1440.png).

Native keyboard/focus and final-card states: [320px](qa/amsaf-040-final-2026-12-07/mobile-last-320.png), [375px](qa/amsaf-040-final-2026-12-07/mobile-last-375.png).

## Automated verification

- Initial complete Edge browser suite: 15 tests passed, including all three unchanged Hero regressions and 12 presence tests. After the padding adjustment, all 12 presence tests passed again. Integration screenshot correction subsequently rechecked the three affected representative sizes.
- `npm run lint`, `npm run build`, `npm run typecheck`, `npm test`: passed; eight unit tests. Build prerenders the homepage and review alias.
- Impeccable detector on changed application targets returned `[]`.
- Baseline hashes confirm the only pre-existing tracked frontend file changed in this iteration is the homepage composition file; all Hero/shared/global/font/other-route files are byte-identical. New section files are scoped additions; the existing untracked presence test was updated.
- Scoped Prettier, test-file ESLint and `git diff --check` passed.
- Installed Edge was selected through a temporary Playwright configuration because the default bundled Chromium binary was unavailable in this environment. The temporary configuration is removed after verification. No browser was installed.

## Reference differences and deferred requirements

The supplied request explicitly treats dimensions as visual references. Project fonts and tokens are retained, with localized 20/28px padding, the existing heading scale, fluid section spacing and 1280px grid transition rather than hardcoded PDF coordinates. Text can wrap differently after PDF export scaling; the two later owner-approved card headings supersede the PDF while descriptions and structure remain unchanged.

The segmented indicator and counter intentionally remain at the **initial visual state 01 / 04**. They are decorative and excluded from accessibility announcements; they are not clickable controls and do not claim a live carousel role. Native scrolling works, but the position display **does not synchronize after scrolling**, including in the final-card captures. This is a known functional limitation of this explicitly static stage, not completed carousel behavior.

Next-stage requirements, subject to owner approval: synchronize counter/segments with actual scroll position and resizing; settle control/navigation behavior and accessible position announcements if introduced; verify touch and assistive-technology behavior; then separately design any entrance or scroll animation and its reduced-motion handling. No controls, autoplay, drag engine, live-region behavior, entrance animation, stagger or scroll-trigger effect was implemented here.

Testing is limited to desktop Edge with emulated viewports. Physical devices, other engines, screen-reader/axe testing, zoom/forced-colors and formal performance audits were not run. The list uses one keyboard focus stop even in grid layouts; this preserves a server-only implementation and can be refined with the future interaction boundary.

## Independent Impeccable finish review

Fresh-context reviewer returned **ship**, scoped only to readiness for the owner's static visual review, with no material fixes. The three reference pages and all 13 final screenshots were opened and validated. It found the desktop/tablet/mobile composition, exact content, material, background and Hero integration consistent with Exploration 4; font/wrapping and initial mobile indicator were accepted as explicitly scoped adaptations. The supplied approved PDF served as the quality reference. This verdict is not final owner visual approval or permission to proceed.

## Final accent adjustment and owner approval - 2026-12-07

The owner explicitly approved the static visual implementation subject to one final adjustment: highlight only “percebida.” with the existing AMSAF brand accent. Implemented an inline `span` using `text-accent` / `--color-accent` (#3973FF), inheriting the existing font, size, weight, line-height and tracking. No new CSS, token, effect, interaction or dependency was introduced.

Before/after browser measurements at 320, 375, 768, 820, 912, 1024, 1280 and 1440px confirmed identical heading bounds, card bounds and computed typography, unchanged per-character line positions and no horizontal page overflow. Inline text segmentation produced only browser subpixel rounding of at most 1/64px horizontally; there is no wrapping or layout regression. Measured accent/canvas contrast is 4.69:1 at every width, exceeding the 3:1 large-text requirement (the smallest heading is 32px, weight700) and also 4.5:1. All eight updated section screenshots linked above were opened and visually checked.

Scoped Prettier and ESLint passed, as did `git diff --check`. Source hashes confirm that only `digital-presence.tsx` changed during this adjustment; Hero, other source files and the section stylesheet remain byte-identical. Production build and the broader test suite were not repeated for this color-only inline change; prior results remain recorded above. New evidence is the eight-width before/after rendered comparison and contrast check.

## Final copy and static commit verification - 2026-12-07

The owner approved two shorter headings and then resolved a measured conflict between the initial “Mostre seu diferencial.” request and preserving the current typography/layout by choosing **“Mostre seu valor.”**. The final four headings are:

1. Seja encontrado.
2. Transmita confiança.
3. Mostre seu valor.
4. Gere oportunidades.

All four descriptions remain exactly unchanged. The blue “percebida.” accent is preserved. No font, weight, line-height, tracking, gap, padding, breakpoint, card style or Hero source change was made in this final copy iteration. Both new headings are plain text, with natural wrapping rather than truncation or nowrap.

The browser regressions now assert one rendered line for every desktop card heading at 1280 and 1440px, equal heading/description top positions across the row and consistent left alignment at all eight widths. Existing checks cover equal card heights, local font loading, exact content, no page overflow, native mobile keyboard access, no-JS content, review alias and unchanged Hero behavior. Final capture paths above contain the approved title and accent version.

Final verification: all **15 Edge E2E tests**, **8 unit tests**, lint, production build, generated-route TypeScript check, scoped Prettier and whitespace checks passed on the final approved source. All eight widths and all 13 final screenshots were inspected. The initial exact “Mostre seu diferencial.” attempt failed the two desktop single-line assertions; after the owner's “Mostre seu valor.” decision, both assertions and the complete suite passed. This was resolved through approved copy, without CSS changes.

### Commit scope

The authorized commit contains the complete final homepage section, its scoped stylesheet, homepage composition, the current static review alias, browser regressions, this implementation/acceptance record, the selected PDF and 13 final screenshots. Shared README/architecture/backlog/design-system/roadmap/development-log files contribute only AMSAF-040-specific content. The surface contract is also included.

Prior AMSAF-039 product/design setup, broad backlog/roadmap restructuring, Hero handoff notes, local Impeccable configuration/runtime data, discarded prototype/list records and earlier captures remain outside the commit. Shared documents are staged by scoped content so those unrelated working-tree changes are preserved.

## Subsequent authorized functional iteration

The owner authorized the mobile carousel functionality after static commit `cdb702e`. See [functional implementation and verification](AMSAF-040-CAROUSEL.md). Static-stage descriptions of the initial indicator/server-only list above are historical baseline evidence; the current narrow client boundary adds synchronized position, native keyboard/snap behavior, resize handling and accessible feedback without redesign. The owner subsequently approved the functional iteration and authorized its local commit `feat(home): implement presence carousel navigation`. Entrance/scroll animation development remains separately gated.

## Acceptance state

Static composition and final copy: owner-approved on 2026-12-07, with the previously approved accent preserved. AMSAF-040 remains **In progress** by explicit instruction because entrance/scroll animation definition and final QA remain pending. The functional carousel iteration is owner-approved and its local commit is authorized separately above; animation, push and deployment remain gated. AMSAF-016 remains Done; device/assistive-technology limitations above still apply.
