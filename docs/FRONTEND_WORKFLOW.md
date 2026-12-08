# Frontend design workflow

## Authority and scope

Current explicit owner decisions and repository instructions take precedence. PRODUCT.md captures confirmed product truth. docs/BACKLOG.md owns task states/acceptance; docs/ROADMAP.md owns sequencing; docs/commercial-offer.md owns prices/terms; docs/ARCHITECTURE.md owns technical boundaries. docs/DESIGN_SYSTEM.md retains detailed approved visual requirements and provenance. DESIGN.md is the synchronized portable token/context layer for tools, not a separate aesthetic authority; its frontmatter is normative within that file. .impeccable/design.json extends it without redefining primitives. Reconcile conflicts against the approved source before editing UI. Historical PDFs/audits/DEV_LOG/captures are evidence, not new approvals. A future surface brief controls only that surface's approved strategy and cannot override identity or product facts.

## Per-section execution

1. Read the task, relevant roadmap phase, PRODUCT.md, DESIGN.md, detailed design-system constraints and current source/captures. Use installed Impeccable context once at session start, targeting the application/surface.
2. Separate structure, content, visual and quality states. Reuse approved facts; ask only for genuinely missing decisions. For an unresolved composition, follow Impeccable shape and the applicable incumbent-world workflow; do not invent a redesign.
3. Present and resolve the scoped composition/behavior before implementation. Only implement an explicitly authorized task. Read the skill's craft-floor immediately before UI edits and installed Next.js guides before application code.
4. Inspect rendered mobile, tablet and desktop output and batch corrections. Use critique for composition and audit for accessibility/responsiveness/performance; apply clarify/adapt/harden/typeset/layout only where findings justify them. Polish after decisions are resolved.
5. Obtain explicit owner visual acceptance per named section/page, with version, captures and states. A shared primitive, passing tests or a whole-page screenshot alone does not close unreviewed units.
6. Recheck Hero, navigation, approved content/prices, contact, reading order and indexing. Complete scope-appropriate checks and update only the task/subtask actually accepted. Record material reuse/decisions/rework in DEV_LOG.
7. Consolidate homepage through AMSAF-045; consolidate all public pages through AMSAF-038; integrated QA follows, then AMSAF-017/022 Publication.

## Acceptance record

For each numbered subtask keep a separate record:

| Field          | Required evidence                                                                        |
| -------------- | ---------------------------------------------------------------------------------------- |
| ID and surface | Task/subtask, route and section anchor                                                   |
| Structure      | Required headings/content order, semantics and destinations                              |
| Content        | Verified approved copy/assets, explicit omissions or blocked inputs                      |
| Visual         | Owner/date, exact commit or working-tree version, viewport/state captures and acceptance |
| Quality        | Applicable commands, responsive/contrast/focus/target/overflow and motion results        |
| Limitations    | Defects, accepted exceptions and untested environments                                   |
| Status         | Planned, In progress, Blocked or Done; only Done once all required outcomes pass         |

AMSAF-040-A/B track presence and checklist independently. AMSAF-031-A/B track services and maintenance. AMSAF-032-A/B/C track work/process/about. AMSAF-034-A tracks the homepage invitation. Each remains open until its own acceptance. Shared header/footer approvals do not approve whole-page composition. Hero AMSAF-016 remains Done.

Use widths 320, 375, 768, 1024, 1280 and 1440px, plus 820/912px Hero regression samples. Verify no unintended overflow, normal text 4.5:1, large text/required indicators 3:1, visible focus and applicable targets. Use the task's specific checks; later global QA includes other engines, a physical mobile and agreed performance budgets. Record evidence, do not claim those checks ran during documentation work.

## Installed Impeccable integration

Version 4.13.2 init product schema 1 and document scan-mode canonical DESIGN.md/frontmatter with schema-2 sidecar. Root context is inherited by frontend/. No new world was seeded. The existing reassessment approval supplies confirmed product facts; exact tokens come from current CSS and approved documentation.

No new creative North Star or synthetic tonal ramp was approved, so none is invented. Optional buildPath (comp-first versus code-first for future landing/showcase work) remains unset; choose explicitly when relevant. No image or surface is being built in AMSAF-039, so this is not a blocker. Live setup/injection is deferred because this execution prohibits application source edits. The existing developer-local hook consent is preserved, not copied into shared config. No login, service, plugin or runtime configuration is changed.

Version-control guidance: PRODUCT.md, DESIGN.md, .impeccable/design.json and future approved .impeccable/config.json, surfaces/, live/config.json or critique/ignore.md are shared artifacts. Do not blanket-ignore .impeccable/. Keep config.local.json and runtime-generated private/review material local. No staging/commit/push is authorized by this workflow.
