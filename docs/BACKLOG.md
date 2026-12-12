# AMSAF backlog

This is the source of truth for task status, dependencies, acceptance criteria, and completion evidence. The owner approved this restructuring on 2026-12-04. Existing IDs and historical evidence are preserved. Tasks are **Planned**, **In progress**, **Blocked**, or **Done**; reopened work returns to Planned until execution begins. **Superseded** marks a subtask that an approved decision replaced and that will not be executed.

## Current stage and execution order

Structural M1 is Done. Shared foundations are delivered. **The homepage Hero and Digital Presence have owner visual approval; AMSAF-016 and AMSAF-040 are Done.** The base UI does not constitute a finished visual implementation. Every other section and page needs its own final review. There is no immediate publication deadline.

| Phase | Task allocation | Exit gate |
| --- | --- | --- |
| Design | AMSAF-039 (Done), AMSAF-040 (Done), AMSAF-031 through AMSAF-038, AMSAF-041, AMSAF-045, AMSAF-048 | Individual content and visual approvals, homepage checkpoint, then global consolidation |
| Functionality | AMSAF-018, AMSAF-042, AMSAF-019, AMSAF-020 | Authorized, persistent content and media workflows |
| Quality Assurance | AMSAF-043, AMSAF-044, AMSAF-021 | Integrated version validated; no critical/high defects open |
| Publication | AMSAF-017, AMSAF-022 | Reproducible preview, deployment/rollback rehearsal, then explicit launch approval |

**AMSAF-040 completed (2026-12-08).** Final local QA and owner acceptance are recorded below. The next surface has not been selected; publication remains unauthorized.

Historical EPIC/M identifiers retain their meaning and links; the four phases above govern current execution. M1 Done means structural acceptance, not final visual acceptance. The previous November visual approvals remain evidence of the earlier baseline, not final acceptance of the current product.

## Independent interface acceptance

Every interface item records four separate outcomes: **structure**, **content**, **visual approval**, and **quality**. Passing tests or using approved tokens does not grant visual approval. Record owner, date, commit or working-tree version, route/section, viewports, interaction states, captures, checks, and any accepted limitations. Missing evidence leaves the item open.

Review each public surface at 320, 375, 768, 1024, 1280, and 1440 px as applicable; retain Hero regression samples at 820 and 912 px. Check reading order, contrast (4.5:1 normal text; 3:1 large text and required indicators), visible focus, applicable targets, no unintended horizontal overflow, and reduced motion where motion exists. No critical/high defects may remain open. Required product facts must be verified; optional material may be explicitly omitted.

## Completed structural history



## EPIC-01 — Structural Foundation (M1)

**Status.** Done. AMSAF-014 verified the local M1 structure on 2026-11-08. The preparation audit below records the inherited baseline. M1 uses static content in the existing Next.js app. Final visual identity, advanced animation and mascot behavior, production infrastructure and integrations, admin implementation, and deployment belong to later milestones.

