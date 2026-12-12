# AMSAF development log

Add a short dated entry when work establishes a decision, reuses an existing asset, or revisits an earlier approach. Record the effort or work performed, what was reused, the reason for decisions, and any rework or open questions. Keep task acceptance evidence in the [backlog](BACKLOG.md).

## 2026-11-12 — Experimental Hero galaxy integration

- The Hero experiment and the laboratory share the Canvas 2D renderer. The Hero uses a copy of the exported preset and crops the laboratory frame at a uniform scale. The title guide stays in the laboratory.
- The Hero animates a seeded subset of particles along short segments of their original paths and caches the remaining particles and trails. Rendering pauses while the document is hidden. Reduced motion uses the original static renderer.

## 2026-11-09 — Galaxy laboratory

- Added a standalone Canvas 2D laboratory at `/experimentos/galaxia` for static composition review. It reuses the site's type, focus, and action styles and caps the preview at twice the CSS pixel density.
- The seed and sliders control a deterministic renderer. The JSON export records the settings, and the PNG captures the canvas without the optional title guide. Visual approval is pending before Hero integration.

## 2026-11-09 — Experimental Hero

- Added a standalone composition at `/experimentos/hero` for visual review. It reuses the approved type, accent, focus and action styles. The two actions link to the existing Home sections. The route declares its own indexing metadata and sits outside the sitemap.
- Six geometric SVG panels use CSS perspective and one brief introductory drift. Pointer movement adds parallax, and keyboard focus highlights the visible panels after the actions. Reduced motion keeps the focus and hover colors while removing movement.
- Scoped the stylesheet to the experiment's root after the production check showed that the existing Tailwind loader emits CSS Module selectors without their expected class mappings. The experiment is pending visual approval before integration.

## 2026-11-08 — Commercial Websites detail

- **AMSAF-009.** Added `/comerciais` using the shared service layout, detail component, and approved catalog record. The record supplies a scope note that makes the approved exclusions visible alongside the included deliverables.
- **Overflow follow-up.** Removed the Foundation body's 320 px minimum in the global stylesheet so the shared shell can fit the space left by a vertical scrollbar. Verified all four service routes in both scrollbar conditions at narrow and desktop widths. The fix required no layout component changes.

## 2026-11-08 — Institutional Websites detail

- **AMSAF-008.** Added `/institucionais` using the shared service layout and detail component. The page and selector reference the same Institutional Websites catalog record, and the page derives its metadata from that record.

## 2026-11-08 — Portfolios service detail

- **AMSAF-007.** Added `/portfolios` using the existing service layout, detail component, and approved Portfolios catalog record. The route exports its own metadata and leaves the professional portfolio at `/portfolio` for AMSAF-011.

## 2026-11-08 — Landing Pages detail

- **AMSAF-006.** Reviewed the committed Landing Pages prototype and applied the approved M1 hierarchy to `/landing-pages`. Reused the service layout, approved catalog and WhatsApp configuration, and neutral scaffold styles. The shared detail component keeps the price and contact summary after the descriptive sections in reading order.
- **Navigation.** The selector uses the four approved routes and marks the current page. The other services, homepage services anchor, and professional portfolio are tracked in their own tasks. AMSAF-012 covers verification of the complete navigation.

## 2026-11-08 — Static content contracts

- **AMSAF-005.** Added typed service, profile, and project records from the approved M1 inputs. Reused the shared link and image types, moved the WhatsApp destination into shared configuration, and used the profile name in the professional header.
- **Data decisions.** Store prices in integer centavos and use empty collections for unavailable profile and project material. The four offers and the approved case study are ready for the later page tasks.

## 2026-11-08 — Public layouts and landmarks

- **AMSAF-004.** Reused the App Router root document, the Foundation shell's responsive styling, and the existing focus and indexing policies. Moved navigation into route layouts and made the shell responsible for a single main landmark and a keyboard skip link.
- **Layout decision.** Home and contact use the commercial composition, all four service layouts share a composition, and the profile and project layouts are siblings so each owns its own landmarks. The current homepage keeps links to its scaffold sections until AMSAF-010 replaces the content. Future layouts ship without page entries. AMSAF-012 verifies the complete link wiring.

## 2026-11-08 — Project documentation baseline

- **Effort.** Inspected the Git working tree, inherited scaffold, and both instruction files. Defined the AMSAF scope, six milestones, and matching backlog.
- **Reuse.** Retained the single-app boundary, directory responsibilities, typed static configuration, and opt-in indexing policy. Identified scaffold components and local assets for review during implementation.
- **Decisions.** Documented a commercial homepage and separate professional portfolio. Recorded the prototype as the structural reference, with visual identity and interaction choices left for refinement.
- **Rework.** Replaced the cleared template documents with AMSAF-specific documentation and revised the inherited architecture and contributor guidance. Application code stayed as inherited.
- **Open.** Confirm approved scope and price details, WhatsApp destination, professional content, and the prototype artifact for implementation review. Validate the Cloudflare path and decide authentication, content storage, and media delivery in M4.

## 2026-11-08 — EPIC-01 planning

- **Effort.** Reviewed the inherited layouts, components, static content contracts, and tests. Inspected all six pages across the three committed Claude Design exports.
- **Reuse.** Identified the root layout, typed links, static configuration, SEO policy, and existing checks as the starting point. The public shell and demo components need fit checks against each route.
- **Decisions and rework.** Planned six public routes and split implementation into preparation, shared structure, pages, and validation. Restored AMSAF-001 to documentation initialization and renumbered the high-level later tasks.
- **Open.** Await approval of the plan and confirmation of the missing product route details, approved content and contact inputs, and the homepage preview and checklist behavior.

## 2026-11-08 — Approved public route map

- **Decisions and rework.** Recorded the approved product slugs, added the WhatsApp contact page and shared project detail route to M1, and updated navigation and validation gates. Added AMSAF-023 and AMSAF-024 to preserve existing task IDs.
- **Open.** Confirm contact and project section hierarchy, approved project records and results, and the remaining content inputs before implementation.

## 2026-11-08 — AMSAF-002 route inventory

- **Effort and reuse.** Reviewed the six export pages against the approved route map and M1 acceptance criteria. Used the homepage, Landing Pages, and professional portfolio exports as the structural baseline.
- **Decisions.** The project owner approved one hierarchy for all four services, dedicated contact and project detail structures, and explicit navigation targets. The homepage uses a static preview and checklist to preserve their content roles in M1.
- **Open.** AMSAF-003 tracks publishable content and the WhatsApp destination.

## 2026-11-08 — AMSAF-003 commercial offer

- **Effort and reuse.** Checked the service descriptions in the committed Claude Design exports and mapped each offer to its approved service route.
- **Decisions.** Recorded approved pricing and terms in one reference for the homepage and service pages, separated internal estimating assumptions from confirmed prices, and clarified the WhatsApp catalog and menu scope.
- **Open.** The backlog tracks outstanding content and contact approvals. The commercial offer records unresolved proposal and contract details.

## 2026-11-08 — AMSAF-003 contact and launch content

- **Decisions and reuse.** Recorded the approved WhatsApp destination and sole initial project, Emilly Araújo Fotografia. Reused the reference's project title and summary, assigned its route slug, and recorded the owner's approval of provisional commercial copy and omission of unavailable optional content.
- **Open.** The project detail route still needs verified project-specific content.

## 2026-11-08 — AMSAF-003 case-study completion

- **Decision and reuse.** Used the documented photography portfolio purpose for the concise Emilly Araújo Fotografia detail copy. Recorded the approved optional omissions and closed the content task with the case study subject to editorial refinement.

## 2026-11-08 — Graphify experiment

- **Effort.** The initial graph covered 34 files and produced 218 nodes, 390 relationships, and 14 communities. A follow-up architectural analysis using the existing graph took 19 seconds and traced reuse opportunities and implementation gaps for EPIC-01.
- **Reuse.** The analysis identified the root layout and shell, homepage components, typed content primitives, and SEO configuration as starting points. Source inspection confirmed which routes and content models still needed implementation.
- **Limitations.** The benchmark estimated 7.7× fewer tokens per query across four sample queries. Actual savings were unverified, and semantic extraction token counts were unavailable. The graph omitted 16 references with unresolved targets and could not verify rendered behavior.
- **Decision.** Use Graphify as an optional aid alongside source verification. Reuse the existing graph during implementation and analysis. Regenerate it only after an approved AMSAF task is complete and a refresh is needed. Keep generated artifacts local and out of Git.

## 2026-11-08 — AMSAF-010 commercial homepage

- **Reuse.** Switched the homepage to the approved commercial shell links and extended the existing hero and section components to accept content. Reused the service, contact, project, and profile records. Shared BRL formatting with the service details.
- **Decisions.** Used the neutral scaffold styles for M1 and wrote provisional Brazilian Portuguese copy. Replaced the prototype controls with an illustrative photography site and a static checklist. The showcase presents the sole approved project as a text entry. The project detail and complete navigation are tracked in AMSAF-024 and AMSAF-012.

## 2026-11-08 — AMSAF-011 professional portfolio

- **Reuse.** Composed the page in the existing profile route group with the professional shell, shared hero and section components, and the approved profile and project records.
- **Decisions.** Kept the required section headings and navigation anchors for skills and for experience and education. Used a short availability note for each section while its content records are empty. The project row links to its approved slug, with the detail page tracked in AMSAF-024.

## 2026-11-08 — AMSAF-023 contact page

- **Reuse.** Used the existing commercial layout, hero, and approved WhatsApp destination. Reused the homepage contact heading and added brief guidance on what to share in the first message.

## 2026-11-08 — AMSAF-024 project detail pages

- **Reuse.** Composed the shared detail page with the existing professional detail layout, hero, and content sections. The detail and metadata use the same project record as the portfolio listing.
- **Decisions.** Prerendered the approved project slugs and disabled runtime generation for other slugs. The initial Emilly Araújo Fotografia record supplies the title, summary, and context. Optional content renders only when its approved record includes it.

## 2026-11-08 — AMSAF-012 public navigation and contact

- **Reuse.** Kept the approved shell links, catalog-driven service selector, and shared WhatsApp destination. Added the project detail link to the homepage showcase and used the same slug-based path builder in both project listings.

## 2026-11-08 — AMSAF-013 automated structural checks

- **Reuse.** Added catalog and link assertions to the existing Node-based Vitest suite. The service tests check the route values used by the homepage and selector and the WhatsApp link used by service records. The project tests use the existing slug lookup and detail path builder.
- **Validation scope.** The tests exercise data and URL helpers. AMSAF-014 covers the rendered routes.

## 2026-11-08 — AMSAF-014 M1 verification

- **Reuse.** Extended the local navigation smoke check to compare rendered headings, prices, scopes, keyboard focus, and viewport layout with the approved M1 inventory. Reviewed the rendered copy and screenshots across the eight public pages.
- **Rework.** The unknown project URL exposed the English framework fallback. Added a Brazilian Portuguese root 404 using the shared hero and a keyboard-accessible link to the homepage.

## 2026-11-08 — EPIC-02 planning

