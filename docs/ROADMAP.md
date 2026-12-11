# AMSAF roadmap

The Claude Design prototype defines structural direction. The owner-approved 2026-12-04 reassessment makes Design, Functionality, Quality Assurance and Publication the operational phases. M1–M6 below remain historical scope references; their numbering no longer mandates publication preparation before visual completeness. The [backlog](BACKLOG.md) owns current task status and acceptance.

## Current development stage and phases

M1 structure and shared foundations are delivered. The homepage Hero has final section-level visual approval; AMSAF-016 stays Done. The Digital Presence static composition is approved with the final requested accent implemented; AMSAF-040 is Done following final local QA on 2026-12-08. Other sections/pages need individual review. There is no immediate publication deadline.

| Phase | Tasks | Exit gate |
| --- | --- | --- |
| Design | 039 (Done), 040 (Done), 031–038 (reopened), 041, 045 | Per-surface acceptance, homepage checkpoint 045, then global 038 |
| Functionality | 018, 042, 019, 020 | Runtime/provider proofs, reviewed panel workflows, secure persistent editing/media |
| Quality Assurance | 043, 044, 021 | Journeys, accessibility/responsiveness/performance and candidate checks |
| Publication | 017, 022 | Reproducible preview and rollback, then explicit launch authorization |

**AMSAF-040 is Done.** Its final local QA is complete; the next surface requires planning selection. Other sections, integrated QA and publication retain their independent gates.

## Digital Presence checkpoint (AMSAF-040)

**Done — 2026-12-08.** Static content/design, native carousel, expressive entrances, final mobile fades/directional feedback, background continuity and shared diffused desktop lighting have owner approval. Final local QA passed once: 51 Edge browser cases, eight unit tests, lint, TypeScript and production build. Existing captures/recordings were reused; no new media or unnecessary repeated manual checks. See [closure, acceptance and limitations](AMSAF-040-FINAL-QA.md). Physical-device, other-engine, real assistive-technology and sustained performance verification remain global/platform QA follow-ups. No push, deployment or unrelated section approval is implied. Earlier iteration records describe historical states.

## M1 — Structural Foundation