The approved public route map is [documented in the architecture](ARCHITECTURE.md#approved-public-routes).

### A — Preparation

#### AMSAF-001 — Initialize project documentation

**Status.** Done. **Dependencies.** None.

**Acceptance and evidence.** Establish project scope and language conventions, six milestones and epics, the design and architecture baseline, contributor instructions, and the development log. Delivered in commit `802e40c`. The previous backlog used this ID for homepage work. That work is now AMSAF-010.

#### AMSAF-002 — Confirm the route and section inventory

**Status.** Done. The project owner approved the inventory on 2026-11-08.

**Dependencies.** AMSAF-001.

**Acceptance.** Use the approved route map to record section order, navigation destinations and anchors, and how the Landing Pages layout applies to the three other services. Confirm the contact page hierarchy and the common project detail structure, including how optional project content is presented. Decide the M1 treatment of the homepage preview and checklist and record any approved departure from the references. Use this inventory as the comparison checklist for page acceptance.

**Evidence.** Reviewed all six pages of the three committed design exports. The approved [M1 route acceptance checklist](DESIGN_SYSTEM.md#m1-route-acceptance-checklist) maps the eight route patterns to ordered sections and navigation destinations. It records service layout reuse, contact and project hierarchies, optional project sections, and approved departures from the references. Checked that all eight inventory route patterns match the architecture and that all seven documented anchor targets are defined. `git diff --check` passed. Publishable content and the WhatsApp destination are tracked in AMSAF-003. Rendered route and navigation checks are tracked in AMSAF-014.

#### AMSAF-003 — Confirm content and contact inputs

**Status.** Done.

**Dependencies.** AMSAF-001. Can run alongside AMSAF-002.

**Acceptance.** Record approved Brazilian Portuguese copy or content inputs for every public route and approved project, including each service's audience, standard scope and starting price, custom proposal and optional maintenance language, and the WhatsApp destination. Identify approved work, profile facts, unique project slugs, project links, technologies, decisions, verified results, images and alt text, or record an approved omission or fallback for each missing optional item. Keep any remaining required inputs explicitly blocked. Prototype placeholders, prices, sample brands, and claims are reference material.

**Evidence.** On 2026-11-08, recorded the approved implementation and maintenance prices, four service audiences and scopes, payment and maintenance terms, separate internal pricing assumptions, and open contract details in the [commercial offer](commercial-offer.md). Cross-checked the service routes against the approved route map and the scopes against the committed references and the owner's Commercial Websites clarification. Verified all eight price entries, documentation references, and whitespace. `git diff --check` passed.

**Additional evidence.** On 2026-11-08, the owner approved the commercial WhatsApp destination, Emilly Araújo Fotografia as the sole initial public project, provisional Brazilian Portuguese commercial copy, and omission of unavailable optional content. The [M1 public content inputs](DESIGN_SYSTEM.md#m1-public-content-inputs) record the destination, project title, summary and unique slug, verified profile facts, and omission policy.

**Case-study evidence.** The [Emilly Araújo Fotografia record](DESIGN_SYSTEM.md#emilly-araújo-fotografia) supplies the required title, summary, unique slug, and concise Brazilian Portuguese project detail based on its documented purpose as a photography portfolio. The owner approved omission of unavailable optional sections. Verified the record against the M1 project detail checklist and the initial publication decision. Outstanding proposal and contract details remain tracked separately in the commercial offer.

### B — Shared structure

#### AMSAF-004 — Establish public layouts and landmarks

**Status.** Done.

**Dependencies.** AMSAF-002.

**Acceptance.** Use the existing App Router layout and shell where they fit. Render one main landmark per page and distinct header/footer compositions for the home, service details, contact page, professional portfolio and project details as specified in the route inventory. Verify on the available scaffold that Brazilian Portuguese language metadata, keyboard focus, and the default indexing policy remain intact. Final link wiring is covered by AMSAF-012.

**Evidence.** On 2026-11-08, verified that all eight route layouts render one main landmark, a skip link, and the expected header and footer destinations using temporary server-rendered fixtures. Headless Edge at 320 px verified the production homepage's `pt-BR` document language, single main, visible first-Tab skip link, focus transfer to main on Enter, and no horizontal overflow. Verified `noindex, nofollow`, a disallow-all robots response, and an empty sitemap. Lint, production build, type check, the three SEO tests, and `git diff --check` passed. The default format check flagged existing CRLF checkout endings. Prettier passed with `--end-of-line auto`. The homepage uses its scaffold anchors until AMSAF-010. The other layouts are ready for their page tasks, with final link verification in AMSAF-012.

#### AMSAF-005 — Define static content contracts

**Status.** Done.

**Dependencies.** AMSAF-002.

**Acceptance.** Type-check one static service record per approved category, with unique route and label, summary, audience, base scope, approved starting-price field and contact reference. The homepage and detail pages can consume the same service records. Keep professional profile, experience, and project content separate from service records. Use typed project records with unique slugs, summary and detail content, technologies, decisions, and verified results when available. Use those records for both the portfolio listing and detail routes. Model only fields the approved pages consume and keep absent values explicit. Approved publishable values come from AMSAF-003.

**Evidence.** On 2026-11-08, checked the four ordered service routes, distinct labels, required copy, all eight approved BRL amounts, and the shared WhatsApp reference with a temporary Vitest fixture. Verified the sole approved project, its exact detail copy, and explicit empty collections for unavailable profile and project material. The three SEO tests, both content checks, lint, production build, standalone type check, Prettier with `--end-of-line auto`, and `git diff --check` passed. Page rendering and permanent structural tests remain in their respective tasks.

### C — Pages

#### AMSAF-006 — Build the Landing Pages detail route

**Status.** Done.

**Dependencies.** AMSAF-003, AMSAF-004, AMSAF-005.

**Acceptance.** Direct-load `/landing-pages` and verify the reference order and hierarchy. The page includes a service selector, introduction, intended audience, base scope, customization note, and starting-price and WhatsApp summary. The layout accommodates the home/services return and portfolio footer link. Verify copy and price against the Landing Pages record. Extract shared detail composition only where it fits the approved service pages.

**Evidence.** On 2026-11-08, direct-loaded `/landing-pages` in the local production build and checked the rendered page against the committed Landing Pages export and the approved M1 inventory. Verified selector order and current state, catalog copy and scope, the R$ 750,00 starting price, R$ 49,90 optional monthly maintenance, WhatsApp destination, and return and footer link targets. Headless Edge at 320 and 1280 px verified the summary placement, readable order, keyboard focus, and absence of horizontal overflow. Confirmed `pt-BR`, a single main landmark, and inherited `noindex, nofollow`. Lint, build, type check, SEO tests, Prettier with `--end-of-line auto`, and `git diff --check` passed. Destination availability for the other services, homepage anchor, and professional portfolio remains in their page tasks, with final navigation checks in AMSAF-012.

#### AMSAF-007 — Build the Portfolios service route

**Status.** Done.

**Dependencies.** AMSAF-006.

**Acceptance.** Direct-load `/portfolios`. Review the page against its approved section inventory and Portfolios record, including audience, base scope, customization, price, maintenance language where applicable, and contact. Verify that the service route and its content are distinct from `/portfolio`.

**Evidence.** On 2026-11-08, direct-loaded `/portfolios` in the production build. Verified the approved section order, audience, responsive gallery scope, customization note, R$ 1.090,00 starting price, R$ 79,90 optional monthly maintenance, WhatsApp destination, and selector current state. Headless Edge verified keyboard focus and summary placement without horizontal overflow at 320 and 1280 px. Confirmed `pt-BR` and inherited `noindex, nofollow`. The footer points to `/portfolio`, which remains a separate unpublished route under AMSAF-011. `/landing-pages` still returns 200. Build, type check, lint, SEO tests, Prettier with `--end-of-line auto`, and `git diff --check` passed.

#### AMSAF-008 — Build the Institutional Websites detail route

**Status.** Done.

**Dependencies.** AMSAF-006.

**Acceptance.** Direct-load `/institucionais`. Review the approved section inventory and service record for its own audience, base scope, customization, price, maintenance language where applicable, and contact.

**Evidence.** On 2026-11-08, direct-loaded `/institucionais` in the production build and verified the approved section order, institutional audience, internal-page and basic SEO scope, customization note, R$ 1.590,00 starting price, R$ 119,90 optional monthly maintenance, and WhatsApp destination. Headless Edge at 320 and 1280 px confirmed the selector state, keyboard focus, responsive summary placement, and absence of horizontal overflow. Confirmed `pt-BR`, inherited `noindex, nofollow`, and HTTP 200 for the two existing service pages. Build, type check, lint, SEO tests, Prettier with `--end-of-line auto`, and `git diff --check` passed. Complete navigation verification remains in AMSAF-012.

#### AMSAF-009 — Build the Commercial Websites detail route

**Status.** Done.

**Dependencies.** AMSAF-006.

**Acceptance.** Direct-load `/comerciais`. Review the approved section inventory and service record for its own audience, base scope, customization, price, maintenance language where applicable, and contact.

**Evidence.** On 2026-11-08, direct-loaded `/comerciais` in the production build and verified section order, selector state, the approved audience and catalog scope, the scope exclusions, customization, R$ 1.990,00 starting price, R$ 169,90 optional monthly maintenance, and WhatsApp destination. Confirmed HTTP 200 for the other three service pages and that the scope note appears only on `/comerciais`. Headless Edge verified keyboard focus, summary placement, and no horizontal overflow at 320 px with scrollbars hidden to simulate mobile and at 1280 px with desktop scrollbars. A 320 px desktop viewport with a reserved scrollbar exposes the scaffold's existing 320 px body minimum. Confirmed `pt-BR` and inherited `noindex, nofollow`. Build, type check, lint, SEO tests, Prettier with `--end-of-line auto`, and `git diff --check` passed.

**Overflow follow-up.** Removed the inherited `body` minimum width from the stylesheet imported by the root layout. In the production build, all four service routes passed at 320 and 1280 px both with a reserved vertical scrollbar and with no reserved gutter. At 320 px with a reserved scrollbar, document client and scroll widths both measured 305 px. Reapplying the old rule in the browser reproduced the 320 px scroll width on every service route. Desktop geometry matched with and without the old rule in both scrollbar conditions, and the summary stayed below the details at 320 px and beside them at 1280 px. Build, type check, lint, SEO tests, Prettier with `--end-of-line auto`, and `git diff --check` passed.

#### AMSAF-010 — Build the commercial homepage

**Status.** Done.

**Dependencies.** AMSAF-003, AMSAF-004, AMSAF-005. Can run alongside the service pages.

**Acceptance.** Direct-load `/` and verify the section inventory in order. Present all four service summaries with their shared base scopes and approved starting prices, customized proposals, and optional maintenance. Verify that selected work and the developer introduction use approved content and that the layout accommodates the service, portfolio, and WhatsApp actions. Follow the agreed M1 treatment for the preview and checklist.

**Evidence.** On 2026-11-08, direct-loaded `/` in the production build and checked the approved section order, illustrative preview, static checklist, sole approved project, and verified developer introduction. Headless Edge at 320 and 1280 px verified visible keyboard focus, skip-link focus transfer, hero anchor navigation, and absence of horizontal overflow. Confirmed all four service routes returned HTTP 200 and matched the homepage's base scopes and eight approved prices. Verified the portfolio, contact guidance, and WhatsApp link targets, `pt-BR`, inherited `noindex, nofollow`, disallow-all robots, and an empty sitemap. Build, type check, lint, three SEO tests, Prettier with `--end-of-line auto`, and `git diff --check` passed. Portfolio, contact, and project detail pages remain in their respective tasks. Complete navigation is tracked in AMSAF-012.

#### AMSAF-011 — Build the professional portfolio

**Status.** Done.

**Dependencies.** AMSAF-003, AMSAF-004, AMSAF-005. Can run alongside the homepage and service pages.

**Acceptance.** Direct-load `/portfolio` and verify the professional introduction, skills, experience and education, software projects, and return to commercial services in the approved order. Verify Brazilian Portuguese headings, approved profile content, and verified projects. Keep the commercial service catalog on the commercial routes.

**Evidence.** On 2026-11-08, direct-loaded `/portfolio` in the production build at 320 and 1280 px. Verified the approved order, Brazilian Portuguese headings and metadata, verified introduction, and Emilly Araújo Fotografia as the sole project. The skills and experience and education sections show an availability note until verified entries are available. Confirmed visible keyboard focus, skip-link focus transfer, section anchor navigation, no horizontal overflow, and navigation to the commercial services and back. Direct-loaded the separate `/portfolios` service and confirmed its distinct heading. Verified the project link target by slug. The target returns 404 until AMSAF-024 implements project details, with complete navigation verification in AMSAF-012. Confirmed `noindex, nofollow`, disallow-all robots, and an empty sitemap. Build, type check, lint, three SEO tests, Prettier with `--end-of-line auto`, and `git diff --check` passed.

#### AMSAF-023 — Build the contact page

**Status.** Done.

**Dependencies.** AMSAF-003, AMSAF-004. Can run alongside the service and portfolio pages.

**Acceptance.** Direct-load `/contato` and verify the approved Brazilian Portuguese heading, contact guidance, and primary WhatsApp link using the approved destination. The page has no contact form. Verify keyboard access to the contact action and shared navigation.

**Evidence.** On 2026-11-08, direct-loaded `/contato` in the production build and verified the Brazilian Portuguese heading and guidance, a single primary contact action in the main content, and absence of a contact form. Headless Edge at 320 and 1280 px verified visible keyboard focus, skip-link focus transfer, navigation to the approved WhatsApp URL using an intercepted request, shared header and footer destinations, and no horizontal overflow. Verified keyboard navigation to the homepage services anchor and the homepage link back to `/contato`. Confirmed `pt-BR`, `noindex, nofollow`, disallow-all robots, and an empty sitemap. Build, type check, lint, three SEO tests, Prettier with `--end-of-line auto`, and `git diff --check` passed.

#### AMSAF-024 — Build the dynamic project detail pages

**Status.** Done.

**Dependencies.** AMSAF-003, AMSAF-004, AMSAF-005. Can run alongside AMSAF-011.

**Acceptance.** Direct-load each approved `/portfolio/projetos/[slug]` URL using one shared detail structure and its matching project record. Verify project-specific content, technologies, decisions, and verified results where available. Omit missing optional sections according to the approved inventory. An unknown slug returns a 404. The structure accommodates a return link to `/portfolio`.

**Evidence.** On 2026-11-08, direct-loaded the prerendered Emilly Araújo Fotografia detail at `/portfolio/projetos/emilly-araujo-fotografia` and verified its approved title, summary, case description, metadata, and omitted optional sections and images. Headless Edge at 320 and 1280 px verified visible keyboard focus, skip-link focus transfer, return to `/portfolio#projetos`, navigation back to the detail from the listing, and no horizontal overflow. An unknown slug and a case-mismatched slug returned HTTP 404. Confirmed `pt-BR`, `noindex, nofollow`, disallow-all robots, and an empty sitemap. Build, type check, lint, three SEO tests, Prettier with `--end-of-line auto`, and `git diff --check` passed.

### D — Validation

#### AMSAF-012 — Wire public navigation and contact

**Status.** Done.

**Dependencies.** AMSAF-006 through AMSAF-011, AMSAF-023, AMSAF-024.

**Acceptance.** Verify the home links to all four services and the professional portfolio, `/contato` is reachable through approved public navigation, and listed projects open their own detail URLs and link back to `/portfolio`. Verify the service selector and return-to-services links from every service page, the portfolio's link back to services, and approved header and footer links. Confirm that section links work from their source routes and the service selector identifies the current page. Check that WhatsApp actions resolve to the approved destination and that all internal targets exist.

**Evidence.** On 2026-11-08, all eight public pages returned HTTP 200 in the production build. At both 320 and 1280 px, headless Edge followed 67 internal links and verified 12 WhatsApp navigation requests to the approved URL through interception. Checked header, footer, and main content destinations, fragment visibility, the active service on every selector transition, the homepage link to `/contato`, and both project listings and the detail return links. Confirmed an unknown project slug returned HTTP 404 and the indexing policy remained disabled. Build, type check, lint, three SEO tests, Prettier with `--end-of-line auto`, and `git diff --check` passed.

#### AMSAF-013 — Add automated structural checks

**Status.** Done.

**Dependencies.** AMSAF-012.

**Acceptance.** Using existing Vitest tooling, verify four distinct service paths, separation from `/portfolio`, consistency between service records and configured links, unique project slugs, and known and unknown slug lookup. Keep inherited SEO tests passing. Run lint, production build, type check, and tests, and attach command results. Check rendered routes separately in AMSAF-014 because the existing Vitest suite runs in Node.

**Evidence.** On 2026-11-08, added five checks in [public-structure.test.ts](../frontend/tests/public-structure.test.ts). They verify the four approved service paths in order, exclusion of `/portfolio`, consistency with the configured WhatsApp link, unique project slugs, matching detail URLs and records for known slugs, and an undefined result for an unknown slug. Rendered route validation remains in AMSAF-014.

| Command | Result |
| --- | --- |
| `npm run lint` | Passed (exit 0). |
| `npm run build` | Passed (exit 0). Prerendered the eight public pages, including the approved project detail. |
| `npm run typecheck` | Passed (exit 0), after the build generated route types. |
| `npm test` | Passed (exit 0). Two suites, eight tests, including the three inherited SEO tests. |
| `npm run format:check -- --end-of-line auto` | Passed (exit 0). |
| `git diff --check` | Passed (exit 0). |

#### AMSAF-014 — Verify the complete M1 structure

**Status.** Done.

**Dependencies.** AMSAF-013.

**Acceptance.** Record a local production-build smoke check covering direct entry and navigation on every fixed public route and every approved project URL, plus a 404 for an unknown project slug, including section links, the service selector, portfolio return, and WhatsApp. At 320px and a representative desktop width, verify legible content order, visible keyboard focus, usable navigation, and absence of unintended horizontal overflow. Compare headings and sections with the approved inventory and check content consistency across routes, including approved prices and scope, Brazilian Portuguese, and the absence of contact forms, artificial scarcity, manipulative sales tactics, and unsupported claims. Verify robots and sitemap remain in the inherited non-indexing state. Record evidence and outstanding defects before closing M1.

**Evidence.** On 2026-11-08, a fresh local production build returned HTTP 200 for `/`, all four service pages, `/contato`, `/portfolio`, and `/portfolio/projetos/emilly-araujo-fotografia`. At 320 and 1280 px, headless Edge followed 67 internal links and intercepted 12 WhatsApp navigations to the approved destination at each width. Verified section destinations, current-service indicators, project return, visible keyboard focus, skip-link focus transfer, responsive summary placement, and no horizontal overflow with or without a reserved scrollbar gutter.

Reviewed rendered headings, screenshots, and copy against the approved inventory and content. Confirmed the static preview and checklist, all four base scopes and eight approved prices, custom proposals and optional maintenance, verified profile and project content, and Brazilian Portuguese. The review found no contact forms, artificial scarcity, manipulative sales tactics, or unsupported claims. All eight pages retained `noindex, nofollow`. Robots disallowed all crawling and the sitemap was empty.

**Defects and closeout.** Replaced the English framework fallback with a Brazilian Portuguese 404 and verified HTTP 404, `noindex`, and keyboard return to the homepage for an unknown project slug. No outstanding M1 defects were found in this smoke check. Skills, experience, and education entries still require verified content, consistent with the approved M1 omission. Build, standalone type check, lint, all eight Vitest tests, Prettier with `--end-of-line auto`, and `git diff --check` passed.

### Preparation audit and open decisions

| Classification | Foundation evidence and opportunity                                                                                                                                                                                                                                                                                                                                                 |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Reusable       | App Router root layout, `pt-BR` document language, semantic landmarks, typed link and image references, static configuration pattern, centralized SEO policy and its robots/sitemap helpers, existing build/lint/type-check scripts and Vitest.                                                                                                                                     |
| Adaptable      | `SiteShell` uses one global navigation and footer, while the references show different public navigation contexts. `Hero` renders title, copy and actions but no preview or media. `ContentSection` supports a heading and description. `Gallery` hardcodes demo headings, and `Card` requires an image. Adapt only where the approved content fits. Demo SVGs are scaffold assets. |
| Missing        | Service, contact, portfolio and project detail routes, a service selector and detail/price composition, homepage service summaries and process steps, and professional skills and experience/project rows. Prefer route-local markup for one-off sections and share composition when multiple approved pages need it.                                                               |

- At the start of M1, the repository served the scaffold at `/` alongside robots and sitemap. The inherited tests covered SEO defaults.
- The approved [M1 route acceptance checklist](DESIGN_SYSTEM.md#m1-route-acceptance-checklist) defines one service hierarchy, contact and project detail structures, and static treatment of the homepage preview and checklist. Final visual tokens, mascot behavior, and advanced motion remain outside M1.
- Review cross-route anchors and shared data ownership before enabling public navigation. A single globally configured shell or copied service data could produce incorrect links and inconsistent prices.
- Approved content, pricing, and the WhatsApp destination gate page acceptance. Keep M1 local and non-indexable. [Cloudflare, authentication, persistent content and image management](ARCHITECTURE.md#technical-risks-and-validation-gates) remain later validation gates.


## Phase 1 — Design

## EPIC-02 — Visual Identity (M2)

**Status.** In progress. The current visual tasks AMSAF-031 through AMSAF-038 were reopened on 2026-12-04 following owner approval; AMSAF-033 was completed on 2026-12-11. Historical approvals below are retained with their original scope and dates. Approved identity and shared foundations remain valid; complete page compositions still require individual acceptance.

### Completed foundations and historical implementation


#### AMSAF-025 — Explore typography

**Status.** Done.

**Dependencies.** AMSAF-014.

**Acceptance.** Compare at least two new family combinations for display, body/interface, and monospace roles using existing Brazilian Portuguese hero, service price, and portfolio samples. Record mobile and desktop specimens, diacritics, available weights, license and loading considerations, and a proposed fallback stack. Present candidates for approval in AMSAF-015.

**Evidence.** On 2026-11-08, the [typography exploration](m2-typography-exploration.md) compared three OFL 1.1 systems. They are Geist with Geist Mono, Bricolage Grotesque with Instrument Sans and JetBrains Mono, and Schibsted Grotesk with IBM Plex Mono. A standalone [specimen page](specimens/typography.html) sets the approved hero and actions, Landing Pages card and prices, professional introduction, availability note, and project row on the reference dark palette. Headless Edge recorded screenshots at 1280 and 375 px, confirmed all candidate faces loaded, and found no horizontal overflow at 1280, 375, or 320 px. Every specimen text pairing measured at least 4.74:1.

The record covers Portuguese diacritics, available weights and axes from the installed Next.js font data, and licences verified against the Google Fonts repository. It reports measured Latin WOFF2 payloads of 51.3, 109.3, and 74.6 KiB, the `next/font` loading approach, and proposed fallback stacks. It found two constraints. No served subset includes the reference's arrows, so they need SVG icons. Schibsted Grotesk's tabular figures widen price separators. It recommends System A, with System B as the alternative. The specimens are not imported by the application, and the public routes are unchanged. `git diff --check` passed. AMSAF-015 records the owner’s selection of System B.


#### AMSAF-015 — Approve visual specifications

**Status.** Done.

**Dependencies.** AMSAF-025.

**Acceptance.** Record owner approval in the design system for type families, roles and scale, dark neutral and blue color roles, spacing and width, responsive layout, and shared component variants and states. Include tested text, control, and focus color pairings. Track open decisions with their affected scope. Treat sampled values and estimates from the audit as reference evidence.

**Evidence.** On 2026-11-08, the owner approved the items now recorded in the [M2 approved visual specification](DESIGN_SYSTEM.md#m2-approved-visual-specification):

- Bricolage Grotesque, Instrument Sans, and JetBrains Mono.
- A dark theme on every route, with `#0D0D0D`, `#141416`, `#F4F5F1`, and the `#3973FF` accent.
- The `amsaf.` wordmark, restrained geometric radii, a spacious hero with compact cards, and the editorial portfolio.
- Compact expandable mobile navigation, SVG icons, and local font hosting.

The specification covers each acceptance item:

- **Type.** Font files, axes, payloads, preload rules, fallback stacks, and 15 responsive type tokens.
- **Color.** 19 color tokens.
- **Space and layout.** Spacing and width tokens, radii, and responsive rules for each M1 pattern, including which headers use the mobile disclosure.
- **Components.** Variants and states for buttons, links, navigation, the selector, cards, rows, tags, the menu button, and the skip link.
- **Tokens.** An implementation-ready Tailwind token block.

**Contrast testing.** Every text, control, and focus pairing was calculated with the WCAG 2.2 formula. Text pairings measure at least 4.59:1, control boundaries at least 3.27:1, and the focus ring at least 4.44:1. The tests found that the approved accent measures 4.44:1 on surfaces. The specification therefore adds `accent-text` (`#6E98FF`, at least 6.28:1) for small accent text. It also keeps the pressed contact fill lighter than rest, because a darker fill drops dark labels to 3.91:1.

**Reference values and open decisions.** The audit's sampled colors and pill buttons were treated as reference only and are superseded where they differ. Six open decisions are tracked with their affected tasks. Documentation links resolved and `git diff --check` passed. The standalone specimen reproduces the desktop and mobile views from AMSAF-025. No application files changed.


#### AMSAF-026 — Apply the approved visual foundations

**Status.** Done. The project owner visually approved the implementation within the task scope on 2026-11-08.

**Dependencies.** AMSAF-015.

**Acceptance.** Reuse the root layout and global Tailwind/CSS styling to apply the approved typography, dark surfaces, text and accent roles, responsive widths and spacing, and visible focus. Verify those styles on commercial, professional, and fallback pages, with a readable font fallback and the same dark presentation under light and dark system preferences.

**Evidence.** The root layout loads the three approved Latin WOFF2 files locally, with two preloads and JetBrains Mono available on demand. Shared styles and existing components apply the approved palette, typography, spacing, container gutters, focus outline, and interactive target sizes. Lint, typecheck, all eight tests, and the production build passed. Production Edge checks covered all eight public pages and both unknown URL cases at 320, 375, and 1280 px. They verified HTTP status, dark presentation under both system preferences, heading and main landmarks, target sizes, keyboard focus and skip links where present, service selector state and summary placement, and horizontal overflow. A separate check verified the homepage action's rest, hover, and pressed states and anchor navigation. Blocking the font downloads left the homepage, portfolio, and 404 readable at 320 px. Axe reported zero violations in the checked WCAG A/AA rules at 320 and 1280 px.

**Review scope.** The process step labels retain their existing size in the approved body font. The display title size exceeded the current five-column layout for “Desenvolvimento” at 1280 px. AMSAF-032 owns the process hierarchy. The wordmark, mobile disclosure, page compositions, action variants, and 404 shell have separate implementation tasks.


#### AMSAF-027 — Refine the wordmark and responsive header

**Status.** Done. The project owner visually approved the shared wordmark, responsive navigation, accessible disclosure and focus behavior, and single-row service and project headers on 2026-11-08. The approval confirms the existing navigation destinations and M1 behavior. No visual corrections were requested.

**Dependencies.** AMSAF-026.

**Acceptance.** Adapt `SiteShell` and its route compositions to display the lowercase `amsaf.` wordmark with a blue dot. Preserve brand destinations, distinct commercial and professional navigation, and each existing action. At desktop widths verify the brand, links and actions fit in the approved hierarchy. At mobile widths verify a compact collapsed header and a disclosure that exposes every applicable link and action. Check the Portuguese accessible name, exposed expanded state, hidden links out of tab order, and operation by keyboard and touch. Verify usable targets and visible focus at 320 px.

**Implementation.** Reused the shared shell, route link data, local display font, design tokens, and global focus style. Commercial and portfolio headers share one responsive navigation rendered by a small client disclosure. Service and project headers render a server-side return link alongside the shared wordmark.

**Evidence.** On 2026-11-08, headless Microsoft Edge 157 checked all four header compositions in the production build at 320, 375, 1024, and 1280 px. Verified wordmark text, color, typography, accessible names, destinations, row heights, visible focus, and no horizontal overflow. At 320 and 375 px, checked touch taps, keyboard tab order, the collapsed accessibility tree, the trigger's expanded state and panel reference, Escape focus return, and closing on link activation. Measured 44 px controls and at least 48 px disclosure rows. The M1 regression pass at 320 and 1280 px verified all eight routes, 67 internal navigations and 12 intercepted WhatsApp navigations per width, and the localized 404 and indexing policy.

**Checks.** Lint, typecheck, eight automated tests, production build, `git diff --check`, and Prettier with `--end-of-line auto` passed. The default Prettier command flags existing CRLF files in this Windows checkout.

**Visual review.** From `frontend/`, run `npm run build` and `npm run start`. In Edge, use responsive widths 320, 375, 1024, and 1280 px on `/`, `/portfolio`, `/landing-pages`, and `/portfolio/projetos/emilly-araujo-fotografia`. Review both disclosure states on the first two routes below 1024 px.


#### AMSAF-028 — Refine shared footers

**Status.** Done. The project owner visually approved the commercial and professional footers on desktop and mobile on 2026-11-08.

**Dependencies.** AMSAF-026.

**Acceptance.** Verify the approved brand treatment and existing route-specific footer links in the commercial, service, profile, and project compositions. Verify desktop alignment, narrow-width wrapping, and visible link and focus states. Use approved identity content.

**Implementation.** Reused the approved linked wordmark and the existing footer surface, border, and padding in `SiteShell`. The wordmark sits above the wrapping navigation below 768 px and aligns with the navigation in a single row from 768 px. Existing route layouts supply the brand destination and navigation links for each composition. Footer links reuse the navigation typography, color tokens, and global focus outline.

**Evidence.** On 2026-11-08, headless Microsoft Edge 157 checked all eight public routes in the production build at 320, 375, 1024, and 1280 px, plus 767 and 768 px for the layout transition. Verified all four footer compositions, commercial link wrapping at 320 px, aligned gutters, and no horizontal overflow with a reserved scrollbar gutter. Verified accessible names, Tab order, Enter activation, destination fragments, hover styles, and link heights of at least 24 px. On the footer surface, navigation text measured 6.89:1 at rest and 16.80:1 on hover, and the blue dot and 2 px focus outline measured 4.44:1. The approved header checks passed at the four requested widths.

**Checks.** Lint, typecheck, eight automated tests, production build, `git diff --check`, and Prettier with `--end-of-line auto` passed. Default Prettier reported existing Windows checkout line endings.

**M1 regression.** At both 320 and 1280 px, Edge verified all eight routes, followed 75 internal links, and intercepted 12 WhatsApp navigations to the approved destination. The main content text matched the AMSAF-027 baseline on all eight routes. The localized 404 and indexing checks passed.

**Visual review.** From `frontend/`, run `npm run build` and `npm run start`. In Edge responsive mode at 320, 375, 1024, and 1280 px, open `/`, `/portfolio`, `/landing-pages`, and `/portfolio/projetos/emilly-araujo-fotografia` at `http://localhost:3000`. Scroll to the footer, then Tab through the wordmark and links to check order and focus.


#### AMSAF-029 — Define shared action and section treatments

**Status.** Done. The project owner visually approved the shared action and section treatments on 2026-11-08.

**Dependencies.** AMSAF-026.

**Acceptance.** Adapt the existing hero and section components where they fit. Demonstrate distinct filled contact, primary, and secondary action treatments and approved hover, focus, and active states. Verify the approved section heading, optional monospace label, and wide-screen split heading treatment collapse in reading order. Use existing copy or separately approved labels.

**Implementation.** `ActionLink` reuses the approved action target, color, and focus tokens. The homepage hero demonstrates the primary and secondary variants, and the homepage invitation and `/contato` demonstrate the contact variant with the generic chat icon. `ContentSection` supports an optional monospace label and an opt-in split. The services heading uses the 5/12 and 7/12 split from 1024 px and stacks above its introduction below that width. Numbered section labels remain pending copy approval, and the existing offer and service summary treatments are reserved for their page tasks.

**Evidence.** On 2026-11-08, headless Edge 157 verified rest, hover, pressed, and keyboard focus states, 44 × 44 px minimum targets, activation of the homepage anchors and intercepted WhatsApp destination, split heading alignment and reading order, and absence of horizontal overflow at 320, 375, 1023, 1024, and 1280 px. A static render check verified the optional label's typography classes and DOM order, omission without a label, and fallback without an introduction. Lint, typecheck, eight automated tests, production build, Prettier with `--end-of-line auto`, and `git diff --check` passed.

**Visual review.** From `frontend/`, run `npm run build` and `npm run start`. In Edge, open `/` and `/contato` at `http://localhost:3000`. Compare the hero actions and the services heading at 320 and 1280 px. Tab through the actions to review their focus outlines.

**M1 regression.** At 320 and 1280 px, all eight public routes passed checks for content, link destinations, focus, and horizontal overflow. Main content text matched the AMSAF-028 baseline byte for byte. The localized 404 and disabled indexing checks passed.


#### AMSAF-030 — Refine the homepage hero, preview, and checklist

**Status.** Done (historical implementation). **2026-12-04 scope note.** The former Hero and preview were superseded by AMSAF-016; this task does not approve the current checklist. Its remaining final review is AMSAF-040. **Historical status.** Done. The project owner approved the corrected desktop and mobile captures on 2026-11-08.

**Dependencies.** AMSAF-029.

**Acceptance.** Verify primary and secondary hero hierarchy and destinations, a clearly illustrative static browser-style preview with caption, and static checklist rows. Verify the wide composition and narrow stacking in the M1 order. Any highlighted word must work with the approved heading copy.

**Implementation.** Reused `Hero` and its primary and secondary actions for `#servicos` and `#trabalhos`. Only “seu trabalho” uses the approved blue accent. The static preview uses an independent warm palette for the mock site within the dark browser frame and keeps the existing caption. An opt-in `ContentSection` layout places the five static rows beside the digital presence introduction at 1024 px and above and below it at narrower widths.

**Evidence.** Edge 157 verified the exact heading and blue phrase, independent preview colors, static semantics, section order, action hierarchy, responsive layout, lack of horizontal overflow, and keyboard focus and activation of both hero links at 320, 375, 1023, 1024, and 1280 px. The hero accent measures 4.69:1 against the page and both mock text colors exceed 5.7:1 against cream. The owner approved the 1280 and 375 px captures. All eight public routes passed the M1 smoke checks at 320 and 1280 px, including link destinations, localized 404, and disabled indexing. Build, typecheck, lint, eight automated tests, Prettier with `--end-of-line auto`, and `git diff --check` passed. The default Windows format check flags existing line endings.


### AMSAF-039 — Establish Impeccable context and independent acceptance

**Status.** Done (2026-12-04). **Dependencies.** Owner-approved restructuring; AMSAF-015 and AMSAF-026 through AMSAF-029.

**Acceptance.** Use installed Impeccable init/document workflows to capture confirmed product facts in root PRODUCT.md (product schema 1), existing visual tokens and components in root DESIGN.md (canonical headings/frontmatter), and its schema-2 sidecar. Define precedence and a per-surface workflow without inventing identity or approving unfinished UI. Verify that the installed loader resolves both records from the application. Record genuine open decisions without inventing answers. Prepare AMSAF-040 without implementation.

**Implementation.** Context is transcribed from the owner-approved reassessment, README, commercial offer, design system, current tokens/components, and Hero handoff. The owner's explicit approval supplies the confirmed product round; no product or identity choices are reopened. No creative metaphor or synthetic color ramp is introduced. Optional new-surface buildPath remains unset pending an explicit preference; Live injection and account configuration are outside this documentation-only execution.

**Completion evidence (2026-12-04).** Installed Impeccable 4.13.2 `context --target frontend` resolved root PRODUCT.md and DESIGN.md with platform web and loaded their product/visual content. `design-lookup --target frontend accent` returned actual frontmatter colors, component mappings and the schema-2 sidecar excerpts. `doctor --json --target frontend` found no missing/schema/context-path errors; its sole finding was design-md-sprawl (context uses a section map for this detailed file), which does not block recognition or loading. PRODUCT.md uses product-schema 1; DESIGN.md uses the eight canonical sections and only extracted visual primitives. FRONTEND_WORKFLOW.md defines precedence, per-surface workflow and acceptance. AMSAF-040.md records the current implementation, copy, requirements, dependencies and open composition without implementing it.

**Checks and boundaries.** New context/workflow/preparation files pass scoped Prettier. Documentation integrity checks verified all 45 unique task IDs, preserved original M1 and historical evidence, independent subtask records, current phase allocation and local file destinations. All 84 tracked frontend files remain byte-identical, with no new frontend changes; whitespace validation passed. No application build/browser QA is claimed for this documentation-only task. No unresolved product/design decision blocks the context record. Optional buildPath remains deliberately unset; Live/source instrumentation and new creative language are deferred, not prerequisites for completion. No deployment, Graphify regeneration, staging, commit or push occurred.

### AMSAF-040 — Review digital presence and arguments

**Final closure (2026-12-08).** The owner approved the final mobile motion and shared diffused lighting, then authorized final QA and closure. The current complete suite passed once: 51 serial Edge browser cases, eight unit tests, lint, TypeScript and production build; no retries, skips, new screenshots/videos or application redesign. Existing visual evidence was reused, including all eight widths. A/B/C/D are accepted for this section; physical-device, other-engine, real assistive-technology and sustained performance checks remain documented global/platform follow-ups, not verified claims. See [final QA and limitations](AMSAF-040-FINAL-QA.md). No section blocker was found. No push or deployment is authorized.

**Focused mobile refinement (2026-12-07; visually approved; scoped local commit authorized).** Approved R02 is committed as `e51e228fbf8ff33d8011693cd13097ae4bd8f373`. The owner approved the mobile card/peek entrance, sequential whole-bar and counter reveals with overlapping 420ms fades, and backward-only indicator spatial mirror. Existing forward animation, native navigation and static composition remain preserved. Five initial focused mobile cases and eight unit tests passed with lint/type/build; sequential controls passed two focused cases and the final softer timing passed its entrance/navigation case again. No full E2E matrix or new captures were generated for the timing revisions. See [approved mobile refinement and verification limits](AMSAF-040-MOBILE-REFINEMENT.md). Keep In progress until final QA. The owner authorized its scoped local commit; no push, deployment or closure.

**Status.** Done (2026-12-08; owner-approved implementation and final local QA complete; platform limitations recorded). **Dependencies.** AMSAF-039 (context/workflow), AMSAF-015/026/029 (approved foundations). AMSAF-016 is a completed regression reference, not work to reopen.

**Motion Revision 02 (2026-12-07; manually reviewed and visually approved).** The owner rejected the restrained first pass after ordinary-browsing review, despite its passing technical checks. The new scope authorizes perceptible progressive heading revelation, a distinct blue-word resolution, coordinated 200ms card progression, stronger stationary hover and recognizable native-carousel indicator feedback. Existing static design, content, Hero and carousel remain approved. Ordinary vertical wheel scrolling must not cancel the chapter; actual carousel engagement still wins. See [Revision 02 implementation and real-time evidence](AMSAF-040-MOTION-R02.md). Keep In progress until final QA. Its scoped local commit `feat(home): animate digital presence section` is authorized; no further motion refinement, push, deployment or closure. Final evidence includes 44 distinct Edge browser cases across the final runs, eight unit tests, lint/type/build/format/whitespace checks, eight pixel-identical resting compositions, complete unpaused recordings and an independent Impeccable motion-quality verdict scoped to owner review. Variable frame pacing, physical devices and other engines remain limitations; no smoothness certification is implied. Explicit owner visual approval is now recorded.

**First motion iteration (2026-12-07; subsequently rejected for imperceptibility).** The owner authorized scoped heading/paragraph entrances, brief token-based blue emphasis, desktop reading-order card entrances, tablet pairs, stationary fine-pointer border feedback and mobile indicator color transitions over approved commits `cdb702e` / `7265ba1`. The local installer reuses the carousel boundary and Hero easing; no new dependency, hidden default, mobile card entrance or Hero edit. See [motion implementation and verification](AMSAF-040-MOTION.md). Keep In progress; motion approval and final QA remain pending. No staging, commit, push, deployment or closure is authorized. Earlier motion deferrals below are historical and superseded only for this requested scope.

**Current implementation and task packet.** The latest owner request (2026-12-07) approves the Exploration 4 concept, exact marketing copy and four-card structure. It supersedes the earlier five-item list, dividers and convergence experiments. See [current static card review](AMSAF-040-CARDS.md) and the [selected PDF](references/AMSAF-040-exploration-4.pdf). The homepage composes a route-local DigitalPresence server component with scoped CSS: centered introduction, four equal-height desktop cards, 2x2 tablet grid, proportional native horizontal mobile track with an initial segmented indicator/counter. Hero and unrelated sections remain unchanged.

**Independent acceptance.**

- [x] 040-A: Presence introduction uses the newly approved exact heading and introduction, centered hierarchy, section ID, and place after the unchanged approved Hero.
- [x] 040-B: Four argument cards preserve the exact approved titles/descriptions, semantic list/H3 structure, restrained non-clickable appearance and approved responsive composition. This explicitly replaces the historical five-item checklist criterion.
- [x] 040-C: Capture all eight established widths, verify equal card heights, font loading, native mobile scrolling/next-card peek, no page overflow and Hero transition; obtain explicit owner acceptance of the rendered implementation.
- [x] 040-D: Apply the shared interface acceptance matrix, inspect the transition from Hero and into services, and verify Hero, navigation, section order, and indexing regressions.

**Scope/blockers.** No blocking section issue remains. Static, carousel, R02, mobile refinement and shared-light implementation are approved and committed through `6774ba1`. Final local QA and scope-specific acceptance are complete. Other engines, physical devices, real assistive technology and sustained GPU/frame pacing remain outside this local closure and are recorded in the final report. Earlier stage restrictions below are historical; this closure does not approve unrelated sections or publication.

**Authorized mobile functional iteration (2026-12-07).** The owner requested native carousel alignment, bidirectional scrolling/keyboard access, synchronized segments/counter, resize/orientation support, reduced motion and accessible position feedback. Implemented a narrow track-only client boundary with server-rendered card children and no new dependency. The prior static-only interaction restriction is superseded for this scope. Twenty Edge browser tests, eight unit tests, lint/build/typecheck and scoped formatting passed. All eight initial section captures are pixel-identical to the approved static baseline; source hashes preserve the Hero and unrelated code. See [functional verification](AMSAF-040-CAROUSEL.md). Keep AMSAF-040 In progress. The owner subsequently approved this functional iteration and authorized its scoped local commit. Entrance/scroll animation work, push and deployment remain unauthorized.

**Final copy and authorized static commit (2026-12-07).** The final third/fourth headings are “Mostre seu valor.” and “Gere oportunidades.”, following the owner's explicit resolution of the single-line width conflict. All descriptions and the approved blue accent remain unchanged. Eight viewport captures and desktop single-line/alignment assertions are included in the current [implementation record](AMSAF-040-CARDS.md). The owner authorized a local Conventional Commit for the complete static implementation, tests and documentation only. Keep AMSAF-040 In progress for synchronization, animations and final QA; no push or deployment.

**Final accent and static approval (2026-12-07).** Owner-approved static composition; only “percebida.” uses the existing `text-accent` token. Eight before/after viewport comparisons and updated screenshots confirm unchanged wrapping, heading/card dimensions and typography, no page overflow, and 4.69:1 accent/canvas contrast. Scoped Prettier/ESLint and whitespace checks passed. Hero and unrelated source files are byte-identical to the adjustment baseline. See the [final adjustment record](AMSAF-040-CARDS.md#final-accent-adjustment-and-owner-approval---2026-12-07). No carousel synchronization, animation or deployment.

**Exploration 4 implementation (2026-12-07).** Evidence, deviations, local adjustments and remaining work are in [AMSAF-040-CARDS.md](AMSAF-040-CARDS.md). Eight widths and 13 final captures were inspected; initial 15 Edge E2E tests (including Hero), final 12 presence tests, three corrected integration-capture checks, lint/build/typecheck and eight unit tests passed. Independent Impeccable review returned ship for owner review only. No global token or Hero changes. Preserve earlier captures and reviews as historical evidence only.

**Historical list iteration (2026-12-07; superseded by Exploration 4).** The new owner instruction supersedes the previous experimental convergence direction and its production-edit restriction for this scoped homepage implementation. Preserve the prior prototype as historical evidence only. Current decisions, screenshots and validation are in [AMSAF-040-STATIC.md](AMSAF-040-STATIC.md).

**Historical prototype authorization and evidence (2026-12-04; superseded on 2026-12-07).** The owner rejected Editorial Convergence and approved original desktop Direction 02 / mobile Direction 01 for an isolated browser prototype. `/experimentos/presenca-digital` reuses the current homepage layout and server composition, replacing only this section inside the experiment. Production `/`, Hero and adjacent components are not edited. One five-item semantic list supports a wide-screen convergence map and narrow-screen editorial passages. Container width, not a device label, selects the map. The [review record](AMSAF-040-PROTOTYPE.md) documents captures, motion, checks and limitations. No final visual approval, production replacement, commit, push or deployment is authorized. All four acceptance subtasks remain open.

### Reopened visual work


#### AMSAF-031 — Refine homepage offers and maintenance

**Status.** Planned (reopened 2026-12-04 by owner approval).

**Dependencies.** AMSAF-039; approved commercial offer and shared foundations.

**Current acceptance.** 031-A service comparison/cards, with independent owner visual approval; preserve all four scopes, proposal context, details links and WhatsApp. The homepage Services section shows no prices.

**2026-12-11 scope decision.** The owner approved keeping prices off the homepage Services section and publishing no maintenance amount. 031-B, the optional maintenance panel with monthly prices, is superseded and will not be implemented.

**Independent tracking.** AMSAF-031-A is Planned, with structure implemented, content pending final review, visual approval pending, and current quality evidence pending. Record its acceptance using the [acceptance matrix](FRONTEND_WORKFLOW.md#acceptance-record); the parent remains open until 031-A is accepted.

**Reopening reason.** Earlier implementation and November visual approvals are retained below as historical evidence. They do not constitute final approval of the current product.

| Subtask | Surface | Status | Final content / visual / quality |
| --- | --- | --- | --- |
| AMSAF-031-A | Service cards and comparison | Planned | Pending / Pending / Pending |
| AMSAF-031-B | Optional maintenance | Superseded (2026-12-11) | Not applicable |

##### Historical delivery and evidence
**Historical status.** Done. The project owner approved the desktop and mobile captures on 2026-11-09.

**Historical dependencies.** AMSAF-029.

**Historical acceptance.** Verify all four service cards show the catalog scope, approved starting price, custom proposal context, optional maintenance price and terms, and distinct details and WhatsApp actions. Review numbering, scope rows, price separation and action wrapping on desktop and mobile. Any separate maintenance treatment must keep each monthly price clearly associated with its service.

**Implementation.** The homepage reuses the catalog, BRL formatter, split `ContentSection`, and shared `ActionLink` variants. Each card uses numbered scope rows and a dashed price divider, with its monthly amount directly below its starting price. The cards use one column below 640 px, two from 640 px, and four from 1280 px. The existing maintenance terms appear in a shared panel below the grid. Section labels and category tags remain pending copy approval. The WhatsApp action uses the approved generic chat icon.

**Evidence.** On 2026-11-09, eight Vitest tests, ESLint, standalone typecheck after the production build, and Prettier for the edited TSX files with `--end-of-line auto` passed. Production checks in headless Edge 157 covered 320, 375, 639, 640, 1023, 1024, 1279, and 1280 px. They verified the column counts, lack of horizontal overflow, scope numbering, price dividers, price fit, action wrapping, 44 × 44 px minimum targets, accessible details names, tab order, and visible focus. At 320 and 1280 px, all four details links opened their service routes and an intercepted WhatsApp action verified the destination and its hover and pressed colors.

**M1 regression.** The eight public routes passed content, link, keyboard focus, 404, and indexing checks at 320 and 1280 px. Rendered text matched the AMSAF-030 baseline after excluding the new scope numerals and normalizing whitespace.

**Visual review.** Serve the production build from `frontend/` with `npm run build` and `npm run start`. Open `/#servicos` in Edge at 375 and 1280 px. Review the cards and maintenance panel in the supplied captures and tab through the two actions in each card.


#### AMSAF-032 — Refine homepage work, process, and developer sections

**Status.** Planned (reopened 2026-12-04 by owner approval).

**Dependencies.** AMSAF-039; AMSAF-041 for final verified profile/project material.

**Current acceptance.** 032-A selected work (#trabalhos); 032-B process (#como-funciona); 032-C developer introduction (#sobre). Each has its own approval and captures. Preserve the single verified project, five process stages, and professional portfolio destination.

**Independent tracking.** Each named subtask is Planned, with structure implemented, content pending final review, visual approval pending, and current quality evidence pending. Update each subtask separately using the [acceptance matrix](FRONTEND_WORKFLOW.md#acceptance-record); the parent remains open until every subtask is accepted.

**Reopening reason.** Earlier implementation and November visual approvals are retained below as historical evidence. They do not constitute final approval of the current product.

| Subtask | Surface | Status | Final content / visual / quality |
| --- | --- | --- | --- |
| AMSAF-032-A | Completed projects | Done | Approved / Approved 2026-12-11 / Passed |
| AMSAF-032-B | Process (`#como-funciona`) | Done | Approved / Approved 2026-12-11 / Passed |
| AMSAF-032-C | About (`#sobre`): AMSAF principles and founder | Done | Approved / Approved 2026-12-11 / Passed |

**AMSAF-032-B acceptance (2026-12-11).** The owner approved the static path composition and its motion, on the working tree based on `375a701`. The section uses the owner-supplied title, description, five steps and separate optional care note. Five numbered steps share one path: horizontal from 64rem, vertical beside the steps below it. The path is solid and blue from 01 to 05 in its final state, then gray and dashed into the optional care block, which stays outside the ordered list. The one-time entrance reveals each step as the blue line reaches it (one sequence on desktop, per step as the visitor scrolls below 64rem), emphasizes publication, then draws the dashed connection and the care block. Reduced motion, keyboard focus, resize, hash navigation, hidden documents and skipped steps settle to the final state. Evidence: lint, types, 21 unit tests, Edge captures at 320, 375, 768, 1024 and 1440 px without horizontal overflow, and motion checks on desktop, mobile and reduced motion. Cross-browser and physical-device validation remain under AMSAF-044.

**AMSAF-032-C acceptance (2026-12-11).** The owner approved the centered composition, the portrait quality fix (static commit `ef12679`) and the motion with its ambient glow. The section uses the owner-supplied heading, introduction, three principles, founder presentation and owner-provided portrait, and links to `/portfolio`; it presents one founder and no team. Principles use blue outline icons (fingerprint, layers, handshake) adapted from Lucide (ISC). The portrait is served from the 1254 px original at quality 90 (`images.qualities: [75, 90]`) with sizes matching its rendered side. The one-time entrance reveals the heading by mask, the introduction, each principle with its icon drawn before its text, then the founder card with a progressive portrait mask (horizontal beside the text, vertical when stacked). A faint blue glow behind the card breathes on a 7 s cycle and stays still with reduced motion; the section clips it horizontally. Evidence: lint, types, 21 unit tests, Edge captures at 320, 375, 768, 1024 and 1440 px with unchanged heights and no horizontal overflow, and motion checks on desktop, mobile and reduced motion. Cross-browser and physical-device validation remain under AMSAF-044.

**AMSAF-032-A acceptance (2026-12-11).** The owner approved the static layout, adaptive navigation and animations in sequence, on the uncommitted working tree based on `a8a60d1`. The section replaces the text-led selected work card and keeps `#trabalhos`. Edge checks covered one card at 320, 375, 768, 1024, 1280 and 1440 px without horizontal overflow; temporary 1, 2, 3, 4 and 15-card collections; arrows, keyboard, emulated touch and resizing; the one-time entrance; and reduced motion. Lint, types, 19 unit tests and the production build passed. Not tested: a physical mobile device and other browser engines.

##### Historical delivery and evidence
**Historical status.** Done. The project owner visually approved the desktop and mobile captures on 2026-11-09.

**Historical dependencies.** AMSAF-029.

**Historical acceptance.** Verify the sole approved case study has a deliberate text-led treatment and working detail link. Verify the existing process sequence has visible step hierarchy and the developer introduction retains verified profile copy and its portfolio link. Review wide and narrow compositions using available content, including the absence of approved project imagery and a developer portrait.

**Implementation.** The homepage uses a text-led linked card for Emilly Araújo Fotografia. The title and summary sit side by side from 1024 px and stack below that width. The existing ordered process list uses the display numeral token, compact body-size titles, and one, two, or five columns with vertical rules in the wide layout. The developer introduction uses the existing `ContentSection` composition and secondary `ActionLink`, with the verified copy and action grouped beside the heading on wide screens. The layouts use the approved text and omit image placeholders and unapproved labels.

**Evidence.** On 2026-11-09, Edge 157 verified the three sections at 320, 375, 639, 640, 1023, 1024, and 1280 px. Checks covered reading order, headings and list semantics, decorative numeral exclusion from the accessibility tree, layout breakpoints, text fit, horizontal overflow, keyboard focus and activation, and 44 px minimum link targets. The lowest measured text contrast was 5.14:1. Lint, typecheck, eight Vitest tests, the production build, Prettier on the edited TSX with `--end-of-line auto`, and `git diff --check` passed.

**M1 regression.** Edge smoke checks passed for all eight public routes at 320 and 1280 px, covering content, link destinations, focus, the localized 404, and disabled indexing. Main text matched the AMSAF-031 baseline after normalizing whitespace and excluding the decorative process numerals.

**Visual review.** The supplied `amsaf-032-1280.png` and `amsaf-032-375.png` show the three sections in order. To reproduce, serve the production build from `frontend/` and open `/#trabalhos` in Edge at 1280 and 375 px.


#### AMSAF-033 — Refine the shared service detail layout

**Status.** Done (2026-12-11). Reopened 2026-12-04 by owner approval.

**Dependencies.** AMSAF-031; AMSAF-027/028/029.

**Current acceptance.** 033-A `/servicos/landing-pages`; 033-B `/servicos/portfolios`; 033-C `/servicos/sites-institucionais`; 033-D `/servicos/sites-comerciais`. The former addresses redirect permanently. Review and approve each route independently, including selector state, scope, price, maintenance, contact and commercial-only exclusions.

**Acceptance record (2026-12-11).** The owner approved the staged review of the four service pages (Stages 1 through 10) and authorized closing 033-A through 033-D.

- **Structure and content.** Commercial scope, FAQ, starting prices, demonstration notes and previews match the approved decisions in the [commercial offer](commercial-offer.md). Maintenance is presented without a public amount, which replaces the earlier maintenance-price requirement. The Commercial Website keeps its e-commerce exclusion.
- **Visual approval.** Each visual change was individually approved by the owner, on the version ending in commit `5ba1926`.
- **Quality.** The production build was checked in Edge from 320 to 1440 px: first-viewport visibility, hero type scale, all 16 demonstration previews, 20 WhatsApp links, metadata and structured data, internal links, images, console errors and horizontal overflow. Build, lint, typecheck, 19 Vitest tests and the three homepage Hero browser tests passed. Keyboard, contrast, focus, target and reduced-motion results were reused from the preceding audit and earlier validation.
- **Limitations.** Safari and physical devices were not tested and remain under AMSAF-044. Indexing stays disabled.

**Reopening reason.** Earlier implementation and November visual approvals are retained below as historical evidence. They do not constitute final approval of the current product.

| Subtask | Surface | Status | Final content / visual / quality |
| --- | --- | --- | --- |
| AMSAF-033-A | `/servicos/landing-pages` | Done (2026-12-11) | Accepted / Accepted / Accepted |
| AMSAF-033-B | `/servicos/portfolios` | Done (2026-12-11) | Accepted / Accepted / Accepted |
| AMSAF-033-C | `/servicos/sites-institucionais` | Done (2026-12-11) | Accepted / Accepted / Accepted |
| AMSAF-033-D | `/servicos/sites-comerciais` | Done (2026-12-11) | Accepted / Accepted / Accepted |

##### Historical delivery and evidence
**Historical status.** Done. The project owner visually approved all four service pages on desktop and mobile on 2026-11-09.

**Historical dependencies.** AMSAF-027, AMSAF-028, AMSAF-029.

**Historical acceptance.** Use the Landing Pages export for the route label, title, numbered scope rows, service selector, return link, and price/contact hierarchy. Verify all four routes use `ServiceDetail`, mark the current service, and match the corresponding catalog scope, prices, optional maintenance, and contact destination. Verify the summary sits beside the details at wide widths and follows them at narrow widths and in reading order. Keep the commercial-only scope note on `/comerciais`.

**Implementation.** Updated `ServiceDetail` for all four routes. The catalog selector uses two columns below 640 px, then wraps as needed, and marks the current route with `aria-current` and a blue bottom indicator. The existing route path serves as a monospace label. The scope list keeps its semantics and gains decorative row numbers. The price summary uses the existing BRL formatter, a dashed divider, and the full-width contact `ActionLink` with the approved generic chat icon. The 3:2 layout starts at 1024 px and the summary follows the details in DOM order at every width. The shared return link, footer, catalog, and commercial-only scope note are retained.

**Evidence.** On 2026-11-09, Edge 157 checked all four routes at 320, 375, 639, 640, 1023, 1024, and 1280 px. Checks covered headings, list semantics, current-service indication, text and control contrast, selector wrapping, summary alignment and reading order, no horizontal overflow, focus, and 44 px action targets. At 320 and 1280 px, activation checks covered the selector, return link, and intercepted WhatsApp destination. The desktop contact action also passed hover and pressed state checks. Main text matched the AMSAF-032 baseline after normalizing whitespace and excluding the route labels and decorative numerals. Eight Vitest tests, lint, typecheck, the production build, Prettier for the edited component with `--end-of-line auto`, and `git diff --check` passed.

**Visual review.** Full-page Edge captures for `/landing-pages`, `/portfolios`, `/institucionais`, and `/comerciais` are supplied at 375 and 1280 px.


#### AMSAF-034 — Refine contact and the homepage contact invitation

**Status.** Planned (reopened 2026-12-04 by owner approval).

**Dependencies.** AMSAF-039; AMSAF-027/028/029.

**Current acceptance.** 034-A homepage invitation (#contato); 034-B /contato. Independent approvals; preserve guidance and the approved WhatsApp destination; no form. The owner removed the homepage guidance link on 2026-12-11 in favor of a single action.

**Independent tracking.** Each named subtask is Planned, with structure implemented, content pending final review, visual approval pending, and current quality evidence pending. Update each subtask separately using the [acceptance matrix](FRONTEND_WORKFLOW.md#acceptance-record); the parent remains open until every subtask is accepted.

**Reopening reason.** Earlier implementation and November visual approvals are retained below as historical evidence. They do not constitute final approval of the current product.

| Subtask | Surface | Status | Final content / visual / quality |
| --- | --- | --- | --- |
| AMSAF-034-A | Homepage contact invitation | Done | Approved / Approved 2026-12-11 / Passed |
| AMSAF-034-B | /contato | Planned | Pending / Pending / Pending |

**AMSAF-034-A acceptance (2026-12-11).** The owner approved the static composition (commit `d74da0b`) and its motion, so the subtask is Done. AMSAF-034 stays open until AMSAF-034-B (`/contato`) is accepted. Cross-browser and physical-device validation remain under AMSAF-044. Details follow.

**AMSAF-034-A motion (2026-12-11; approved by the owner).** A one-time entrance, built on the About section's engine and the shared entrance timing, starts when 40% of the section is visible. Over about 3.4 s the blue light rises from below the section while the horizon line spreads from the center. The heading is unmasked from its first line, and "algo único." comes into focus from a soft glow, then settles from the lighter accent into the accent. The description follows. The action rises 18 px while the light and the horizon briefly brighten, and the reassurance arrives last. The light then breathes on an 8 s CSS cycle on its own layer, so the entrance and the cycle never compete. The light and horizon became separate decorative layers to allow this. Captures at rest in Edge at 320, 375, 768, 1024 and 1440 px are pixel-identical to the approved static ones (maximum channel delta 2). Evidence: lint, types, 21 unit tests, production build, Prettier and `git diff --check`; Edge checks on desktop and mobile. Keyboard focus, width changes, hash navigation, hidden documents and reduced motion settle to the final state, with no breathing under reduced motion. Section height does not change during the entrance. Not run: the Playwright suite, physical devices and other engines.

**AMSAF-034-A static composition (2026-12-11; approved by the owner).** The owner supplied the closing heading, description, single action and supporting note, and asked for one prominent call to action with a stronger blue atmosphere and no motion yet. The route-local `ContactInvitation` replaces the generic `ContentSection` and keeps `#contato` as the last homepage section. "algo único." uses `text-accent` on its own line. The blue light rises from below the section and ends in a horizon line that replaces the center of the footer's top border. The action reuses `commercialContact` (WhatsApp) with the label "Vamos conversar" and the accessible name "Vamos conversar pelo WhatsApp", so the guided experience (AMSAF-046) can replace the destination in `config/contact.ts`. At the owner's request, its label and icon are white on the accent mixed 92% with black, like the Hero and header commercial actions (4.75:1; hover 4.59:1, active 5.68:1). **Scope change.** The owner approved a single action, which removes the earlier guidance link to `/contato` that this task's acceptance preserved; `/contato` stays reachable. Evidence: lint, types, 21 unit tests, production build, Prettier and `git diff --check`; Edge captures at 320, 375, 768, 1024 and 1440 px without horizontal overflow; muted text contrast of at least 5.36:1 over the light; visible keyboard focus; unchanged section order. Not run: the Playwright suite, physical devices and other engines. The motion was added afterward; see the entry above.

##### Historical delivery and evidence
**Historical status.** Done. The project owner visually approved the contact page and homepage invitation on desktop and mobile on 2026-11-09.

**Historical dependencies.** AMSAF-027, AMSAF-028, AMSAF-029.

**Historical acceptance.** Verify the two surfaces share the approved centered contact hierarchy with a prominent WhatsApp action using the approved destination. Confirm the homepage retains its guidance link to `/contato` and the contact page keeps its guidance and single primary action. Verify keyboard access and wrapping at narrow widths.

**Implementation.** The existing contact `Hero` variant centers the `/contato` heading, guidance, and action. The homepage invitation opts into the centered `ContentSection` layout and wraps its action and guidance link as space allows. Both surfaces use the approved display and lede measures, spacing tokens, and contact `ActionLink` with the generic chat icon. Heading levels, named landmarks, copy, and destinations are preserved.

**Evidence.** On 2026-11-09, Edge 157 checked both production surfaces at 320, 375, 390, 414, 480, 1023, 1024, and 1280 px. Checks covered centered hierarchy, action wrapping, contrast, visible focus, target sizes, skip-link focus transfer, mobile disclosure and Escape behavior on `/contato`, and absence of horizontal overflow. At 320 and 1280 px, the homepage guidance link opened `/contato` and each contact action reached the approved WhatsApp destination via an intercepted request. Desktop hover and pressed states passed. Main text matched the AMSAF-032 baseline on both surfaces. The eight-route smoke check passed at 320 and 1280 px. Eight Vitest tests, lint, typecheck, the production build, Prettier for the edited TSX files with `--end-of-line auto`, and `git diff --check` passed.

**Visual review.** Full-page `/contato` captures and homepage invitation captures are supplied at 375 and 1280 px.


#### AMSAF-035 — Refine the professional portfolio

**Status.** Planned (reopened 2026-12-04 by owner approval).

**Dependencies.** AMSAF-039 and AMSAF-041.

**Current acceptance.** 035-A introduction; 035-B skills; 035-C experience/education; 035-D projects; 035-E return to commercial services; final whole-page approval. Replace preparation states only with verified content or approved final omission decisions.

**Independent tracking.** Each named subtask is Planned, with structure implemented, content pending final review, visual approval pending, and current quality evidence pending. Update each subtask separately using the [acceptance matrix](FRONTEND_WORKFLOW.md#acceptance-record); the parent remains open until every subtask is accepted.

**Reopening reason.** Earlier implementation and November visual approvals are retained below as historical evidence. They do not constitute final approval of the current product.

| Subtask | Surface | Status | Final content / visual / quality |
| --- | --- | --- | --- |
| AMSAF-035-A | Professional introduction | Planned | Pending / Pending / Pending |
| AMSAF-035-B | Skills | Planned | Pending / Pending / Pending |
| AMSAF-035-C | Experience and education | Planned | Pending / Pending / Pending |
| AMSAF-035-D | Projects | Planned | Pending / Pending / Pending |
| AMSAF-035-E | Return to services and final page | Planned | Pending / Pending / Pending |

##### Historical delivery and evidence
**Historical status.** Done. The project owner visually approved the professional portfolio on desktop and mobile on 2026-11-09.

**Historical dependencies.** AMSAF-027, AMSAF-028, AMSAF-029.

**Historical acceptance.** Adapt the portfolio export's large name, split introduction, section rows and rules, and closing return to services to the approved dark palette. Preserve anchors and verify the skills and experience availability notes, the sole approved project row and its detail link, and the return to `/#servicos`. Check the stacked reading order at mobile widths. Use verified data for tags, dates, or stacks when available.

**Implementation.** Reused the professional `Hero` variant for the large two-line name and placed the verified introduction alongside it from 1024 px. The opt-in editorial `ContentSection` layout uses full-width rules, monospace headings, and a 1:3 split from 768 px. The availability notes and sole approved project remain in reading order. The project link gains a decorative arrow and the closing surface reuses the primary `ActionLink` to return to services. Profile data, anchors, and the professional shell are retained.

**Evidence.** On 2026-11-09, Edge 157 checked `/portfolio` at 320, 375, 767, 768, 1023, 1024, and 1280 px. Checks covered the split and stacked layouts, contrast, accessible names and landmarks, visible focus, target sizes, and absence of horizontal overflow. At 320 and 1280 px, keyboard activation verified the section anchors, the project detail and return, and the commercial services destination. The mobile disclosure passed keyboard, Escape, and close-on-navigation checks. Main text matched the AMSAF-034 baseline, and the eight-route smoke check passed at 320 and 1280 px. Eight Vitest tests, lint, typecheck, the production build, Prettier for the edited TSX files with `--end-of-line auto`, and `git diff --check` passed.

**Visual review.** Full-page `/portfolio` captures are supplied at 375 and 1280 px.


#### AMSAF-036 — Refine shared project details

**Status.** Planned (reopened 2026-12-04 by owner approval).

**Dependencies.** AMSAF-041 and approved professional patterns from AMSAF-035.

**Current acceptance.** 036-A /projetos/emilly-araujo-fotografia (moved from /portfolio/projetos/ with a permanent redirect), including title, summary, case and return. Approve whole-page composition; render only verified available optional sections; unknown slugs remain 404.

**Independent tracking.** Each named subtask is Planned, with structure implemented, content pending final review, visual approval pending, and current quality evidence pending. Update each subtask separately using the [acceptance matrix](FRONTEND_WORKFLOW.md#acceptance-record); the parent remains open until every subtask is accepted.

**Reopening reason.** Earlier implementation and November visual approvals are retained below as historical evidence. They do not constitute final approval of the current product.

| Subtask | Surface | Status | Final content / visual / quality |
| --- | --- | --- | --- |
| AMSAF-036-A | Commercial project page at `/projetos/emilly-araujo-fotografia` | Done | Approved / Approved 2026-12-11 / Passed |

**AMSAF-036-A acceptance (2026-12-11).** The owner approved the three-section template, the final need and solution copy, the `/projetos/[slug]` routing and the motion, on the uncommitted working tree based on `ead2e38`. `/portfolio/projetos/[slug]` redirects with HTTP 308; the homepage card and `/portfolio` link to the new page; "Visitar site" opens the client site in a new tab; unknown slugs return 404. Metadata includes the project title, description, a 1200x630 sharing image and, once the domain is configured, the canonical URL; JSON-LD publishes CreativeWork and BreadcrumbList; the sitemap lists the page when indexing is enabled. Reused the earlier Edge checks at 320, 375, 768, 1024, 1280 and 1440 px (no horizontal overflow, 404, redirect, card navigation) and the motion checks (desktop, mobile, reduced motion, interruption, no replay). Final lint, types, 21 unit tests and the production build passed. Cross-browser and physical-device validation remain under AMSAF-044; canonical and absolute sharing URLs depend on the official domain under AMSAF-017 and AMSAF-022.

##### Historical delivery and evidence
**Historical status.** Done. The project owner visually approved the project detail page on desktop and mobile on 2026-11-09.

**Historical dependencies.** AMSAF-027, AMSAF-028, AMSAF-029.

**Historical acceptance.** Apply the professional visual patterns to the shared detail composition. Verify the approved project renders its title, summary and case content, omits absent optional material, and returns to `/portfolio#projetos`. Check narrow and wide widths and confirm unknown slugs still return HTTP 404.

**Implementation.** The shared detail route reuses the professional split `Hero` with the M2 detail title and lede. The case description and optional sections use the existing editorial `ContentSection` layout. The case row stacks below 768 px and uses the 1:3 label-to-content split from that width. The title and summary split from 1024 px. The closing surface reuses the primary `ActionLink` and matches the portfolio's return band. The project record, optional content conditions, header and footer, destinations, and route handling are retained.

**Evidence.** On 2026-11-09, Edge 157 checked the approved project at 320, 375, 767, 768, 1023, 1024, and 1280 px. Checks covered title and case layout, named landmarks, contrast, target sizes, visible focus, skip-link transfer, absence of horizontal overflow, and omission of empty optional content. At 320 and 1280 px, keyboard checks verified all three return links to `/portfolio#projetos` and the detail link back from the portfolio. An unknown slug returned HTTP 404 with the existing localized fallback. Main text matched the AMSAF-035 baseline, and the eight-route smoke check passed at 320 and 1280 px. Eight Vitest tests, lint, typecheck, the production build, Prettier on the edited TSX files with `--end-of-line auto`, and `git diff --check` passed.

**Visual review.** Full-page captures of `/portfolio/projetos/emilly-araujo-fotografia` are supplied at 375 and 1280 px.


#### AMSAF-037 — Align the 404 page with the commercial shell

**Status.** Planned (reopened 2026-12-04 by owner approval).

**Dependencies.** AMSAF-039; approved shared shell.

**Current acceptance.** 037-A unknown top-level URL; 037-B unknown project slug. Independently verify HTTP 404, localized recovery, one main, keyboard navigation and final visual approval.

**Independent tracking.** Each named subtask is Planned, with structure implemented, content pending final review, visual approval pending, and current quality evidence pending. Update each subtask separately using the [acceptance matrix](FRONTEND_WORKFLOW.md#acceptance-record); the parent remains open until every subtask is accepted.

**Reopening reason.** Earlier implementation and November visual approvals are retained below as historical evidence. They do not constitute final approval of the current product.

| Subtask | Surface | Status | Final content / visual / quality |
| --- | --- | --- | --- |
| AMSAF-037-A | Unknown top-level URL | Planned | Pending / Pending / Pending |
| AMSAF-037-B | Unknown project slug | Planned | Pending / Pending / Pending |

##### Historical delivery and evidence
**Historical status.** Done. On 2026-11-09, the project owner visually approved both 404 scenarios on desktop and mobile.

**Historical dependencies.** AMSAF-027, AMSAF-028, AMSAF-029.

**Historical acceptance.** Verify an unknown top-level URL and unknown project slug retain HTTP 404, Brazilian Portuguese fallback copy, and a visible home recovery action in the dark commercial shell. Check exactly one main landmark, skip-link focus transfer, and usable navigation on mobile and desktop.

**Implementation.** The existing root fallback renders its localized recovery hero inside `CommercialLayout`. The shared shell provides the single main landmark, skip link, wordmark, navigation, mobile disclosure, and footer. The fallback metadata, recovery destination, and routing behavior are retained.

**Evidence.** On 2026-11-09, Edge 157 checked an unknown top-level URL and an unknown project slug at 320, 375, 1023, 1024, and 1280 px. Both returned HTTP 404 with Portuguese copy and `noindex`. Checks covered a single main landmark, skip-link focus transfer, visible keyboard focus, home recovery, header and footer destinations, menu behavior, target sizes, and no horizontal overflow. Header WhatsApp navigation was intercepted at 320 and 1280 px. The eight-route smoke check passed at 320 and 1280 px. Eight Vitest tests, lint, typecheck, the production build, Prettier on the edited TSX with `--end-of-line auto`, and `git diff --check` passed.

**Visual review.** Full-page captures for both fallback URLs are supplied at 375 and 1280 px.

The automated axe WCAG A/AA checks reported no violations or incomplete results for either fallback at 320 and 1280 px, including the expanded mobile menu at 320 px.


#### AMSAF-038 — Verify the complete M2 visual identity

**Status.** Planned (reopened 2026-12-04 by owner approval).

**Dependencies.** AMSAF-031 through AMSAF-037; AMSAF-040; AMSAF-041; AMSAF-045.

**Current acceptance.** Global visual consolidation across all eight public route patterns, every published project and both 404 cases. Every individual acceptance must already pass. Review cross-page consistency and retain captures; no pending surface may be hidden by a global sign-off. This remains the global task, distinct from the homepage-only AMSAF-045.

**Independent tracking.** Each named subtask is Planned, with structure implemented, content pending final review, visual approval pending, and current quality evidence pending. Update each subtask separately using the [acceptance matrix](FRONTEND_WORKFLOW.md#acceptance-record); the parent remains open until every subtask is accepted.

**Reopening reason.** Earlier implementation and November visual approvals are retained below as historical evidence. They do not constitute final approval of the current product.

##### Historical delivery and evidence
**Historical status.** Done. Visual approval and the accessibility retest are recorded below.

**Historical dependencies.** AMSAF-030 through AMSAF-037.

**Historical acceptance.** Review a local production build at 320, 375, and 1280 px on every public route and the 404. Record screenshots and results by route and width, including readable hierarchy, contrast (4.5:1 for normal text and 3:1 for large text and required control indicators), visible focus, navigation target sizing, mobile disclosure behavior, and absence of unintended horizontal overflow. Recheck the [M1 route acceptance checklist](DESIGN_SYSTEM.md#m1-route-acceptance-checklist), approved prices and verified content, WhatsApp destination, landmarks, links and anchors, 404 status, and disabled indexing. Run the README checks and record evidence and any blockers in the backlog.

**Evidence.** On 2026-11-09, Edge 157 checked the local production build. The eight approved routes returned HTTP 200 and the two fallback URLs returned HTTP 404. The checks verified M1 structure, catalog scopes and prices, verified project copy, header, footer, and main link destinations, representative anchor and WhatsApp activation, single main and H1, skip-link focus transfer, keyboard focus, navigation target sizes, disclosure behavior, dark appearance under both system preferences, and absence of horizontal overflow. All eight public routes matched the AMSAF-037 main text baseline. Metadata, robots, and the empty sitemap still disable indexing. The lowest measured control indicator contrast was 3.27:1. Axe reported no text contrast violations in the tested states.

| Route | 320 px | 375 px | 1280 px |
| --- | --- | --- | --- |
| `/` | Pass | Pass | Pass |
| `/landing-pages` | Pass | Pass | Pass |
| `/portfolios` | Pass | Pass | Pass |
| `/institucionais` | Pass | Pass | Pass |
| `/comerciais` | Pass | Pass | Pass |
| `/contato` | Pass | Pass | Pass |
| `/portfolio` | Pass | Pass | Pass |
| `/portfolio/projetos/emilly-araujo-fotografia` | Pass | Pass | Pass |
| `/pagina-desconhecida` | Pass, HTTP 404 | Pass, HTTP 404 | Pass, HTTP 404 |
| `/portfolio/projetos/projeto-desconhecido` | Pass, HTTP 404 | Pass, HTTP 404 | Pass, HTTP 404 |

**Accessibility correction.** Removed the homepage project link's title-only accessible name override. The link now derives its name from the existing visible title and summary. Edge verified the complete accessible name and keyboard activation at all three widths. The full 30-case rerun reported zero axe violations and zero incomplete results, including the expanded mobile menu states. All 30 new captures matched the approved captures pixel for pixel.

**Final checks.** Lint, typecheck, eight Vitest tests, the production build, and `git diff --check` passed. The README's default format check reports existing Windows line-ending differences in 13 files. The same check with `--end-of-line auto` passed.

**Visual approval.** On 2026-11-09, the project owner visually approved all eight public routes and both 404 scenarios at 320, 375, and 1280 px. The review archive contains 30 full-page Edge captures organized by width, with overview images for all three widths.


### AMSAF-041 — Consolidate professional and case-study content

**Status.** Planned. **Dependencies.** AMSAF-003; existing profile/project records.

**Acceptance.** Inventory introduction, skills, experience, education, and every case field. For each, record verified approved content, explicit final omission, or a required-input blocker. Preserve the sole approved project and never invent technologies, metrics, testimonials, imagery, dates or links. Record final treatment of preparation notes; preserve M1's approved omission history. Final outputs gate AMSAF-032-A/C, AMSAF-035 and AMSAF-036.

### AMSAF-045 — Consolidate the complete homepage visual experience

**Status.** Planned. **Dependencies.** AMSAF-040; AMSAF-031-A; AMSAF-032-A/B/C; AMSAF-034-A. AMSAF-016 remains Done.

**Acceptance.** Confirm each homepage unit has its own explicit approval before reviewing the full scroll. Review Hero-to-presence, presence-to-offers, work, process, about, contact and footer transitions, rhythm, density, hierarchy and continuity at all six standard widths plus Hero's 820/912 px regressions. Verify all anchors, contact and portfolio destinations, and that the homepage shows no prices. Record full-page captures and explicit homepage-wide owner acceptance. Shared header/footer approval is scoped to those components; confirm their integration without treating it as approval of the sections. Do not redesign or reopen Hero. This checkpoint feeds, and does not replace, AMSAF-038.

### AMSAF-046 — Create the guided contact experience

**Status.** Planned. Registered on 2026-12-11; design and implementation are not authorized. **Dependencies.** Owner design approval. Coordinate with AMSAF-034-B, whose current acceptance excludes a form on `/contato`.

**Scope.** A lightweight guided experience that helps visitors explain what they need and generates a contextual WhatsApp message locally, in the browser. Reuse the message and URL generation in `config/contact.ts`. Avoid long conventional forms and unnecessary personal information. Direct WhatsApp contact stays available without completing any step.

**Open decision.** The final interaction model is undecided and requires a separate design proposal and owner approval.

**Acceptance.** To be defined with the approved design.

### AMSAF-047 — Create the services overview page

**Status.** Planned. Registered on 2026-12-11; design and implementation are not authorized. **Dependencies.** Owner content and design approval.

**Scope.** A services overview at `/servicos`, which currently returns 404. On delivery, update `servicesOverviewHref` in `config/service-routes.ts`, temporarily `/#servicos`, and add the route to the sitemap.

**Acceptance.** To be defined with the approved content and design.

### AMSAF-048 — Refine the commercial header and footer

**Status.** In progress. Registered on 2026-12-11 with the owner's approval of the design direction. The static structure is approved and committed; motion is not started and waits for its own visual approval. **Dependencies.** AMSAF-027 and AMSAF-028 (historical foundations). Coordinate with AMSAF-034-B (`/contato`), AMSAF-046 (guided contact) and AMSAF-047 (`/servicos`).

**Scope.** The commercial header and mobile menu on every commercial route (homepage, services, projects, `/contato`, 404) and the commercial footer on those routes. The professional portfolio keeps its own header and footer unchanged.

**Approved direction.**
- Desktop: wordmark, centered links and a permanently visible "Falar pelo WhatsApp" action. On the homepage, the link of the section in view is marked.
- Collapsed mobile header: wordmark, a WhatsApp icon action and the menu button.
- Full-screen mobile menu: numbered section links with an active-section indicator, the professional portfolio as a separate link with a horizontal arrow, and a bottom contact area that never overlaps the links on short screens.
- Four-column footer (brand and statement, services, navigation, contact) with a responsive composition, a dynamic copyright year, a back-to-top link, a working `/contato` link and LinkedIn and Instagram profile links (added at the owner's request on 2026-12-11). No phone number.

**Acceptance.** Owner visual approval of the static structure at desktop, tablet and mobile widths, then of its motion. Existing navigation, keyboard, focus, Escape, scroll lock and close-on-navigation behavior are preserved. The professional portfolio header and footer are unchanged.

**Static structure (2026-12-11; owner-approved; committed as `feat(layout): implement commercial header and footer`).** `HeaderDisclosure` gains an opt-in full-screen menu and a secondary link group, used only by the commercial header; the portfolio keeps the dropdown panel. On the homepage, an IntersectionObserver marks the linked section crossing a band above the middle of the viewport (`aria-current="location"`): an accent underline on wide screens, an accent dot in the menu. In the menu, the contact area sits in the scrolling panel after the links, so short screens scroll it below them. `CommercialFooter` serves every commercial route through a new `SiteShell` `footerContent` slot. The year is rendered at build time and corrected in the browser (`useSyncExternalStore`). "Voltar ao topo" targets `#main-content`, which gained a scroll margin for the sticky headers. `/contato` exists and returns 200. The existing menu panel entrance is kept; no new animation. Evidence: lint, types, 21 unit tests, production build, scoped Prettier and `git diff --check`; Edge at 320, 375, 768, 1024 and 1440 px without horizontal overflow or console errors; menu at 375×480 and 667×375 with the contact area after the links; focus moves to the close button and Escape returns it to the menu button; a menu link closes the menu and navigates; the portfolio header, menu and footer are unchanged. The footer's contact column adds LinkedIn and Instagram with monochrome brand icons; their URLs live in `socialProfiles` (`config/contact.ts`) and open in a new tab with an announced "(abre em nova aba)". Edge at 375 and 1280 px showed the icons aligned with their labels, 44 px mobile targets and no horizontal overflow; types, lint and scoped Prettier passed. The owner confirmed mobile navigation on a physical iPhone after the development-origin fix. Not run: the Playwright suite and other engines.

## Completed interaction history

## EPIC-03 — Personality and Interactivity (M3)

### AMSAF-016 — Select and validate interactions

**Status.** Done. Final approval on 2026-12-04 takes precedence over the intermediate open states preserved below. No reopening or redesign is authorized.

**Original acceptance.** Record the purpose and states of each selected interaction. Verify applicable pointer, touch, and keyboard use. With reduced motion, confirm that essential content, navigation, and contact remain usable.

**AMSAF-016 status (2026-12-04). Done.** The owner granted final visual approval and authorized promotion to `/`. The approved scene, optimized assets, header surface, and cinematic introduction now serve the homepage through reused route-local components. The former `/experimentos/hero` page is removed; it and the requested `/experimento` URL return 404. The single main/banner/H1, original homepage metadata, six subsequent sections, footer, anchor destinations, service/portfolio/contact links, decorative cards, and reduced-motion behavior passed review. At 320, 375, 768, 820, 912, 1024, 1280, and 1440 px, visible card geometry matched the approved experiment within 0.1 px and the remaining section HTML and dimensions matched the old homepage. Lint, eight unit tests, three E2E tests using installed Edge, typecheck, production build, scoped formatting, and whitespace checks passed. Full-page captures and detailed evidence are in the [homepage promotion record](HERO_CARD_DESIGN_HANDOFF.md#homepage-promotion-and-amsaf-016-completion--december-4). This pass used local Edge viewport/touch emulation. Physical-device, other-engine, Cloudflare deployment, and a full new axe audit were not repeated. Historical records below remain available. The approved restructuring now places AMSAF-017 in Publication. Next actionable task: **AMSAF-040 — Review digital presence and checklist**, after AMSAF-039.

**AMSAF-016 refinement evidence (2026-12-04, before promotion).** Ready for final approval and closure. The owner approved the desktop Hero composition and conceptual image integration. The requested final CSS brightness adjustments are complete, with Forma at `0.9` and the three Linha depth images at `0.65`. Eight viewport samples (320, 375, 768, 820, 912, 1024, 1280, 1440 px) retained geometry, card mapping, depth effects, readable copy, accessible CTAs, and no horizontal overflow or measured layout shift. Reduced motion passed at all eight widths. Production entrance and drift passed at 375, 820, and 1440 px. Lint, eight unit tests, production build, typecheck, two existing introduction E2E tests using installed Edge, formatting, and whitespace checks passed. See the [final implementation evidence and screenshots](HERO_CARD_DESIGN_HANDOFF.md#final-brightness-refinement-and-closure-readiness--december-4). This pass used headless Edge and did not repeat physical-device or other-engine validation. The task remains open for the owner's final approval of the refinement.

**AMSAF-016 evidence (2026-11-13).** The owner confirmed mobile navigation on physical iPhone Safari and visually approved the tablet composition on `/experimentos/hero`. The navigation keeps touch and keyboard access to the commercial links and contact action. The card motion adds depth while keeping the headline and CTAs clear. The [design system](DESIGN_SYSTEM.md#experimental-hero) describes the interaction states, including interrupted dismissal and reduced motion.

**Verification.** Edge and WebKit checked the production Hero at 320, 375, 768, 820, 912, 1024, 1280, and 1440 px. The checks covered focus, Escape, scroll lock, animation interruption, tablet layers, overflow, and CTA hit targets. Reduced motion removes menu animation and card drift while retaining navigation and action targets. Lint, typecheck, all eight tests, formatting with automatic line endings, the production build, and `git diff --check` passed. See [the consolidation log](DEV_LOG.md#2026-11-13--approved-hero-consolidation) and local commit `1a3d799`. This evidence covers the experiment and shared navigation; AMSAF-016 remains open for the broader M3 interaction scope.

**AMSAF-016 introduction evidence (2026-11-14).** The owner approved the cinematic introduction for `/experimentos/hero`. The [design system](DESIGN_SYSTEM.md#experimental-hero) records its purpose and states, including immediate settlement for keyboard focus, pointer or touch input, and reduced motion. See the [development log](DEV_LOG.md#2026-11-14--approved-hero-cinematic-introduction) for the regression and browser evidence. AMSAF-016 remains open for the broader M3 interaction scope.


## Phase 2 — Functionality

## EPIC-04 — Configuration and Integrations (M4)

Historical milestone retained. AMSAF-018 now owns the minimal runtime proofs needed before the panel. AMSAF-017 is in Publication; it is not a prerequisite for beginning Design or for minimal feasibility work under AMSAF-018.

### AMSAF-018 — Decide authentication, persistence, and media

**Status.** Planned. **Dependencies.** Agreed editable-content needs and the existing architecture risk inventory.

**Acceptance.** Record provider and data ownership decisions, or explicit blockers, for each [technical risk](ARCHITECTURE.md#technical-risks-and-validation-gates). Capture preview evidence for session handling, durable reads and writes, and image delivery before the panel depends on them.

Record provider, operator policy, session lifecycle, durable storage, media limits and validation, data ownership, migrations/recovery, and publication/cache behavior. Verify minimal representative operations on the selected target runtime in a non-indexable test preview before AMSAF-019/020 rely on it. This limited feasibility proof is not launch preparation or authorization to deploy now. Unresolved providers are explicit decisions, not fabricated defaults.

### AMSAF-042 — Define administrative workflows and UI acceptance

**Status.** Planned. **Dependencies.** AMSAF-039 and confirmed editable fields; final acceptance incorporates AMSAF-018 constraints.

**Acceptance.** Review sign-in/out, authorization, editing, publication and media flows and loading, empty, success, error and recovery states. Approve a concrete field/permission matrix and independent interface acceptance for each flow before implementation. No panel redesign or provider choice is implied by documenting these requirements.

## EPIC-05 — Administrative Panel (M5)

Historical milestone retained; implementation follows AMSAF-018 and AMSAF-042 rather than all publication preparation.


### AMSAF-019 — Protect administrative access

**Status.** Planned. **Dependencies.** AMSAF-018 and AMSAF-042.

**Acceptance.** Verify sign-in and sign-out for an authorized operator. Verify that unauthenticated and unauthorized users are denied protected reads and writes via both UI and direct requests.


### AMSAF-020 — Enable approved content and media changes

**Status.** Planned. **Dependencies.** AMSAF-019 and AMSAF-042.

**Acceptance.** Edit an agreed content field, redeploy, and verify the public result according to the documented publication and cache behavior. Verify upload validation, image replacement, removal, and recovery after a failed media operation.


## Phase 3 — Quality Assurance

## EPIC-06 — Quality and Launch (M6)

Historical milestone retained across this phase and Publication. Deploy/rollback rehearsal moves from AMSAF-021 to AMSAF-017; no original release requirement is discarded.

### AMSAF-043 — Verify complete user journeys

**Status.** Planned. **Dependencies.** AMSAF-038 and AMSAF-020.

**Acceptance.** Execute a route/state matrix for all service selectors and returns, homepage anchors, WhatsApp destinations, professional project listing/detail returns, both 404 paths, operator access and content/media changes. Record expected and actual results, keyboard/touch paths and direct-request authorization checks. Add repeatable E2E coverage for critical behavior beyond the current Hero-focused suite. No critical/high defect remains open.

### AMSAF-044 — Verify accessibility, responsiveness, and performance

**Status.** Planned. **Dependencies.** AMSAF-038 and AMSAF-020; coordinate journey evidence with AMSAF-043.

**Acceptance.** Apply the independent interface matrix to all public routes and administrative states. Verify Chromium, Firefox and Safari/WebKit, and record at least one physical mobile check. Combine automated accessibility results with manual keyboard/focus review; resolve violations and incomplete findings or record justified accepted limitations. Agree performance budgets and mobile lab conditions before measurement; record loading, layout stability and interaction results, and distinguish laboratory measurements from unavailable field data. Never infer global quality from the eight catalog/SEO unit tests alone.

### AMSAF-021 — Verify release readiness

**Status.** Planned. **Dependencies.** AMSAF-043 and AMSAF-044.

**Acceptance.** Record passing lint, build, standalone typecheck after route-type generation, tests, relevant E2E and format checks. Consolidate responsive, accessibility, performance, verified-content and authorization evidence for the exact candidate version. No critical/high defect remains; smaller exceptions require owner acceptance. Deploy/rollback rehearsal from the original criteria is retained under AMSAF-017 and must pass before AMSAF-022.

**Historical acceptance.** Record passing lint, build, type-check, and test results. Record responsive, accessibility, performance, and end-to-end results against agreed launch criteria. Exercise documented deployment and rollback steps in preview.

## Phase 4 — Publication

### AMSAF-017 — Validate Cloudflare and public configuration

**Status.** Planned. **Dependencies.** AMSAF-021, including prior global visual acceptance and functional runtime decisions in AMSAF-018.

**Acceptance.** Document a repeatable non-indexable preview. Verify the public routes, metadata, assets, WhatsApp configuration, and the server capabilities needed by the panel. Document the production domain and index-enablement procedure. Smoke-test each enabled optional integration.

Validate the complete candidate in the selected Cloudflare runtime, including authenticated operations, durable edits, media, bindings and cache behavior. Exercise reproducible deploy and rollback steps transferred from AMSAF-021. Decide the retained laboratories' publication treatment without breaking Hero reuse. Compare the deployed candidate with approved evidence. Preview stays non-indexable. Domain and index enablement require explicit authorization. No immediate publication deadline is assumed.

### AMSAF-022 — Launch and verify production

**Status.** Planned. **Dependencies.** AMSAF-017 and explicit owner launch/domain/indexing authorization.

**Acceptance.** Record launch approval and smoke checks for the public routes, approved content, WhatsApp, admin access controls, canonical URLs, robots, and sitemap behavior on the authorized production domain.

Record the deployed version, smoke-test results, approved indexing state and recovery outcome. Do not infer launch permission from completion of Design, AMSAF-016, or this restructuring.

### Publication dependencies

Registered on 2026-12-11 as inputs for AMSAF-017 and AMSAF-022. Nothing here is implemented or authorized, and task statuses are unchanged.

- **Official domain.** Set `siteSeo.siteUrl` to activate canonical URLs, absolute sharing images and structured-data URLs.
- **Indexing and sitemap.** Enable indexing only with explicit authorization. Review which routes the sitemap should include beyond the homepage and services, adding `/servicos` once AMSAF-047 is delivered.
- **Experiment pages.** Remove or keep blocked the `/experimentos` routes before publication.
- **Demonstration links.** Link all four demonstrations back to AMSAF consistently. On 2026-12-11, all four credited AMSAF in the footer, but only Grão & Afeto linked to `https://amsaf.com.br/`; Sonora, Helena Duarte and Altera had no link. Changing those sites requires separate authorization.
- **After publication.** Register the site in Search Console, test shared links on WhatsApp and social networks, and measure loading performance.

## Optional future improvements

Registered by the owner on 2026-12-11 during the service experience review. Neither item is scheduled, required for launch or authorized for implementation.

- **`llms.txt`.** Evaluate publishing a summary file for AI-based tools if major providers confirm they use it. There is no solid evidence of benefit today.
- **Internationalization.** Evaluate serving the site in other languages, including translated content, localized routes and `hreflang` metadata. The site is available only in Brazilian Portuguese today.
