# AMSAF-040 — Static editorial review, 2026-12-07

> Historical record: the latest 2026-12-07 request approves Exploration 4 and new exact marketing content, superseding this composition. See [current static card review](AMSAF-040-CARDS.md). Rendered owner approval remains pending.


**Status: In progress; explicit owner visual approval pending. No animation phase started.**

## Scope and decisions

The owner rejected the previous convergence diagram and requested a static typography-led list on the homepage. This instruction supersedes the earlier experiment-only direction for this section. The new implementation is at `/#presenca-digital`; `/experimentos/presenca-digital` renders the same Home component as a review alias. This is a local working-tree implementation, not publication or final visual acceptance.

Preserved the H2, introductory paragraph, H3, five exact strings, semantic labelled list, section anchor and order. The approved Hero and every other homepage section are unchanged. No prices, claims, content records, dependencies, shared tokens or global styles changed.

The existing ContentSection supplies the site container, responsive gutters, section padding, heading hierarchy and 1024px column split. The introduction occupies 5/12 and the list 7/12 on desktop, providing reading space without distributing statements around the page. At tablet and mobile widths, the introduction precedes a single vertical list. Five understated 01–05 labels support scanning; these are decorative, hidden from assistive announcements, and do not imply a step-by-step task. Each row uses a fine rule, baseline alignment and existing lede typography. Row text is capped at 42ch; 20px vertical padding becomes 24px from 640px. All content is visible in the server render.

Removed the old client prototype, convergence paths/hub, scroll/resize logic and stylesheet. Simplified the review route from a composition-inspection adapter to `<Home />`. No replacement client behavior was introduced.

## Changed files and reuse

- `frontend/src/app/(home)/page.tsx`: only presence list markup/classes.
- `frontend/src/app/experimentos/presenca-digital/page.tsx`: reuse Home directly.
- Removed `presence-prototype.tsx` and `presence.css` from that route.
- `frontend/tests/browser/presence.e2e.ts`: replace obsolete diagram/motion assertions with static content, ordering, visibility, no-overflow, no-JS and alias checks.
- README, architecture, roadmap, backlog and task records: current direction and approval boundaries; historical evidence preserved.
- Existing Graphify report consulted for Home/content and design-reference relationships, verified against source; not regenerated. Impeccable context, established-world guidance, craft floor and detector used; existing DESIGN.md and sidecar preserved because tokens are unchanged.

## Captures

Edge, local development build, current working tree. The approved Hero is captured with reduced motion to show its complete resting composition. The section itself has no animation or transition. The developer indicator is hidden only in screenshot options; application source is unaffected.

| Composition | Section | Full homepage context |
| --- | --- | --- |
| Desktop, 1440 × 1000 viewport | [Section](qa/amsaf-040-static-2026-12-07/section-1440.png) | [Homepage](qa/amsaf-040-static-2026-12-07/home-1440.png) |
| Tablet, 820 × 1000 viewport | [Section](qa/amsaf-040-static-2026-12-07/section-820.png) | [Homepage](qa/amsaf-040-static-2026-12-07/home-820.png) |
| Mobile, 375 × 1000 viewport | [Section](qa/amsaf-040-static-2026-12-07/section-375.png) | [Homepage](qa/amsaf-040-static-2026-12-07/home-375.png) |

## Validation

- Lint, production build, generated route types/TypeScript and eight unit tests passed.
- Static section checks passed at 320, 375, 640, 768, 820, 912, 1024, 1280 and 1440px: original content, semantic order, visible rows, no row animation/transition, no diagram or controls, one main/H1, disabled indexing and no horizontal overflow.
- Complete visible list without JavaScript at 375, 820 and 1440px; review alias matches homepage section markup.
- All 16 Edge browser tests passed in the final serial run, including the three unchanged Hero regressions. The initial parallel run had one transient Hero intro timing failure; it passed on the serial rerun without Hero edits. The default Playwright Chromium binary was unavailable, so a temporary configuration selected installed Edge and was removed afterward.
- Impeccable detector returned `[]` on the changed application targets.
- Existing content/subtle/muted colors on canvas preserve documented contrast pairings. No new interactive elements require focus/target testing.

## Independent finish review

Fresh-context Impeccable reviewer returned **ship**, scoped only to readiness for owner visual review. It opened all six final captures and found no material fixes. No QUALITY BAR card was supplied; the review used the established AMSAF identity and pinned local static direction. This verdict is not owner approval, animation authorization or task completion.

## Acceptance and limitations

040-A and 040-B have their content/structure implemented; 040-C has responsive evidence but lacks owner visual approval; 040-D has scoped quality evidence. All remain open pending final acceptance, and AMSAF-040 stays In progress. AMSAF-016 stays Done.

Only desktop Edge emulation was used in this iteration. Physical mobile, other browser engines, screen-reader/axe and formal performance audits were not run. No material visual concern has been accepted on the owner's behalf. No staging, commit, push, deployment or Graphify regeneration. Stop here; a later animation phase requires explicit owner approval.