**Status.** Done. Local verification is recorded in [AMSAF-014](BACKLOG.md#amsaf-014--verify-the-complete-m1-structure).

**Scope.** Use static, typed content to deliver the [approved public route map](ARCHITECTURE.md#approved-public-routes), including the commercial homepage, four dedicated product pages, `/contato`, `/portfolio`, and dynamic project details at `/projetos/[slug]` (moved from `/portfolio/projetos/[slug]` on 2026-12-11). Apply the approved structural inventory and reuse Foundation components where they fit. Final identity, advanced interactions, production integrations, admin, and deployment belong to later milestones.

**Success criteria**

- All fixed public routes and approved project URLs load directly in a local production build. Unknown project slugs return a 404. The homepage links to every product and the professional portfolio. Product selection, return-to-services links, portfolio return, project links and their return paths, and approved header, footer, contact, and section links work.
- Pages match the approved structural inventory and use Brazilian Portuguese. The homepage shows all four standard scopes and approved starting prices, with customized proposals and optional recurring maintenance. Service detail content agrees with the homepage, and the professional portfolio uses verified profile and project content.
- Project details share a common structure and present project-specific content, technologies, decisions, and verified results where available.
- Primary contact actions, including on `/contato`, open the approved WhatsApp destination. The public routes contain no contact forms, artificial scarcity, or manipulative sales tactics.
- Narrow and desktop checks verify readable section order, keyboard navigation, and no unintended horizontal overflow. Lint, production build, type check, and automated structural and SEO checks pass. Record evidence and keep indexing disabled.

**2026-12-11 note.** The criteria above record the M1 acceptance. Under the current approved offer, the homepage shows no prices and maintenance has no public amount. See the [commercial offer](commercial-offer.md).

## M2 — Visual Identity

**Status.** In progress. The visual specification is approved and recorded in the design system. See [EPIC-02](BACKLOG.md#epic-02--visual-identity-m2) for the approval gate, implementation sequence, and validation tasks.

**Scope.** Preserve the M1 structure and apply the [approved visual direction](DESIGN_SYSTEM.md#m2-visual-direction) across commercial pages, professional pages, and the 404. Use a dark neutral foundation with blue accents, the lowercase `amsaf.` wordmark with a blue dot, and a compact expandable mobile header. Apply the typography approved in AMSAF-015. Creative interactions belong in M3.

**Success criteria**

- Record approved typography, visual tokens, and component patterns in the design system before applying them across the public routes and 404.
- Review a local production build at 320, 375, and 1280 px for hierarchy, contrast, visible focus, mobile navigation behavior, and horizontal overflow. Recheck the M1 route and content inventory, WhatsApp, fallback status, and disabled indexing.

## M3 — Personality and Interactivity

**Status.** Done. The owner granted final approval of the cinematic Hero and authorized its promotion to `/` on 2026-12-04. AMSAF-016 records the homepage, navigation, accessibility, responsive, and interaction validation. The historical next-task reference to AMSAF-017 is superseded: AMSAF-040 is next, and AMSAF-017 belongs to Publication. This does not reopen AMSAF-016 or make unreviewed pages complete.

**Scope.** Select and implement interactions that express Antônio Marcos's personality while keeping service discovery and contact straightforward.

**Success criteria**

- Each approved interaction has a recorded purpose and passes a review with pointer, touch, and keyboard where applicable.
- Essential content, navigation, and contact remain usable with reduced motion. Interaction states are documented and reviewed on the public routes where used.

## M4 — Configuration and Integrations

**Current mapping.** AMSAF-018 belongs to Functionality and validates only the runtime/provider capabilities needed before the panel. Complete environment, domain, preview and optional integration validation belongs to AMSAF-017 in Publication. The following original scope and criteria remain historical requirements, allocated between those tasks.

**Historical scope.** Configure the canonical URL and WhatsApp destination, validate the Cloudflare runtime, and make decisions on authentication, content storage, and media delivery. Assess optional integrations separately.

**Success criteria**

- A repeatable Cloudflare preview serves the public routes and verifies metadata routes, assets, server configuration, and the runtime capabilities needed for the panel.
- The architecture records decisions for authentication, content storage, and media delivery with preview evidence or explicit blockers. Any optional integration enabled has a documented purpose and a smoke test.
- Preview stays non-indexable. The canonical production domain and index-enablement procedure are documented.

## M5 — Administrative Panel

**Scope.** Build a protected panel in Functionality after AMSAF-018 validates the integration choices and AMSAF-042 accepts the workflows. It does not wait for publication preparation in AMSAF-017.

**Success criteria**

- Authorized operators can sign in, sign out, and update the agreed content and media fields. Unauthenticated and unauthorized requests cannot read protected data or mutate content, including through direct requests.
- An approved edit survives a redeployment and appears on the public route according to the documented publication and cache behavior.
- A preview exercise verifies upload validation, image replacement and removal, and recovery from a failed media operation.

## M6 — Quality and Launch

**Current mapping.** AMSAF-043/044/021 complete Quality Assurance. AMSAF-017 then rehearses deployment/rollback and validates the publication environment. AMSAF-022 requires explicit launch approval. The original combined criteria below remain traceable across those phases.

**Scope.** Validate the public routes and admin flow, review launch content, and release to the authorized production domain.

**Success criteria**

- Lint, production build, type check, and tests pass. Launch evidence records accessibility, responsive layout, performance, and end-to-end smoke checks against agreed criteria.
- Production smoke checks verify routes, WhatsApp, approved content, and admin access controls. Metadata, canonical URLs, robots, and the sitemap reflect the authorized indexing state.
- Deployment and rollback steps are recorded and exercised in preview. Launch approval and the production smoke-check results are recorded in the backlog.