- **Evidence and reuse.** Used the Claude visual audit and committed reference inventory alongside the verified M1 baseline. Checked the existing graph report against the root styles, route layouts, shared shell, and page components. The plan reuses these components and the existing catalog and project records.
- **Decisions.** Recorded the approved dark theme for both audiences, the wordmark, and the mobile disclosure. Kept AMSAF-015 as the approval gate and assigned AMSAF-025 through AMSAF-038 to exploration, implementation, and validation. The 404 shell treatment has its own acceptance checks.
- **Open.** Font candidates and exact visual specifications need approval. The page tasks use approved content and document the image omissions. M3 owns creative interactions.

## 2026-11-08 — AMSAF-025 typography exploration

- **Effort.** Compared three OFL typography systems in a standalone specimen page that uses approved Portuguese copy on the reference dark palette. Recorded screenshots with headless Edge through a scratch CDP script, measured Latin WOFF2 payloads from the Google Fonts CSS2 files that `next/font` self-hosts, and verified licences against the Google Fonts repository.
- **Reuse.** Used the installed Next.js font data for weights and axes, the M1 service and profile records for specimen copy, and the audit's sampled colors. Kept the specimens in `docs/` so the application and its dependencies are unchanged.
- **Decisions.** The owner accepted the committed PDFs as the visual reference, opened the choice to licensed alternatives to the prototype, and confirmed an editorial professional portfolio on the universal dark theme. Recommended Geist with Geist Mono for its neutral fit and 28.7 KiB critical payload, with Bricolage Grotesque and Instrument Sans as the alternative.
- **Rework.** Relabelled the M2 visual audit so its 2026-11-08 observations stay intact while superseded and resolved recommendations are marked. The committed backlog and design system already linked to the audit, which was not yet in Git.
- **Follow-up.** AMSAF-015 records the owner selection, type scale, arrow icons, and loading approach.

## 2026-11-08 — AMSAF-015 visual specification

- **Effort.** Recorded the owner's M2 approvals and turned them into an implementation-ready specification in the design system. It covers color roles, tested contrast pairings, local font files and loading, a responsive type scale, spacing and width, radii, responsive layout rules, and component states. Compiled the documented token block with the project's Tailwind 4.3.3 to confirm that the utilities generate.
- **Reuse.** Kept the existing Tailwind token names (`canvas`, `surface`, `surface-muted`, `border`, `content`, `content-muted`, `content-subtle`, `focus`) and the current component breakpoints, so AMSAF-026 changes values rather than component contracts. Reused the AMSAF-025 measurements, specimens, and licence checks.
- **Decisions.** The approved accent measures 4.44:1 on surfaces, so small accent text uses a derived `accent-text` tint. The pressed contact fill stays lighter than rest to keep dark labels at 4.5:1 or above. Adopted the weight-only Bricolage file shown in the approved specimens. Local hosting removes the build-time Google Fonts request noted in AMSAF-025. Only the commercial and portfolio headers use the mobile disclosure, because the service and project headers fit on one row at 320 px.
- **Rework.** Updated the typography exploration with the outcome. Its System A recommendation was not adopted. Marked the audit's sampled accent, pill buttons, focus, and spacing items as resolved or superseded. During documentation review, aligned the compact desktop action with the shared 44 px target minimum and replaced generated screenshot links with viewport reproduction instructions.
- **Open.** Six decisions remain in the design system: the professional brand presentation, the preview mock palette, section label and tag copy, the highlighted hero word, the official WhatsApp logo, and the Bricolage optical-size axis.

## 2026-11-08 — AMSAF-026 visual foundations

- **Reuse.** Applied the AMSAF-015 Tailwind tokens through the existing global stylesheet, root layout, shell, hero, sections, and shared service detail. Used the Latin WOFF2 files from the approved typography specimen and included their OFL licences. Kept the M1 markup, content, destinations, and route layouts.
- **Rework.** Retained the existing process step label size with the approved body font after the display title size caused “Desenvolvimento” to extend beyond its column at 1280 px. AMSAF-032 owns the process hierarchy.
- **Validation and approval.** Recorded production browser and npm checks in the [AMSAF-026 backlog entry](BACKLOG.md#amsaf-026--apply-the-approved-visual-foundations). The owner visually approved the dark foundation, typography, responsive spacing, and accessibility improvements within the task scope. AMSAF-026 is Done.

## 2026-11-08 — AMSAF-027 wordmark and responsive header

- **Reuse.** Kept `SiteShell`, the existing route-specific destinations, and the M2 font, color, and focus tokens. The commercial and portfolio headers use the same navigation markup at all widths. A small client component owns disclosure state and keyboard handling. Service and project layouts use the shared wordmark with their existing return link.
- **Decision.** Recorded the approved shared `amsaf.` wordmark and the professional link name in the design system. Used the specified blue WhatsApp action and local SVG icons in the header.
- **Validation.** The production build passed Edge checks at 320, 375, 1024, and 1280 px across all four header compositions. Mobile checks verified touch and keyboard operation, Escape focus return, target sizes, and exclusion of collapsed links from the accessibility tree and tab order. The M1 regression pass covered all eight public routes at 320 and 1280 px. Lint, typecheck, eight automated tests, production build, Prettier with `--end-of-line auto`, and `git diff --check` passed. See the [AMSAF-027 backlog entry](BACKLOG.md#amsaf-027--refine-the-wordmark-and-responsive-header) for results and reproduction steps.
- **Approval.** On 2026-11-08, the project owner visually approved the unified wordmark, desktop headers, mobile disclosure and focus behavior, and single-row service and project headers. Existing navigation destinations and M1 behavior were verified. The owner requested no corrections. AMSAF-027 is Done.

## 2026-11-08 — AMSAF-028 shared footers

- **Reuse and decisions.** Reused the existing linked wordmark in the shared footer. Kept the current surface, border, and vertical padding, and used the existing spacing scale between the wordmark and navigation. The route layouts continue to supply the commercial, service, profile, and project destinations. The footer stacks below 768 px and uses the shared container to align the desktop row.
- **Validation.** All eight routes passed footer checks in headless Edge 157 at the four requested widths and at both sides of the 768 px breakpoint. The AMSAF-027 header regression checks passed. Lint, typecheck, eight tests, the production build, and Prettier with `--end-of-line auto` passed. See the [AMSAF-028 backlog entry](BACKLOG.md#amsaf-028--refine-shared-footers) for accessibility measurements and local review steps.
- **Approval.** On 2026-11-08, the project owner approved the commercial and professional footers on desktop and mobile, including the shared live wordmark, responsive layout, existing links and destinations, spacing, typography, visual hierarchy, and accessible keyboard focus. The owner requested no visual changes. AMSAF-028 is Done.

## 2026-11-08 — AMSAF-029 shared actions and section headings

- **Reuse and decisions.** Reused the M2 action target and global focus outline in `ActionLink` and wired the existing hero to accept action variants. Used the existing contact copy and destination with the approved generic chat icon. Kept section headings stacked by default and used the split treatment on the homepage services heading. The optional label renders only when supplied because public wording still needs approval.
- **Validation.** Verified action states and destinations and the split breakpoint in headless Edge. Checked the optional label and section reading order with a static render. See the [AMSAF-029 backlog entry](BACKLOG.md#amsaf-029--define-shared-action-and-section-treatments) for the check results and preview steps.
- **Approval.** On 2026-11-08, the project owner visually approved the shared action and section treatments. AMSAF-029 is Done.

## 2026-11-08 — AMSAF-030 homepage hero, preview, and checklist

- **Reuse.** Kept the shared `Hero` and `ActionLink` hierarchy and extended `ContentSection` with an opt-in layout for content beside the introduction. The homepage keeps the M1 copy, destinations, and section order.
- **Decisions and rework.** The first pass used the dark tokens throughout the preview and left the heading unaccented. The correction applies the approved independent mock palette and highlights only “seu trabalho” in the approved blue. The reserved `estudio.example` address is decorative and the visible caption identifies the mock site.
- **Approval.** The project owner approved the corrected desktop and mobile captures on 2026-11-08. AMSAF-030 is Done.
- **Validation.** Reviewed desktop and mobile captures and verified the responsive composition, keyboard links, and static content in Edge. The eight-route M1 smoke check and build checks passed. See the [AMSAF-030 backlog entry](BACKLOG.md#amsaf-030--refine-the-homepage-hero-preview-and-checklist) for widths and results.

## 2026-11-09 — AMSAF-031 homepage offers and maintenance

- **Reuse and decisions.** Reused the shared section, catalog, BRL formatter, M2 tokens, and action variants. Kept monthly amounts with each service and grouped the existing terms in one panel below the offers. Kept scope numbers decorative within ordered lists and retained each details link's service-specific accessible name through `ActionLink`.
- **Rework.** Limited `ActionLink` transitions to text color, background color, and border color after the Edge check found that the existing utility also animated the focus outline color.
- **Visual decision.** Used 42 px for prices in the four-column grid. The 48 px desktop token exceeded the inner width of the cards for the longer BRL amounts at 1280 px. The narrower layouts use the fluid price token.
- **Approval.** On 2026-11-09, the project owner visually approved the homepage offers and maintenance treatment at 1280 and 375 px. AMSAF-031 is Done. See the [AMSAF-031 backlog entry](BACKLOG.md#amsaf-031--refine-homepage-offers-and-maintenance) for validation evidence.

## 2026-11-09 — AMSAF-032 homepage work, process, and developer sections

- **Reuse and decisions.** Kept the changes in the homepage route and reused the project records, verified profile, M2 tokens, `ContentSection`, and secondary `ActionLink`. Made the full case study card actionable with the existing project title as its accessible name. Retained body-size process titles to accommodate “Desenvolvimento” in five columns and gave the display numerals the visual emphasis.
- **Validation.** Reviewed the 1280 and 375 px Edge captures and checked the target sections across seven viewport widths. The eight-route smoke pass and npm checks are recorded in the [AMSAF-032 backlog entry](BACKLOG.md#amsaf-032--refine-homepage-work-process-and-developer-sections).
- **Approval.** On 2026-11-09, the project owner visually approved the homepage work, process, and developer sections on desktop and mobile. AMSAF-032 is Done.

## 2026-11-09 — AMSAF-033 shared service detail layout

- **Reuse and decisions.** Applied the Landing Pages composition in the existing `ServiceDetail` for all four routes. Used each catalog path for the route label and retained the approved return link in the shared shell. Kept the scope list and made its numerals decorative. Reused the BRL formatter, M2 tokens, and contact `ActionLink` with its generic chat icon.
- **Validation.** Checked all four production routes in Edge at seven widths, including selector state and activation, text and prices, summary order, and WhatsApp states. The [AMSAF-033 backlog entry](BACKLOG.md#amsaf-033--refine-the-shared-service-detail-layout) records the npm and browser results.
- **Approval.** On 2026-11-09, the project owner visually approved `/landing-pages`, `/portfolios`, `/institucionais`, and `/comerciais` on desktop and mobile. AMSAF-033 is Done.

## 2026-11-09 — AMSAF-034 contact page and homepage invitation

- **Reuse and decisions.** Centered the existing contact `Hero` and added an opt-in centered `ContentSection` heading layout for the homepage invitation. Reused the approved typography, spacing, and WhatsApp action. The dedicated page retains its single main action, and the homepage keeps the guidance link after the primary action. The footer supplies the closing rule on the dedicated page.
- **Validation.** Checked both contact surfaces across eight viewport widths in Edge and ran the eight-route smoke check and npm checks. See the [AMSAF-034 backlog entry](BACKLOG.md#amsaf-034--refine-contact-and-the-homepage-contact-invitation).
- **Approval.** On 2026-11-09, the project owner visually approved `/contato` and the homepage contact invitation on desktop and mobile. AMSAF-034 is Done.

## 2026-11-09 — AMSAF-035 professional portfolio

- **Reuse and decisions.** Kept the professional shell and profile and project records. Extended the existing name `Hero` variant for the split introduction and added an opt-in editorial layout to `ContentSection`. Used the approved surface and primary `ActionLink` for the closing return to services. The availability notes remain in place and the verified project row omits absent metadata.
- **Validation.** Checked the production portfolio at seven widths in Edge, ran the eight-route smoke check, and recorded npm results in the [AMSAF-035 backlog entry](BACKLOG.md#amsaf-035--refine-the-professional-portfolio).
- **Approval.** On 2026-11-09, the project owner visually approved `/portfolio` on desktop and mobile. AMSAF-035 is Done.

## 2026-11-09 — AMSAF-036 shared project details

- **Reuse and decisions.** Applied the professional split introduction and editorial section rows to the existing project detail route. Reused the approved surface and primary action for the return band, keeping the original destinations. The existing record still controls whether optional text, links, or images render.
- **Validation.** Checked the production detail page and unknown slug in Edge at seven widths, ran the eight-route smoke check, and recorded npm results in the [AMSAF-036 backlog entry](BACKLOG.md#amsaf-036--refine-shared-project-details).
- **Approval.** On 2026-11-09, the project owner visually approved the Emilly Araújo Fotografia project detail page on desktop and mobile. AMSAF-036 is Done.

## 2026-11-09 — AMSAF-037 commercial shell for the 404

- **Reuse and decisions.** Wrapped the existing root fallback hero in `CommercialLayout`. The shell owns the main landmark and skip link, and the recovery copy, metadata, and destination stay in the fallback.
- **Validation.** Checked both unknown URL cases in Edge at five widths and ran the eight-route smoke check and npm checks. See the [AMSAF-037 backlog entry](BACKLOG.md#amsaf-037--align-the-404-page-with-the-commercial-shell).
- **Approval.** On 2026-11-09, the project owner visually approved the unknown top-level URL and unknown project slug fallbacks on desktop and mobile. AMSAF-037 is Done.

## 2026-11-09 — AMSAF-038 M2 visual verification

- **Scope and evidence.** Reviewed the eight public routes and both localized fallback URLs in the production build with Edge at 320, 375, and 1280 px. Recorded the route matrix, screenshots, and README checks in the [AMSAF-038 backlog entry](BACKLOG.md#amsaf-038--verify-the-complete-m2-visual-identity).
- **Finding.** Axe flagged the homepage project link because the accessible name omitted the visible summary. The default Prettier command reports existing Windows line-ending differences and passes with automatic line-ending detection.
- **Approval.** On 2026-11-09, the project owner visually approved the eight public routes and both 404 scenarios at 320, 375, and 1280 px.
- **Correction and closure.** Removed the homepage project link's title-only name override so the visible title and summary supply its accessible name. The 30-case Edge rerun found no axe violations or incomplete results, verified keyboard activation, and produced pixel-identical captures. Lint, typecheck, eight tests, and the production build passed. AMSAF-038 is Done.

## 2026-11-13 — Hero experiment mobile navigation

- **Finding.** In a local production build, WebKit delivered the tap and opened the native dialog, but the entrance transition could leave it at opacity 0. Disabling that transition made it visible. On close, WebKit reported no CSS `overlay` support and immediately hid the dialog after `close()`.
- **Decision.** Reused the native dialog and the existing 240 ms opacity fade. Close and Escape keep the dialog modal through the fade, preserving the focus and scroll lock. Link activation closes immediately so navigation can proceed. Reduced motion skips both fades.
- **Validation.** Playwright WebKit and Edge passed the production navigation checks at 320, 375, 768, 1024, and 1280 px. Desktop header captures matched the baseline at both desktop widths. Lint, typecheck, all eight tests, the production build, and `git diff --check` passed. Physical iPhone Safari verification is pending.

## 2026-11-13 — Mobile navigation slide

- The project owner confirmed that mobile navigation worked on a physical iPhone after the development origin was configured. The shared header now slides only the navigation panel, using the existing native dialog and animation API. Opening takes 280 ms and closing takes 240 ms. If dismissed during opening, the panel reverses from its current position.
- Playwright WebKit and Edge passed at 320, 375, 768, 1024, and 1280 px. Checks covered repeated dismissal, focus restoration, reduced motion, scroll lock, and panel scrolling in a 230 px tall viewport. Desktop header captures matched the fade version at 1024 and 1280 px. Both browsers completed the animations over the LAN. Lint, typecheck, all eight tests, and the production build passed. The new motion awaits visual approval on the physical iPhone.

## 2026-11-13 — Mobile navigation slide and fade

- The Emilly portfolio header uses a 4 px translation and opacity together. The AMSAF panel now moves 8 px while fading, with a 300 ms entrance and a 260 ms exit. Dismissal during opening preserves both the current position and opacity. The native dialog stays open until the exit finishes.
- Playwright WebKit and Edge passed at 320, 375, 768, 1024, and 1280 px, including interrupted opening, repeated dismissal, focus restoration, and reduced motion. Desktop header captures matched the baseline. Both browsers completed playback over the LAN. Lint, typecheck, all eight tests, and the production build passed. Physical iPhone visual approval is pending.

## 2026-11-13 — Experimental Hero tablet composition

- **Decision.** From 48rem up to the existing 72rem wide Hero breakpoint, reuse the wide layout's absolute card layer and the existing artwork and float keyframes. Offset and size each card independently, cap sizes on shorter screens, and keep the strongest crops on opposite corners. Phone, header, and wide composition styles are preserved.
- **Validation.** Captured before and after views at 768, 820, 912, and 1024 px in portrait and at 1024 × 768 in landscape. Browser checks found no horizontal overflow at the requested widths and no tablet card overlap with the headline, copy, or actions. Edge and WebKit verified floating motion, reduced motion, card focus, and touch activation of the two actions. Lint, typecheck, eight tests, and the production build passed. Tablet visual approval is pending.

## 2026-11-13 — Experimental Hero tablet depth

- **Rework.** The first tablet pass left the depth layer hidden. Restored all five existing decorative cards at 48rem through just below 72rem. Two sit above the headline, two crop at the side edges, and one sits below the actions. Reused the desktop drift timing and reduced its amplitude on tablets. Phone navigation, phone layout, and wide layouts retain their existing styles.
- **Validation.** Reviewed before and after screenshots at 768 × 1024, 820 × 1180, 912 × 1368, and 1024 × 768, with 1280 × 800 as the desktop reference. Edge and WebKit confirmed layer counts, CTA hit targets, no horizontal overflow, and static depth cards under reduced motion. Lint, typecheck, eight tests, and the production build passed. Tablet visual approval is pending.

## 2026-11-13 — Approved Hero consolidation

- **Approval.** The owner confirmed physical iPhone Safari navigation and approved the tablet screenshots. The earlier pending notes and interim animation timings above are superseded. The final menu slides and fades together over 24 px (550 ms in, 450 ms out). Dismissing during entry starts from the current offset and opacity. The native dialog retains focus containment and scroll lock through exit. The Hero keeps its four foreground cards and five decorative depth cards across the tablet range.
- **Cleanup.** Removed unused grid rules from the experiment and limited the LAN hostname to the Next.js development-server phase. A dev asset accepted the configured origin (200) and rejected an unlisted origin (403). The production build manifest omits the allowlist.
- **Validation.** Edge and WebKit checked the production Hero at 320, 375, 768, 820, 912, 1024, 1280, and 1440 px. Verified tablet layer counts, unobstructed action targets, no horizontal overflow, reduced motion, touch and keyboard operation, visible focus, focus restoration, short-menu scrolling, and interruption without a jump in offset or opacity. The CSS cleanup produced identical static captures at all eight widths. Edge also checked all eight public routes and the root 404 at 320 and 1280 px for landmarks, indexing, and overflow, plus skip-link and menu focus at 320 px. Lint, typecheck, all eight tests, build, formatting with automatic line endings, and `git diff --check` passed. Physical iPhone approval is from the owner; this consolidation did not repeat the device test.
- **Backlog.** AMSAF-027 remains Done; this is a regression check of its shared navigation. The experiment provides scoped evidence for AMSAF-016. It does not authorize replacing the commercial homepage Hero or closing the broader M3 interaction task.

## 2026-11-13 — Experimental Hero cinematic entrance

- **Decision.** Keep the entrance in the Hero route. Inner card wrappers handle the one-time approach; the existing outer perspective and ambient drift continue throughout. Breakpoints hide decorative and foreground cards without restarting their entrance timelines. The temporary starfield reuses the galaxy lab's seeded random helper and fades away before the approved resting view. Content stays readable and actionable throughout, and reduced motion renders the resting view immediately.
- **Validation.** Edge and Playwright WebKit checked both card layers, settled composition, overflow, and CTA hit targets at 320, 375, 768, 820, 912, 1024, 1280, and 1440 px. Both checked reduced motion during playback, resize after completion, CTA activation, the mobile menu, and continuity into ambient drift. Edge checked CTA tab order, and WebKit checked visible focus and Enter activation with the link focused. The public route smoke checks, lint, typecheck, eight tests, and production build passed.
- **Review.** This first pass awaits visual approval. Representative desktop, tablet, and mobile frames were captured at 0, 550, 850, and 1800 ms.

## 2026-11-13 — Experimental Hero entrance correction

- **Diagnosis.** Visual review rejected the first pass. The previous ease had a steep initial slope, so the 1280 px upper-left card traveled 4.69 px in its first 1% of playback. The 160 ms foreground stagger made those starts distinct. Entrance, perspective, and drift used separate properties or elements, and the entrance had no JavaScript update loop. The animated depth blur added rendering work.
- **Correction.** Use a curve with zero start and end slope, reduce travel, and tighten the foreground stagger to 55 ms. The depth wrapper now animates only scale, translation, and opacity; the original blur remains fixed. No resting styles or mobile navigation changed. The last foreground card settles at 1345 ms, 105 ms earlier than in the first pass.
- **Evidence.** Edge and Playwright WebKit sampled motion, CTA hit targets, overflow, and reduced motion at 375, 820, and 1280 px. The 1280 px launch moved only 0.024 px in its first 1%. In 4× CPU-throttled Edge traces, dropped-frame events changed from 130/140/144 to 52/52/45 at those widths. Normal-speed results varied and did not show a consistent frame-pacing improvement. The captures sample the animation timeline; physical iPhone performance and visual approval are pending. Lint, typecheck, all eight tests, and the production build passed.

## 2026-11-13 — Experimental Hero wordmark introduction

- **Decision.** Animate the existing header wordmark in place. Measure its glyph bounds once, reveal the letters and blue dot with stepped clipping, and use a transform to return the same text to the header. The approved card and content animations start 1370 ms into the sequence with their existing keyframes and timings. The shared header markup, resting layout, and ambient drift are unchanged.
- **Interaction.** Focus, pointer input, scrolling, resizing, or a change in motion preference settles the intro without replaying it. Reduced motion shows the resting scene immediately. The initial hiding rule expires if hydration does not run.
- **Review.** Captured mobile, tablet, and desktop playback for visual approval. Lint, typecheck, all eight tests, and the production build passed.

## 2026-11-14 — Approved Hero cinematic introduction

- **Approval and scope.** The owner approved the full sequence on `/experimentos/hero`: background, centered typing of the existing wordmark and blue dot, flight to the header, then the overlapping card and content entrances. The sequence settles at approximately 2.82 seconds. The route reuses the commercial header, action links, seeded randomness, and existing ambient motion. The commercial homepage and professional portfolio remain separate.
- **Lifecycle.** Strict Mode's first cleanup cancels its timers, listeners, and pending font work while leaving the next setup eligible to start. Cleanup after playback starts settles the composition. The intro measures the live header layout after fonts are ready, and a resize during playback settles it rather than using stale coordinates. The CSS fallback reveals the page if hydration is delayed or unavailable; playback cannot hide it again after that reveal.
- **Isolation.** The separate shared return-header width change, unused galaxy preset, and earlier documentation edits remain outside the proposed introduction commit. The temporary Fast Refresh probe was removed after confirming that an in-place component edit preserves the settled page without replay.
- **Validation.** Both Playwright regressions passed against an isolated `next dev` server with App Router Strict Mode: direct navigation and full reload each played once; resizing interrupted active playback and did not restart a settled intro. Edge and WebKit production checks at 320, 375, 768, 820, 912, 1024, 1280, and 1440 px verified centering, wordmark landing within 0.1 px, and unobstructed actions. The prior approved build (`1a3d799`) matched the resting captures, apart from scattered one-level color differences in two wide Edge images. Both engines passed reduced motion before and during playback, focused skip-link activation, Escape, touch menu and contact access, and both action destinations. Physical iPhone testing was not repeated. Lint, typecheck, frontend formatting with automatic line endings, eight Vitest tests, production build, and `git diff --check` passed.
- **Additional checks.** Firefox also matched the prior resting captures and passed the production animation and geometry checks at all eight widths. The broader Markdown formatting check still flags the pre-existing formatting in the architecture, backlog, and design system documents.


## 2026-12-04 — Approved backlog restructuring and AMSAF-039

- **Authorization and stage.** The owner explicitly approved execution of the reassessment. Structural M1 and shared foundations remain delivered; only the homepage Hero has final section-level approval. There is no immediate publication deadline. AMSAF-016 stays Done without source changes or redesign.
- **Backlog.** Applied Design → Functionality → Quality Assurance → Publication. Reopened AMSAF-031 through AMSAF-038 as Planned with reasons and preserved November evidence. Existing IDs 001–038 remain; added 039–044 and the requested homepage checkpoint AMSAF-045. Named subtasks independently track presence/checklist, services/maintenance, work/process/about, invitation/contact and individual pages. AMSAF-038 remains global visual consolidation. AMSAF-017/022 now belong to Publication; minimal panel-runtime feasibility remains with AMSAF-018 to avoid circular dependencies.
- **AMSAF-039.** Done. Used installed Impeccable 4.13.2 init/document workflows against approved repository facts and the owner's approval round. Created PRODUCT.md (schema 1), DESIGN.md (canonical scan-mode frontmatter/sections), .impeccable/design.json (schema 2), and docs/FRONTEND_WORKFLOW.md. Explicit precedence preserves the detailed design system's approval provenance and prevents the portable snapshot becoming a competing aesthetic. No new creative metaphor, color ramp, component or identity choice was invented. Optional buildPath is unset, local hook consent preserved, Live injection deferred under the no-source-edit restriction.
- **Preparation.** Added docs/AMSAF-040.md with the existing #presenca-digital implementation, exact Portuguese copy, five static items, responsive split, constraints, independent acceptance and blockers. AMSAF-040 is Planned and next actionable; no implementation is authorized by its preparation.
- **Reconciliation.** Updated README, roadmap, architecture, design system and Hero handoff to remove the immediate-publication sequence, narrow historical approval scope, clarify the Hero exception to shared flat-surface guidance, and defer exact dependency versions to the lockfile. Historical handoff milestones and original criteria remain traceable.
- **Validation.** Impeccable context resolved and loaded both root records for frontend; design-lookup found the extracted tokens and sidecar components. Doctor reported only the non-blocking design-md-sprawl map behavior. Scoped Prettier, whitespace and documentation-integrity checks passed. Verified 45 unique IDs, original M1 and historical evidence, links and current statuses/phases; all 84 tracked frontend files were byte-identical. Application tests/build and rendered QA were not repeated because this task changed documentation only.
- **Boundaries and pending decisions.** No application code, Hero, deployment, Graphify output, staging, commit or push changed. Final AMSAF-040 composition and future provider/content decisions remain in their own tasks. No unresolved decision blocks closing AMSAF-039.


## 2026-12-04 — AMSAF-040 isolated responsive prototype

- **Owner direction.** Editorial Convergence and its abstract website illustration were rejected. The owner explicitly authorized original Direction 02 Convergence Map for desktop and Direction 01 Editorial Passages for mobile, with tablet based on readable space. This supersedes the prior image-led exploration for this prototype only; no standing Impeccable buildPath was set. AMSAF-040 remains In progress and AMSAF-016 remains Done.
- **Reuse and boundary.** Added only the experimental route `frontend/src/app/experimentos/presenca-digital/` and a browser test. HomeLayout, approved Hero, current homepage server elements and exact copy are reused by an experiment-only adapter that guards the current synchronous ContentSection shape. Production page/components/configuration were not edited. This seam is intentionally temporary and is not proposed as a production API.
- **Composition and motion.** One semantic list becomes an open five-node convergence map at 1120px usable container width, approximately 1184px viewport with current gutters. Below that, editorial passages retain readable width, restrained developing marks and natural content height. Five measured SVG paths converge at a common point. Passive scroll plus a single scheduled frame computes progress from current geometry, handles reverse/jump/resize, and keeps text visible. Reduced-motion and no-JS states are complete and static. No pinning, dependencies or shipping raster assets.
- **Rework.** The current `*.css` Tailwind loader produced undefined CSS Module class exports; switched the new route to prefixed CSS following existing labs rather than changing global build configuration. Corrected adapter key/purity issues found by lint and tightened normalized no-JS connector geometry before final captures. These changes never touched the production Hero or adjacent sections.
- **Evidence.** Production build, typecheck, lint, eight unit tests and six new Edge E2E tests passed. Eleven widths 320–1440 had no horizontal overflow, item collisions or page errors; preserved exact copy/semantics and noindex. Rendered Hero, unchanged subsequent sections and footer outerHTML matched production. All 84 existing tracked frontend files remained byte-identical. One Impeccable detector pass returned []. Scoped Prettier and whitespace checks passed.
- **Review artifacts.** docs/AMSAF-040-PROTOTYPE.md records architecture, behavior, limits and actual browser captures/video in docs/qa/amsaf-040-2026-12-04/. Impeccable surface brief records the pinned direction and explicitly excludes rejected comps. Physical mobile, other browser engines, full axe/screen-reader and formal performance validation remain untested. Owner rendered visual acceptance and any production replacement remain pending. No commit, push, deploy or Graphify regeneration.

- **Independent finish review.** Fresh-context Impeccable reviewer returned **ship**, scoped to readiness for owner review of the isolated functional prototype. Desktop/mobile/tablet, no-JS and full-page captures were inspected; no material fixes identified in that scope. Final owner visual acceptance remains pending and AMSAF-040 stays In progress.

## 2026-12-07 — AMSAF-040 static editorial redesign

- **Owner instruction.** Replaced the rejected convergence direction with the requested static editorial list on the homepage. Explicit visual approval is pending; AMSAF-040 remains In progress and AMSAF-016 remains Done. No animation phase is authorized or implemented.
- **Reuse and scope.** Preserved ContentSection, the existing 1024px split, container/gutters, typography/color/spacing tokens, anchor, exact copy and semantic list. Only the presence block changed in Home; Hero and adjacent sections are unchanged. Open rows, fine rules, secondary numbering and bounded text measure replace the five cards. Tablet/mobile stack naturally in the same order.
- **Removed complexity.** Deleted the experimental client prototype and stylesheet, including paths, hub and scroll/resize behavior. The review alias now renders Home directly, replacing the temporary adapter without duplicated content or a new abstraction/dependency.
- **Evidence.** Lint, production build, typecheck, eight unit tests and final 16 Edge E2E tests passed. Static tests cover nine widths 320–1440px, no overflow, exact text/order, visible rows and no motion; no-JS checks cover 375/820/1440. The default Chromium binary was absent; used an ephemeral Edge configuration. A first parallel run had one Hero intro timing failure; the final serial run passed all unchanged Hero tests without edits. Detector returned `[]`. Six final section/context screenshots were opened and reviewed. See [static review](AMSAF-040-STATIC.md).
- **Context and limits.** Consulted the existing Graphify report and verified source, without regeneration. Impeccable guided the local established-world composition and finish review. DESIGN.md and its sidecar remain unchanged; no token drift was repaired. Physical devices, other engines, screen-reader/axe and formal performance checks are outside this iteration. No staging, commit, push or deployment.

- **Independent finish review.** Fresh-context Impeccable reviewer returned **ship** for readiness for owner review of the static section, with no material fixes; all six final captures reviewed. No QUALITY BAR card was supplied; established identity and the pinned direction were the reference. Final owner acceptance remains pending. Scoped application/test formatting, test-file ESLint and `git diff --check` passed.

## 2026-12-07 - AMSAF-040 Exploration 4 static cards

- **Approved change.** The latest attached owner request approves new exact marketing content and Exploration 4, superseding the previous five-item checklist, editorial dividers and convergence direction. Rendered visual acceptance still requires owner validation; AMSAF-040 stays In progress, and Hero AMSAF-016 stays Done. No interaction/animation continuation or deployment is authorized.
- **Implementation and reuse.** Added a route-local DigitalPresence server component and prefixed CSS; Home replaces only its presence block. Reused site width/gutters, fonts, colors, focus and 10px radius without global or shared API changes. Centered heading/intro, 24px card titles, natural equal-height CSS Grid: four columns from 1280px, 2x2 from 768px, native proportional 82% scroll track below 768px with next-card peek. Local padding 20/28px protects text wrapping; cards stay non-clickable and flat. Review alias still reuses Home.
- **Static boundary.** Initial segmented mobile indicator and 01/04 counter are decorative, not synchronized after scrolling. This explicit deferred-interaction limitation is visible in last-card evidence and documented, not claimed as complete carousel behavior. Native keyboard scroll and no-JS content remain usable; no client state, listeners, carousel package or animation added.
- **Evidence.** All three supplied PDF pages rendered and inspected; archived reference in docs/references. Exact H2/intro/four titles/four descriptions checked independently against the owner's attachment. Fifteen initial Edge browser tests passed including three unchanged Hero regressions; after padding adjustment all 12 presence tests passed, then three representative integration-capture tests passed after correcting sticky-header capture geometry. Eight widths 320/375/768/820/912/1024/1280/1440 verify fonts, equal heights, no unintended page overflow, text bounds, keyboard access and mobile peek; no-JS 375/820/1440 passed. Lint/build/typecheck/eight unit tests passed. Detector returned []. Existing tracked frontend files are byte-identical to the iteration baseline except Home's presence composition. See [current report](AMSAF-040-CARDS.md) and 13 final captures.
- **Limits and documentation.** Preserved prior records as historical, updated current backlog/architecture/roadmap/detailed design context, and left global portable token files unchanged. Consulted the existing Graphify report without regeneration. Physical devices, other engines, assistive technology/axe and formal performance remain untested. No staging, commit, push or deployment. Temporary Edge test config removed.

- **Independent finish review.** Fresh-context Impeccable reviewer opened all three PDF reference pages and 13 final captures, returning **ship** for readiness for owner static visual review, with no material fixes. Reference/font wrapping and the intentionally initial mobile indicator remain scoped adaptations. Final owner approval is pending. Scoped Prettier, test-file ESLint and `git diff --check` passed.

## 2026-12-07 - AMSAF-040 final heading accent

- **Approval and change.** The owner approved the static visual section subject to highlighting only “percebida.”. Added an inline inherited-typography span with existing text-accent (#3973FF). No new style, token, effect or interaction. AMSAF-040 stays In progress by explicit instruction; no task completion flags changed.
- **Verification.** Edge before/after measurements at 320/375/768/820/912/1024/1280/1440px preserve heading/card bounds, font properties and line wrapping, with no page overflow. Only subpixel glyph rounding up to 1/64px occurs horizontally. Accent/canvas contrast 4.69:1 at every width meets large-text requirements. Opened all eight updated captures under docs/qa/amsaf-040-accent-2026-12-07/. Scoped Prettier/ESLint and git diff --check passed; prior build/broader suites were not repeated for this color-only adjustment.
- **Boundary.** Source hashes show only digital-presence.tsx changed; Hero, all other components and section CSS are byte-identical. Updated static acceptance evidence in the implementation report/backlog and current approval summaries. Carousel synchronization/animations remain deferred; no deployment, commit or push.

## 2026-12-07 - AMSAF-040 approved static copy and commit

- **Owner decision.** Apply “Gere oportunidades.” and the explicitly clarified “Mostre seu valor.”, preserving every description, the blue “percebida.” accent and existing typography/spacing. The first “Mostre seu diferencial.” wording still required two lines in 247/253px desktop content widths; the owner chose “Mostre seu valor.” after the conflict was reported. No layout compromise, nowrap, font adjustment or truncation was introduced.
- **Verification scope.** Browser tests cover all eight established widths, one-line desktop headings, aligned headings/descriptions, equal card heights, native mobile/no-JS access and Hero regressions. Exact source comparison checks only the approved two title changes; section CSS, Hero and other source files remain unchanged in this copy iteration.
- **Commit boundary.** Explicit authorization covers the complete approved static section, current review alias, relevant tests, selected reference, final captures and AMSAF-040 documentation. Only scoped content in shared documents is included. Prior AMSAF-039 setup, global backlog/roadmap restructuring, Hero handoff changes and historical discarded explorations remain local. AMSAF-040 stays In progress for synchronization, animations and final QA. No push or deployment.

- **Final results.** All 15 Edge browser tests and eight unit tests passed on the final approved copy. Lint, production build, typecheck, scoped Prettier and whitespace checks passed. All 13 final section/context/native-scroll captures were inspected. Desktop 1280/1440 headings are each one line with aligned description starts; no CSS or typography change was required.

## 2026-12-07 - AMSAF-040 native mobile carousel

- **Authorization.** The owner authorized functional mobile carousel implementation over approved static commit cdb702e, with no redesign, new commit, push, deployment or animation continuation. AMSAF-040 remains In progress pending functional validation/final QA.
- **Reuse and boundary.** Kept section/card content server-rendered and introduced only PresenceCarousel around the track/position display. Retained every content string and visual token. Changed mobile proximity snap to mandatory; desktop/tablet overrides remain unchanged. No dependency or generic carousel engine.
- **Behavior.** Native touch/inertia and vertical page scrolling, measured actual active position, existing segment/counter synchronization, mobile Left/Right/Home/End, focus retention/normal Tab exit, polite settled feedback, instant reduced-motion/resize handling, logical-card retention through orientation and grid transitions. Scrollend has an idle feedback fallback; no custom scrolling loop. Cleanup covers observers/listeners/timers/frames in Strict Mode.
- **Verification.** Added browser regressions for keyboard in both motion modes, all four cards in both touch directions, vertical gestures, rapid keys, resize/orientation, no-scrollend fallback and live preference changes. Current implementation/evidence is in [functional record](AMSAF-040-CAROUSEL.md). Existing unrelated working-tree changes are preserved; no staging or commit.

- **Final results.** All 20 Edge browser tests, eight unit tests, lint, production build, typecheck, scoped Prettier and whitespace checks passed. The eight initial section captures are pixel-identical to cdb702e; geometry/type/color/spacing measurements also match. Source hashes keep the Hero and unrelated files unchanged. Current final-card captures show the fourth segment and 04/04 synchronized. Physical devices/other engines/real assistive-technology and broader QA remain pending. HEAD stays cdb702e; index empty.

- **Orientation evidence.** An additional target run passed true landscape 667x375, height-only 667x700 and return-to-portrait/grid transitions while retaining the third card/focus. Used a viewport capture to avoid element-screenshot viewport expansion disturbing native scroll; no production behavior change was necessary. Typecheck and test-file ESLint passed again after this stronger test.

## 2026-12-07 - AMSAF-040 approved carousel commit

- **Approval.** The owner approved the functional mobile carousel and explicitly requested the local commit `feat(home): implement presence carousel navigation`. This approval supersedes the preceding implementation-stage commit gate. AMSAF-040 remains In progress; entrance/scroll animation development and final QA remain separate work.
- **Review and scope.** Reviewed the unchanged approved client controller, server child slot, one mobile snap-rule adjustment, keyboard/touch/resize/no-JS regressions and documentation. Commit only carousel-specific hunks in shared documents, the current implementation/test files, surface contract and 14 verification captures. Preserve unrelated working-tree changes, Impeccable setup and earlier explorations outside the commit.
- **Validation.** The approved implementation retains its recorded 20 passing Edge E2E tests, eight unit tests, successful lint/build/typecheck and pixel-identical initial captures at all eight widths. No application code was changed during this commit-only review; scoped formatting, staged whitespace and file/link/scope audits are checked before committing. No push, deployment or entrance/scroll animation.

## 2026-12-07 — AMSAF-040 first motion iteration for manual review

- Reused approved static/carousel composition, existing client boundary, native scrolling, design tokens and Hero easing. Added a bounded readable heading/lede entrance and blue emphasis; grid arguments follow reading order while mobile cards stay still. Neutral border and segment-color transitions provide restrained feedback.
- Chose a route-local WAAPI installer with one IntersectionObserver for interruption and once-only entry without a library, hidden server markup, scroll loop or new boundary. Input, resize, fragments, visibility and reduced motion settle immediately. Default/no-JS content remains visible.
- Extended browser checks and captured eight-width static regressions plus normal/reduced motion states. Independent Impeccable review, isolated production performance measurements, evidence and capture limitations are in [the motion report](AMSAF-040-MOTION.md). Existing QA directories are preserved.
- Static/carousel approvals remain intact; Hero and unrelated source are unchanged. Owner manual motion approval and final QA remain pending. Keep In progress. No stage, commit, push, deployment or Graphify regeneration.

## 2026-12-07 — AMSAF-040 Motion Revision 02

- The owner rejected the first motion pass because its restrained displacement and opacity differences were imperceptible during ordinary browsing. Passing tests and an internal readiness verdict did not constitute visual approval; preserve that evidence as historical, not accepted design.
- Reworked the existing local installer into one reading chapter: progressive heading mask, distinct final blue word, complementary paragraph and visible card progression. Reused native carousel, boundary, markup, content, tokens and Hero curve. Tablet rows retain reading order; mobile cards remain still. Neutral material hover and finite active-segment fill strengthen feedback without new controls or dependencies.
- Corrected an interruption policy that could erase the entrance during ordinary vertical wheel browsing over the cards. Only horizontal carousel wheel input retires the chapter; mobile browser chrome height changes also no longer cancel it. Direct input, width/orientation changes, anchors, visibility and reduced-motion settlement remain.
- Record and assess full unpaused entrance playback, distinguishable stages, normal/reduced feedback and all eight widths. Current checks, Impeccable motion-quality review and limitations are in [Revision 02](AMSAF-040-MOTION-R02.md). Keep In progress; no staging, commit, push, deployment or Graphify regeneration.

## 2026-12-07 — AMSAF-040 approved motion commit

- **Approval.** The owner manually reviewed and visually approved Motion Revision 02 and authorized the scoped local commit `feat(home): animate digital presence section`. Preserve the approved static composition, content, native carousel and Hero without further motion refinement. AMSAF-040 remains In progress until final QA. Physical iOS/Android, Safari/Firefox, real assistive technology and sustained low-end-device frame pacing remain unverified. No push, deployment or closure is authorized.
- **Scope.** Commit approved motion source/integration/CSS, relevant browser tests, task/design/architecture records and final Revision 02 QA evidence. Include only motion-specific hunks in shared documents; preserve unrelated existing restructuring, unversioned Impeccable setup, earlier explorations and rejected-iteration capture directories. No application change during this commit review.
- **Validation.** The unchanged implementation retains 44 distinct passing Edge cases, eight unit tests, successful lint/type/build/format checks and eight pixel-identical resting captures. Check staged scope, source hashes, artifact integrity and whitespace. Cross-browser, physical-device and final QA remain pending.


### 2026-12-07 — AMSAF-040 focused mobile motion refinement

Reused the approved R02 installer, observer, interruption handling and carousel boundary for a once-only mobile track/peek reveal. Four whole bars, current position, slash and total now fade in sequentially over 420ms with overlap. Actual nearest-card transitions update index/direction atomically; backward travel changes only the indicator origin. No dependency, layout, copy or Hero change.

Five initial focused Edge cases, eight unit tests, TypeScript, scoped ESLint and production build passed; sequential controls passed two focused cases and final softer timing passed its entrance/navigation case again. Formatting/whitespace passed; no full E2E matrix or new timing-revision captures. The owner visually approved the result and authorized its scoped local commit. See [implementation and limitations](AMSAF-040-MOBILE-REFINEMENT.md). Physical-device/cross-browser final QA remains pending. Keep In progress; no push, deployment or closure.

### 2026-12-08 — AMSAF-040 final QA and completion

The owner approved mobile fades/directional feedback and the continuous background/shared diffused desktop light, then authorized closure. Reviewed existing static/carousel/R02/mobile evidence without new screenshots/videos or design skills. Ran each gate once: eight unit tests, complete 51-case serial Edge browser suite, lint, TypeScript and production build all passed, without retries/skips. New automated regressions cover lighting settlement, fixed geometry/intensity, offscreen resume, reduced motion and responsive/carousel preservation. Existing test capture calls are now opt-in; no application source changed during final QA.

AMSAF-040 and 040-A/B/C/D are Done. [Final report](AMSAF-040-FINAL-QA.md) distinguishes old evidence from latest owner approval and records unverified physical devices, other engines, real assistive technology, full accessibility audit and sustained GPU/frame pacing. No blocking section issue remains; broader/global QA and publication retain separate gates. Scoped final local commit authorized; no push/deployment. Unrelated working-tree changes remain excluded.

### 2026-12-08 — Institutional service editorial page

Implemented the owner-requested static Editorial direction at `/servicos/sites-institucionais`. Added a typed presentation record, reusable server-rendered service composition, service navigation and prefixed CSS; reused the shared shell, ActionLink, commercial catalog, BRL formatter and existing illustrative Altera image. Retained approved pricing, optional maintenance, contact destination, route metadata and indexing policy. Adapted the reference to the existing dark palette; FAQ answers stay expanded and the demo remains a labeled static image. No new interactions, motion or dependencies.

Essential local checks passed: TypeScript, scoped ESLint, formatting and Edge rendering at 1440/820/390px with no horizontal overflow, runtime errors or failed demo image. The existing Turbopack CSS loader did not expose CSS module classes, so the implementation uses the incumbent prefixed stylesheet pattern. No exhaustive QA, backlog update, final visual acceptance, commit or publication; pre-existing route migration changes were preserved.

### 2026-12-08 — Institutional Editorial navigation refinement

Reused the homepage CommercialHeader through ServiceLayout's optional header slot, preserving the institutional footer. A sibling `(editorial)` route group isolates this composition while keeping `/servicos/sites-institucionais` and the other services unchanged. Removed the editorial service tabs and their unused component; retained the breadcrumb and added the reference's service label with existing mono/accent tokens. Remaining Hero content and subsequent sections were not edited.

Essential validation passed: generated route types, TypeScript, scoped ESLint and Edge navigation checks at 1440/820/390px. Header destinations match the homepage; tablet/mobile menu opening and dismissal work; one header/main, no service tabs/return link, preserved breadcrumb/headline, and no horizontal overflow or browser runtime errors. No exhaustive QA, backlog edit or commit.

### 2026-12-08 — Institutional Hero ambient and readability refinement

Added a static, non-repeating upper-right blue radial light using the existing accent token, with its background limited to the introduction. Increased the chapter index's label/number sizes and secondary-text contrast without changing its grid or row heights. Applied the approved Hero CTA labels, “Explore as possibilidades” and “Converse sobre seu projeto”, retaining their anchor and configured WhatsApp destinations. No animation or subsequent-section edit.

Scoped ESLint and formatting passed. Essential Edge checks and viewport captures at 1440/820/390px confirmed the exact existing headline geometry/typography and subsequent-section markup/positions/heights, approved CTA labels/destinations, no horizontal overflow and no runtime errors. No exhaustive QA, backlog update or commit.

### 2026-12-08 — Institutional first viewport and persistent navigation

Moved the contextual breadcrumb to the Hero's lower edge after the index/CTAs, preserving its destinations and current-page label. Reduced the introduction's leading space so the initial viewport opens with the service identification and headline. Added a scoped sticky wrapper around the reused global header, matching the homepage's persistent navigation without importing its intro animation. Updated section anchor clearance for the 64/72px header; headline typography, ambient light and subsequent-section content/styles remain intact.

Essential validation passed: TypeScript, scoped ESLint and formatting, plus Edge at 1365x768, 820x1000 and 390x844. Confirmed desktop CTAs in the initial viewport, sticky header position during scroll, unobscured anchor targets, mobile/tablet menu opening/dismissal, breadcrumb after CTAs, and no horizontal overflow or runtime errors. No exhaustive QA, backlog edit or commit.

### 2026-12-08 — Institutional Hero simplification after owner feedback

The owner rejected the chapter index as unnecessary and the oversized headline as inconsistent with the homepage. Removed the index, its chapter data and unused CSS, and replaced the former split/divider with a single introduction-and-CTA flow beneath the title. The headline now follows the homepage's responsive font-size rules (60.06px at 1365px, 57.4px at 820px and 29px at 390px), with a wider reading measure. Preserved wording, accent, ambient light, sticky header, breadcrumb and subsequent-section content/styles.

Scoped ESLint and formatting passed. Essential Edge checks and visual inspection at desktop/tablet/mobile confirmed font-size parity with the homepage, removed index, preserved CTA labels, sticky navigation, and no horizontal overflow or runtime errors. No animation, exhaustive QA, backlog update or commit.

### 2026-12-08 — Institutional navbar scroll surface

Added a reusable ScrollHeaderSurface around the existing CommercialHeader to match the homepage: sticky top positioning, transparent at scroll zero, and the same translucent background, subtle border, 8px backdrop blur and 180ms surface transition while scrolled. A passive listener synchronizes the attribute on mount/scroll and cleans up on unmount. Reduced motion removes the transition. Preserved the homepage implementation and the institutional Hero/sections.

TypeScript, scoped ESLint and formatting passed. Essential Edge checks at 1365/820/390px confirmed exact computed-style parity with the homepage at the top and after scrolling, sticky position, transparent restoration at the top, mobile/tablet dialog opening/dismissal and surface restoration, no overflow or runtime errors. No exhaustive QA, backlog edit or commit.

### 2026-12-08 — Transparent navbar background continuity

Moved the existing ambient background to the Editorial layout so it paints behind both the transparent navbar and the Hero, removing the apparent black strip at scroll zero. The existing scrolled surface remains unchanged. Formatting, scoped ESLint and essential desktop/mobile checks passed for shared background, transparency at the top/return, translucent scrolled state and sticky position. No backlog edit or commit.

### 2026-12-08 — Centered institutional Hero composition

Applied the owner's requested composition: centered headline, introduction and CTA group; breadcrumb at the upper left and service label at the upper right. The top row wraps naturally on narrow screens, retaining both contextual elements before the headline. Reused ActionLink's established accent-primary variant for the first CTA. Typography rules, text, ambient gradient, sticky navigation and subsequent-section source/styles remain unchanged; no animation added.

Formatting, scoped ESLint and essential Edge checks/visual inspection at 1365/820/390px passed. Confirmed centered title/content, contextual navigation above the title, preserved responsive font sizes, correct primary anchor and blue variant, no horizontal overflow or runtime errors. No exhaustive QA, backlog update or commit.

### 2026-12-09 — Institutional Hero centered reference refinement

Applied the latest screenshot's composition through scoped CSS: centered breadcrumb, a compact dark service tag above the headline, and centered blue ambient light behind the upper Hero. Preserved all existing font sizes, copy, approved blue CTA, shared navigation and subsequent sections. No animation added.

Formatting and essential Edge checks/visual inspection at 1365/820/390px passed. Headline sizes remain exactly 60.06/57.4/29px; breadcrumb, label and headline align on the viewport center with no horizontal overflow. No exhaustive QA, backlog update or commit.

### 2026-12-09 — Institutional Hero editorial entrance and ambient light

Implemented the owner-approved proposal with ServiceHeroMotion as a small client wrapper around server-rendered Hero content. Reused the existing entrance easing, native CSS animation, passive event/observer lifecycle and blue ambient field. A first-paint CSS sequence reveals the label, masked headline/accent, description and grouped CTAs over 1.2s; hydration observes completion without restarting or hiding late content. Scroll, focus, pointer input, resize, fragment navigation or page hiding settle it. Strict Mode cleanup preserves the initial CSS timeline; unmount releases listeners and ambient state.

Moved the same stationary light into an isolated decorative pseudo-layer, retaining its geometry and peak intensity. Desktop opacity breathes between 1 and 0.72 over 16s after the entrance, pausing offscreen/hidden. Mobile reduces travel to 8px and keeps static light; reduced motion/disabled scripting retain complete static content. No new dependency, typography/content change, subsequent-section animation, homepage edit, backlog update or commit.

TypeScript, scoped ESLint and formatting passed. Essential Edge checks cover finite settlement, stationary 16s light range, offscreen pause/resume, no scroll replay, reduced/mobile ambient static, scroll interruption, no-JS readability and mobile overflow. A small temporary set of actual playback stages and reduced-motion captures received an independent motion review with no material fix requested. These checks do not establish physical-device frame pacing, cross-browser performance or final owner visual approval; no exhaustive QA was run.


### 2026-12-09 — Institutional Hero checkpoint

The owner authorized a local commit of the institutional Hero before refining the Identification section. This checkpoint records the current Editorial page foundation, centered Hero, breadcrumb/service tag, shared responsive navbar scroll surface, finite 1.2s entrance and desktop-only stationary 16s light. It uses the existing versioned `/institucionais` route so the independent `/servicos/*` migration can remain uncommitted. The working tree retains that migration and the new public URL.

Reused approved fonts, colors, ActionLink, shell, commercial terms and local illustration. Existing essential checks passed for TypeScript, scoped ESLint, formatting, desktop/mobile rendering, reduced motion, no-JS readability, scroll interruption and ambient pause/resume. The isolated staged tree passed route generation, TypeScript, scoped ESLint and formatting checks. Identification refinements have not started; no backlog update, push or publication is authorized.

### 2026-12-09 — Institutional Identification section refinement

After the owner-authorized Hero checkpoint `0694b55`, refined only the Identification section: approved introductory copy, blue “sua empresa?” emphasis, subtle mono 01–04 markers and slightly tighter row padding (28px desktop, 24px below desktop). The left introduction centers vertically against the right column at desktop; tablet/mobile retain heading, introduction and numbered items in DOM reading order. Added typed presentation fields without changing the commercial catalog. No new decoration, light or motion; Hero and other section content/styles remain unchanged.

Formatting and essential Edge checks at 1365/820/390px verified exact copy/markers, equal column centers on desktop, sequential layout below desktop, left-aligned headings, no section animations or horizontal overflow. The refinement remains uncommitted and separate from the Hero checkpoint; the route migration remains uncommitted. No backlog update or push.

### 2026-12-09 — Identification scroll entrance

Implemented the owner-requested section-only motion through IdentificationMotion, retaining server-rendered content, approved typography/spacing and the tablet heading width refinement. Reused AMSAF's entrance easing and native WAAPI/IntersectionObserver. Desktop coordinates a 900ms heading mask, delayed paragraph and 800ms numbered rows staggered by 160ms, with the existing horizontal rules. Below 1024px, the introduction and each row trigger independently on viewport entry; rows use opacity/travel and the observer watches an unmasked introductory block. This resolves an initial local test where observing masked targets prevented mobile/tablet entry.

Effects preserve flow geometry, run once and clear their temporary styles after completion. Reduced motion, width changes, focus, hash navigation and hidden-page interruptions settle immediately; disabled JavaScript retains complete content. No light, loop, hover, dependency, other-section change, backlog update or commit.

Essential Edge checks at 1365/820/390px passed: desktop sequence, viewport-based row gating, finite completion/no replay, identical section/row offset geometry throughout playback, reduced preference switching, no-JS readability and no overflow/runtime errors. Temporary normal/reduced playback stages and tablet/mobile captures received an independent motion review with no material fix. TypeScript, scoped ESLint and formatting passed. Cross-browser, physical-device and frame-rate performance remain unverified; final owner visual approval remains separate.


### 2026-12-09 - Identification visual approval and commit

The owner confirmed visual approval across all devices and authorized the local Identification commit. Scope includes the approved copy/accent, 01-04 markers, compact spacing, desktop alignment, tablet heading width, removed Hero divider and finite responsive scroll entrances. Existing TypeScript, scoped ESLint, formatting and essential motion checks passed; no application source changed after that validation. The independent route migration, prior Hero documentation changes and other working-tree changes remain outside this commit. No backlog update, push or publication is authorized.

### 2026-12-09 - Institutional brand-blue consistency

Aligned large institutional heading highlights, related-service hover headings and directional icons with the homepage's existing accent token (#3973FF). Small labels, numbers and links retain accent-text for the same role/contrast distinction used on the homepage. No new palette, layout or motion change. Formatting and essential desktop/mobile computed-color checks passed; no commit.

### 2026-12-09 - Institutional Benefits static refinement

Restored the two owner-supplied paragraphs exactly. Widened only the desktop Benefits heading from 23ch to 26ch, retaining its font size and tablet/mobile measures. Timeline labels now use the existing 12px label-sm role and content-muted for improved contrast. Preserved the dark surface, editorial split and approved brand-blue highlights; no new decoration, lighting or motion. Formatting, scoped ESLint and essential Edge checks at 1365/820/390px passed for exact copy, heading measures, label styles, unchanged dark/blue tokens, no animations and no overflow. No commit or backlog update.

### 2026-12-09 - Benefits entrance and finite timeline

Implemented the owner-requested BenefitsMotion boundary around the existing server content. The section reveals its heading with the established mask/easing and transitions the accent from content white to brand blue, then introduces the paragraph and supporting block in reading order. Narrow screens observe content groups separately; the timeline waits for the preceding block to finish. Its fixed-size line fills once over 2400ms using scaleX, with each time label resolving to accent-text as the fill reaches its measured horizontal position. Finished effects clear to permanently full/highlighted defaults. Reduced motion, no-JS and interruptions retain complete readable content.

Mobile only: reduced the heading scale by 10% (36px at 390px) and the following gap from 48px to 32px. Desktop/tablet typography and composition, approved copy, dark surface and other sections are preserved. No ambient, looping or hover effect, dependency, backlog update or commit.

TypeScript, scoped ESLint and formatting passed. Essential Edge checks and actual playback stages cover progressive blue/text appearance, fill/label synchronization, full final state/no replay, reduced preference switching, no-JS content, zero layout-shift entries, stable section/track measures and no overflow at 1365/820/390px. Child offset measurements account for integer rounding when transforms change offsetParent. Physical-device/frame-rate and cross-browser performance remain unverified. Visual approval is pending; no commit is authorized until that review.


### 2026-12-09 - Benefits visual approval and commit

The owner tested each device type, visually approved the Benefits section and authorized its local commit. This checkpoint includes the approved paragraphs, desktop heading width, readable timeline labels, mobile-only typography/spacing, finite scroll entrance, synchronized one-pass timeline and the preceding owner-requested homepage-blue consistency correction. Existing TypeScript, scoped ESLint, formatting and essential motion checks passed; no application source changed after validation. The independent route migration and other unrelated working-tree changes remain excluded. No backlog update, push or publication is authorized.

### 2026-12-09 - Institutional Demonstration selection

Refined only Demonstration: approved introductory paragraph, brand-blue “na prática.” accent, preserved browser frame, removed caption and added the right-aligned external CTA. A reusable typed option structure supports independent image records and an optional URL. The four native radio controls retain the first selection by default and expose visible focus/selected states. All options temporarily use the existing Altera illustration; no asset or destination was invented. Until a URL is supplied, the CTA remains disabled with a preparation notice. Below desktop, DOM order places the preview before controls and the CTA after the interface.

Selection waits for image readiness and uses a finite 260ms incoming fade over the opaque prior frame. Motion review identified a dimming pulse in the initial simultaneous fade; the revised transition preserves coverage and completes the latest rapid selection. Reduced motion settles immediately, including preference changes during playback. No autoplay, scroll entrance, ambient effect, dependency or other-section change.

TypeScript, scoped ESLint and formatting passed. Essential local Edge checks at 1365/820/390px covered responsive order, keyboard/touch selection, rapid changes, reduced motion, unchanged frame dimensions, no overflow and unavailable CTA behavior. Physical-device and cross-browser verification remain outside this limited check. Visual approval is pending; no commit or backlog update.

### 2026-12-09 - Demonstration editorial refinement

Replaced the selected option's rounded border/tint with a minimal blue vertical indicator and accent-text typography. Uniform horizontal rules separate controls, vertically centered against the browser frame on desktop. The approved introduction now follows the heading. A footer inside the frame places “Projeto demonstrativo” opposite the external CTA; it wraps naturally on mobile. The frame, including its footer, precedes the controls below desktop. The URL remains absent and the CTA disabled. Existing radio selection, independent preview data, image transition and reduced-motion handling are unchanged.

TypeScript, scoped ESLint, formatting and essential local Edge checks at 1365/820/390px passed, including desktop centering, keyboard selection, reduced motion, stable preview dimensions and no horizontal overflow. Rendered desktop/tablet/mobile compositions were inspected. No other section, new effect, asset, dependency, backlog update or commit; owner visual approval remains pending.

### 2026-12-09 - Institutional Demonstration final consolidation

The owner approved and committed the final selection interface and screenshots in `a3d6b68`, then the responsive entrances and refined diffuse blue field in `2ac6587`. The final header copy, four independently mapped 1600x800 screenshots, shared homepage home image, integrated browser footer, native radio selection and image dissolve are approved. Historical pending states above describe those earlier iterations.

Configured the owner-provided custom domain `https://altera.amsaf.com.br/` for both the homepage Services preview link and the dedicated institutional Demonstration CTA. Reused their existing new-tab anchors, accessible labels, external icons and noopener/noreferrer protection. No hover, entrance, light, responsive, selection or layout code changed. DNS activation is pending; no temporary pages.dev URL or reachability-based failure is introduced.

Reused the existing TypeScript, scoped ESLint, formatting and essential local Edge validations: 1365/820/390 layouts, viewport-triggered finite entrances, blue resolve, sequential controls, stable 2:1 frame, zero recorded layout shifts, keyboard selection, reduced-motion initial/live settlement and no overflow. Source review confirms the two final URLs and existing external-link attributes. No full QA, new evidence, DNS probe, backlog update, push or deployment. This scoped finalization commit is owner-authorized; the independent route migration and unrelated pending documentation remain excluded.

### 2026-12-09 - Investment approval and motion consolidation

The owner approved the static investment refinement and CTA contrast, committed as `9840f89`, then approved its entrance sequence and final price-centered ambient field. Consolidated only `InvestmentMotion`, its Editorial wrapper/markup and section styles. Copy remains in Editorial configuration; pricing remains in the commercial catalog. Preserved approved layout, typography, spacing, responsive reading order and the existing WhatsApp destination. No maintenance copy, pricing card, digit counting or continuous effect.

Desktop coordinates the heading mask/blue resolve, introduction, upper separator, label, complete price, description, intermediate separator, proposal, CTA and lower separator. Narrow groups wait for viewport visibility and coordinate concurrent groups using predecessor timestamps. Readable defaults and cancellation handle reduced motion, focus, resizing, hidden documents and fragment navigation. The static blue radial field was refined to center behind the content-sized price paragraph while fading fully before its bounds.

Reused existing TypeScript, scoped ESLint, formatting and local Edge checks at 1365/820/390px: completed finite sequences, stable section dimensions, zero recorded layout shifts, no overflow, unchanged complete price/WhatsApp URL, white CTA/icon, initial/live reduced-motion settlement and stationary light. Existing CTA contrast calculations were 4.78:1 at rest and 4.61:1 on hover. The final centering adjustment was locally checked at desktop/mobile widths. Source/measurement motion review requested no material fixes; owner visual approval remains authoritative. No additional QA or evidence was generated for consolidation. No other-section change, backlog update, push or deployment; unrelated pending route/documentation work stays outside this commit.

### 2026-12-09 - FAQ approval, compact timing and consolidation

The owner approved the centered FAQ layout and exclusive accordion in `a301246`, then approved entrance and interaction motion with the latest shorter timing. Consolidated only `FaqMotion`, its shared Editorial integration, FAQ styles, SVG stroke transition and the shared timing profile required by the FAQ. The heading now reveals over 540ms, blue emphasis/copy over 420ms, rows over 440ms with 60ms staggering; concurrent content finishes in approximately 1.26s instead of 2.82s. Independent viewport groups preserve narrow-screen reading order.

Kept initially closed answers, at most one expanded panel, native full-row buttons, stable IDs, accessible expanded/hidden states, inert closed content and focus visibility. Accordion expansion remains 280ms; icon and active-color transitions remain 220/180ms. Reduced motion and entrance interruptions restore readable defaults without canceling normal accordion behavior. No ambient field, continuous effect, layout or content change.

Reused existing TypeScript, scoped ESLint, formatting, source/measurement motion review and essential local Edge checks at 1365/820/390px: finite settlement, stable geometry, zero recorded layout shifts, no overflow, viewport gating, single-open/rapid selection, Enter/Space, plus/minus feedback and initial/live reduced motion. No additional QA or evidence was generated for this consolidation. The broader pending entrance-timing refinements, route migration and unrelated documentation remain outside this FAQ-only commit. No backlog update, push or deployment.


### 2026-12-09 - Shared service Editorial consolidation

Migrated Landing Pages, Portfolios and Commercial Websites into the same Editorial route group and nine-section template as Institutional Websites. Extracted reusable server section components without changing Institutional DOM/style output. Kept existing client motion, preview/FAQ boundaries, CSS, responsive shell, hover interactions, prices, scope and contact destinations. Related Solutions excludes the active service. Removed the superseded ServiceDetail renderer; no overview route, dependency or duplicated implementation was added.

A typed per-route Editorial registry separates service-specific content, preview options/URLs, FAQs and SEO overrides. The other three services retain approved catalog/homepage wording and existing preview images, with one selection each and disabled external CTAs until actual demonstration websites are available. Dedicated editorial copy, additional preview labels/screenshots/URLs and service-specific FAQ/search/contracting review remain explicit internal content gaps. No prices, payment terms, delivery promises or destinations were invented.

Focused checks: TypeScript and scoped ESLint passed; 12 tests across Editorial configuration, route migration and SEO passed. Local Edge returned 200 for all four routes at 1365/820/390px, with nine sections, catalog prices, correct related-service exclusion and no horizontal overflow. Institutional normalized content, section geometry and 92 element/style records matched the pre-extraction reference at all three widths. Keyboard preview selection, initially collapsed/exclusive FAQs, Enter/Space and disabled unavailable destinations passed across the four routes. A narrow-screen normal-motion pass also confirmed all migrated section headings finish fully visible, with no browser errors. Previous motion/reduced-motion validations remain applicable because the motion modules and CSS are unchanged. No full QA, evidence files, backlog update, commit, push or deployment.


### 2026-12-10 - Landing Pages content and Sonora approval

The owner visually approved the service-specific Landing Pages editorial content and published Sonora demonstration, authorizing their local commit. Applied the approved nine-section copy, four Identification items, nine FAQ answers, SEO metadata and scope introduction. Basic search engine optimization is explicitly approved in the baseline scope; the R$ 750 starting price, payment terms and optional maintenance remain unchanged. Search and sales answers avoid ranking/conversion guarantees. Shared section structure, responsive behavior, typography, CSS, motion, ambient lighting and interactions are untouched.

Copied four independent 1600x800 WebP screenshots from the provided Sonora source directory into the existing service gallery. Activated product presentation/home, interactive experience/noise, benefits/battery and conversion journey/conversion through the existing Altera-style native selection boundary. Homepage and related-service thumbnails reuse sonora-home.webp from shared showcase configuration. Both external demonstration links now use https://sonora.amsaf.com.br with the existing new-tab and noopener/noreferrer attributes. Sonora remains explicitly fictional. Its completed screenshot/URL gaps are cleared; Portfolios and Commercial Websites pending content remains unchanged.

Reused completed validation: editorial TypeScript check; content/heading wrapping at 1365/820/390px with nine sections, nine FAQs, approved scope/price and no overflow; four configuration tests; four independent rendered previews with stable frame dimensions; homepage/service external-link attributes; related-service home thumbnail reuse; and mobile no-overflow checks. Prior approved shared-motion validations remain applicable. No additional QA, evidence files, pending-content implementation, backlog update, push or deployment was performed for consolidation.


### 2026-12-10 - Helena Duarte integration approval and consolidation

The owner visually approved the completed Helena Duarte integration and authorized its local commit with documentation updates. Copied four independent 1600x800 WebP screenshots from the supplied helena-screenshots directory into the existing service gallery. Activated work selection/home, project presentation/project, professional background/about and contact channels/contact through the existing native ServiceDemonstration boundary. Cleared the completed Helena asset/URL gaps while preserving the approved Portfolio editorial content, SEO, FAQ, scope, R$ 1,090 starting price and payment conditions.

Homepage Services and related-service Portfolio thumbnails now share helena-home.webp from showcase configuration. Homepage and service external anchors use the owner-provided https://helena.amsaf.com.br production URL with existing new-tab and noopener/noreferrer behavior. The shared template, 2:1 frame, finite image transition, entrance animations, ambient lighting and responsive layout are untouched. Helena remains explicitly fictional; no unrelated demonstration or pending content was implemented.

Reused completed focused checks: all four image sources are 1600x800, loaded and selected correctly with unchanged rendered frame dimensions; homepage/service anchors have the approved destination and external attributes; homepage/related thumbnails reuse the home image; mobile has no horizontal overflow; four Editorial configuration tests passed. Existing shared-motion validations remain applicable because implementation code and CSS were not changed. No new QA, tests, evidence files, backlog update, push or deployment were performed for this approved consolidation.

### 2026-12-11 - Service experience review and refinement

Following an independent quality review, the owner approved a staged refinement of the four service pages, individually approved, with consolidation in Stage 9 and final validation in Stage 10. It covered first-viewport visibility, commercial scope and FAQ, starting price communication, demonstration notes, preview accuracy, portrait mobile previews, search and sharing metadata, contextual WhatsApp messages and this consolidation.

**Decisions.** Prices stay on service pages only, and maintenance has no public amount. AMSAF writes the text. Commercial Websites do not offer checkout or payment processing. AMSAF serves Recife and its metropolitan region, with online service throughout Brazil. Links to a service overview use the homepage anchor until `/servicos` exists. Indexing stays disabled.

**Consolidation.** Restored the paragraph break in the e-commerce FAQ answer, capitalized "Site Institucional" consistently and reduced two repeated expressions. After confirming that no direct or dynamic reference remained, removed five superseded demonstration images and the inherited template's gallery, card, sample content and three illustrations. Reconciled the current documentation with approved decisions; dated evidence remains unchanged. Publication dependencies, AMSAF-046 and optional future improvements are registered in the [backlog](BACKLOG.md).

**Final validation.** The production build passed the focused Edge checks from 320 to 1440 px without site defects. The homepage Hero browser test still expected the previous page title and was updated. With owner approval, AMSAF-033-A through D are Done, AMSAF-031-B is superseded, AMSAF-031-A and AMSAF-045 no longer require homepage prices, and AMSAF-047 registers the future `/servicos` page. See the [AMSAF-033 acceptance record](BACKLOG.md#amsaf-033--refine-the-shared-service-detail-layout).

### 2026-12-11 - Homepage completed projects

**Reuse.** The section follows the Services heading motion through `service-entrance-timing.ts` and the Digital Presence hover border. The project record gained an optional `showcase` entry; only records with it appear on the homepage.

**Decisions.** Card links go to the live client site instead of the internal project page, which remains available from `/portfolio`. Duplicated cards were used only for temporary validation. Individual project pages are deferred.

### 2026-12-11 - Commercial project pages

**Decisions.** Project pages moved from the professional portfolio to `/projetos/[slug]` and use the commercial shell, with a permanent redirect from the old path. The page replaces the earlier text-led case study with a three-section template; the record drops the unused technologies, decisions, results and links fields. Homepage cards now open the project page, and the live client site stays one click away.

**Reuse.** Entrance timing comes from `service-entrance-timing.ts`; the presentation uses CSS so it starts with the first paint, and the description holds its CSS entrance until reached when it starts below the fold. The sharing image follows the existing service composition. `ActionLink` gained an `external` option for new-tab links.

### 2026-12-11 - Homepage development process

**Decisions.** The process section left the generic `ContentSection` for its own component so the five steps can share one continuous path. The line stays blue once complete, and the optional care keeps a gray dashed connection so it reads as separate from the mandatory process. Below 64rem the steps reveal as they are reached rather than with a scroll-scrubbed timeline, matching the homepage rule that entrances never replay.

**Reuse.** The heading entrance and easing come from `service-entrance-timing.ts`, and the gates and settle rules follow `projects-motion.ts`.

### 2026-12-11 - Homepage About section

**Decisions.** The About section left `ContentSection` for its own component. The first composition (left-aligned statement, founder band) was replaced at the owner's request by a centered statement, iconographic principles and a portrait card. The portrait looked soft because the stored copy was 800 px and recompressed at quality 75, while its rendered side exceeded the declared `sizes`; serving the 1254 px original at quality 90 with corrected `sizes` fixed it without sharpening. The owner explicitly approved a slow breathing glow behind the founder card, an exception to the homepage's otherwise one-time motion.

**Reuse.** The entrance engine follows `process-motion.tsx` (ordered groups, gates and settle rules) with the shared `service-entrance-timing.ts` values.

### 2026-12-11 - Homepage contact invitation

**Decisions.** The closing section left `ContentSection` for its own component so its light can reach the footer. The light rises from below the section rather than sitting behind the text, so the page ends on a horizon instead of a centered spot. A 1px gradient line replaces the center of the footer's top border, and a small bloom stays inside the footer's top padding, clear of its text. A `max()` width inside the gradient invalidated the whole background in Edge; the width now comes from a custom property per breakpoint.

**Reuse.** The action is the shared contact `ActionLink`, enlarged in scoped CSS, with its destination from `commercialContact`.

**Motion.** The entrance reuses the About section's gates and settle rules with `service-entrance-timing.ts`. The light and horizon moved from section pseudo-elements to decorative layers: the entrance animates the layer, and the breathing cycle animates its pseudo-element, so the two compose without a jump when the entrance ends. Inside the horizon layer the line is drawn as `::after` so it stays above its bloom, as in the static version. The swell uses `filter: brightness()` on those layers, so the button itself has no continuous animation.

### 2026-12-11 - Commercial header and footer structure

**Decisions.** The commercial and professional headers share `HeaderDisclosure`, so the full-screen menu is an opt-in variant rather than a new component: dialog, focus, Escape, scroll lock and close-on-navigation stay in one place. The menu's contact area is part of the scrolling panel, pushed to the bottom with an auto margin, so it can never cover the links on short screens. The copyright year uses `useSyncExternalStore` with the build year as the server snapshot, which corrects a stale prerendered year without a hydration mismatch.

**Reuse.** Footer service links come from the service catalog, and contact links from `commercialContact`. The header contact fill is shared by the desktop action, the menu action and the new mobile icon. The LinkedIn and Instagram URLs sit beside `commercialContact` as `socialProfiles`, and the footer's external links follow `ActionLink`'s new-tab convention; the brand icons are inline SVG like the rest of the interface, with no icon dependency.

### 2026-12-11 - Automatic LAN development origins

**Decisions.** Physical iPhone testing found the opening animation, the mobile menu and every scroll-triggered entrance inactive. They shared one cause: the workstation's DHCP address no longer matched the hard-coded `allowedDevOrigins` entry, so the dev server rejected the LAN origin's HMR WebSocket and the page never hydrated. `localhost` was unaffected, and production builds never include the allowlist. The development config now reads the active IPv4 addresses from `os.networkInterfaces()` at startup, skipping loopback, link-local and virtual adapters (WSL, Hyper-V, Docker, VirtualBox, VMware). The earlier Turbopack "module not found" for `contact-invitation-motion` came from the import being written three minutes before the file existed; it was transient and unrelated.

**Validation.** Typecheck and ESLint passed. The restarted dev server served chunks to the Wi-Fi origin, still rejected the WSL adapter, and hydrated the homepage over the LAN in Chromium. The owner confirmed the opening animation, mobile navigation and scroll-triggered animations on a physical iPhone.

### 2026-12-11 - Final CTA lighting boundary

**Decisions.** The upper glow of the contact invitation light is an ellipse that extends past its layer's top edge, so the layer cut it into a straight line; the breathing scale moved that line from about 16 px inside the section to about 22 px above it. A `mask-image` fade over the layer's top 30% removes the edge. The horizon gradient starts below that band, so the approved composition, breathing cycle and entrance are unchanged.

**Validation.** Edge pixel sampling at 390 px no longer found the 6–9 level blue steps at rest or at the breathing peak, leaving only the existing 1 px divider; the bottom horizon remained a smooth gradient. Prettier and `git diff --check` passed. The owner confirmed on a physical iPhone that the lighting is smooth, without visible hard edges.
