# AMSAF architecture

## Scope and baseline

AMSAF is one Next.js application in `frontend/`, with project documentation at the repository root and in `docs/`. The commercial homepage, product pages, contact page, professional portfolio and project details are public routes within that application. Start with static, typed content. A protected administrative panel and persistent editing follow the integration decisions in M4. A separate backend, generic CMS, theme system, and plugin platform are outside the current scope.

The inherited baseline is Next.js 16.4.1 with App Router and Turbopack, React and React DOM 19.3.0, TypeScript 5.9.3 in strict mode, Tailwind CSS and its Turbopack loader at 4.3.3, Vitest 3.2.4, and npm. See [package.json](../frontend/package.json) and [package-lock.json](../frontend/package-lock.json). The `@/*` alias resolves to `frontend/src/*`.

## Approved public routes

| Route                        | Responsibility                                                       |
| ---------------------------- | -------------------------------------------------------------------- |
| `/`                          | Commercial homepage and service discovery.                           |
| `/landing-pages`             | Landing Pages service.                                               |
| `/portfolios`                | Portfolios service.                                                  |
| `/institucionais`            | Institutional Websites service.                                      |
| `/comerciais`                | Commercial Websites service.                                         |
| `/contato`                   | Contact guidance and primary WhatsApp action. No contact form.       |
| `/portfolio`                 | Antônio Marcos's professional profile and verified project listing.  |
| `/portfolio/projetos/[slug]` | Shared project detail structure backed by a project-specific record. |

M1 uses static, typed project records with unique slugs. The portfolio listing and detail route read the same records. The build prerenders a detail page for each approved slug, and unknown slugs return HTTP 404. Each detail presents its project-specific content and renders optional technologies, decisions, results, links, and images when the record provides them. Hosting and persistence decisions remain in M4.

| Location                   | Current responsibility                                                                                       |
| -------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `frontend/src/app/`        | Root document and metadata, public pages and layouts, global styles, robots, and sitemap. The root sets `lang="pt-BR"`. |
| `frontend/src/components/` | Shared site shell, hero, sections, gallery, and card. The shell receives navigation from route layouts and the card uses `next/image`. |
| `frontend/src/config/`     | Static service, contact, professional profile, project, and scaffold content, plus centralized SEO settings. |
| `frontend/src/types/`      | Shared content and navigation contracts.                                                                     |
| `frontend/public/gallery/` | Local demonstration SVGs and optimized conceptual Hero WebP screenshots.                                                                                    |
| `frontend/tests/`          | Node-based Vitest checks for service and project structure, indexing, and sitemap behavior.                  |

The approved cinematic homepage Hero lives in `frontend/src/app/(home)/_components/hero/`. The homepage layout reuses `CommercialLayout` and `SiteShell` through an optional `headerContent` slot, wrapping the commercial header in the Hero surface while preserving one main landmark and the existing footer. The scene is a section within that main. A resize observer reserves the approved background gradient area independently of the longer homepage, and scoped anchor scroll margins account for the sticky header. The generic `components/hero.tsx` remains shared by other pages. Optimized conceptual screenshots remain in `frontend/public/gallery/hero/`. The former `/experimentos/hero` page was retired after promotion on 2026-12-04.

The browser regression in `frontend/tests/browser/` checks the introduction on `/` against `next dev` with App Router Strict Mode, as well as the homepage landmarks, content sections, metadata, anchors, and retired-route 404s.

Indexing is currently disabled and the canonical site URL is unset. The layout uses the indexing flag, robots disallows crawling, and the sitemap function returns no entries. When authorized for production, keep route metadata, robots, and sitemap aligned with the central policy. Include the fixed public URLs and concrete published project URLs in the production sitemap and keep previews non-indexable. Protect private resources through authorization.

Each of the eight approved public route patterns uses a route layout with `SiteShell` to render the header, main landmark, and footer. The four services share a composition. Home and contact share the commercial composition. The portfolio page lives in `app/portfolio/(profile)/`. The project detail page belongs under `app/portfolio/projetos/` so their shells are siblings. The profile route group resolves to `/portfolio`.

M2 uses the root layout and global styles for one dark visual foundation, with route layouts supplying distinct navigation. The mobile disclosure belongs in the shared shell. The root 404 uses the commercial composition, which supplies its single main landmark and skip link. See [EPIC-02](BACKLOG.md#epic-02--visual-identity-m2).

The [approved visual specification](DESIGN_SYSTEM.md#m2-approved-visual-specification) sets the planned M2 implementation boundaries:

- **Fonts.** Commit Latin-subset WOFF2 files and their OFL licences under `frontend/src/app/fonts/`, and load them with `next/font/local` from the root layout. Builds and visitors then make no third-party font requests.
- **Tokens.** Extend the Tailwind theme in `globals.css`.
- **Icons.** Use local inline SVG components with no icon dependency.

The service catalog supplies the homepage and detail pages in the approved display order. Starting prices and optional monthly maintenance are stored as integer centavos in BRL for formatting at render time. The commercial header and service records reference the same WhatsApp link. The project collection is shared across the commercial showcase, professional portfolio, and project details. Empty collections represent unavailable professional and project material and allow the page to omit that content.

Each of the four service routes passes its catalog record to `ServiceDetail` inside the shared service layout. The selector reads the catalog and marks the current route. The detail renders a scope note when the record provides one. The price and contact summary follows the detail in reading order and sits beside it on wider screens.

## Required adaptations

- Replace the template-specific copy, navigation, gallery examples, and metadata with AMSAF content in M1. Review the shell and component contracts for reuse across the homepage, product details, contact page, professional portfolio, and project details. The inherited package name remains `portfolio-foundation`.
- Keep public copy in Brazilian Portuguese and document approved visual choices in M2. Existing styles provide a neutral scaffold.
- Reassess the inherited hosting and service assumptions in M4. Vercel was a template possibility. Cloudflare is the deployment target to validate. Authentication, content and media providers, and optional analytics or search integrations remain undecided. None of these integrations are configured in the repository.

## Technical risks and validation gates

| Risk                       | What to decide and verify                                                                                                                                                                                                                                                                                                                                                      |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Cloudflare deployment      | The repository has no Cloudflare runtime configuration. Choose a deployment path that supports the pinned Next.js App Router app and the panel's server needs. Verify the build, public and metadata routes, static assets, environment bindings, and representative server requests in a Cloudflare preview. A local Next.js build alone cannot verify runtime compatibility. |
| Authentication             | Decide the provider, operator access policy, and session lifecycle. In preview, verify cookie and callback behavior on the selected runtime, server-side authorization for protected reads and mutations, sign-out, and rejection of expired or unauthorized sessions. Keep credentials server-side.                                                                           |
| Persistent content storage | Decide editable fields, schema, source of truth, publication and cache behavior, migrations, and recovery. Verify authorized writes, survival across redeploys, public reads, and cache refresh. Treat bundled static configuration as an initial content source.                                                                                                              |
| Image management           | Local SVGs exercise bundled assets only. Choose storage, delivery and optimization, upload limits and validation, access controls, alt text handling, and replacement and deletion rules. Verify representative uploads and `next/image` behavior on the target runtime. Test recovery from partial failures that could leave broken references or orphaned files.             |

Cloudflare's current Next.js guidance is a starting point for the compatibility check. Record the selected path and evidence in M4 before relying on it for M5. [Cloudflare Next.js deployment guide](https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/)

## Dependency rules

- `app` composes route-level UI and can use components, configuration, types, and feature or service modules once they are needed.
- Keep feature-specific data, types, and behavior close to their feature. Create `features/` or `lib/` when concrete responsibilities justify them. Avoid dependencies between sibling features and cycles between layers.
- Shared components can consume typed props and shared contracts. Keep feature-specific content in its owning route, feature, or configuration. Data, configuration, services, and types do not import presentation. Configuration may import shared types.
- Keep the indexing policy centralized for metadata, robots, and sitemap. Give external integrations clear boundaries and introduce them when the corresponding task requires them.

## Conventions

Use kebab-case for filenames and directories, PascalCase for components and types, and camelCase for functions and variables. Use English and Conventional Commits for commit messages. Use `AMSAF-###` for tasks and `EPIC-##` for epic identifiers.

## AMSAF-040 presence section and mobile carousel

**Current contract and closure (2026-12-08).** AMSAF-040 is Done after owner approval and [final local QA](AMSAF-040-FINAL-QA.md). `presence-motion.ts` signals settled/bypassed entrances to `presence-light.ts` inside the existing carousel boundary. One fixed group pseudo-layer animates opacity over 16 seconds with 18px diffusion; observer, viewport/pointer media, visibility and reduced-motion listeners gate activity and clean up on unmount. It is desktop-only and does not move cards. The background projects the Hero's lower light into this section with its existing height variable, then blends into canvas, without editing Hero source. Mobile controls use seven overlapping 420ms fades; actual index/direction update atomically and only backward indicator origin changes. No dependency or new client boundary. Historical iteration notes below retain their original scope.

The approved static composition remains in `app/(home)/_components/digital-presence.tsx` with prefixed `digital-presence.css`: exact approved content, a centered introduction, 24px card headings, existing typography/color/radius/container/gutters, four columns from 1280px and 2x2 from 768px. The Hero and other homepage sections are unchanged.

The authorized functional iteration introduces only `presence-carousel.tsx` as a feature-local client boundary. The server component passes the card children and title strings; no homepage/header/card-content module is promoted into the client graph. Native horizontal mobile scrolling and CSS mandatory snapping provide movement/alignment. A passive scroll observer synchronizes the existing indicator/counter; native scrollend with an idle fallback supplies polite settled-position feedback. Mobile Left/Right/Home/End keys preserve list focus and reduced-motion preferences. ResizeObserver/media changes retain the logical active card across mobile/grid transitions. No dependency or custom drag/animation engine.

All content remains available without JavaScript, with the initial decorative counter as fallback. The review alias still renders Home directly. See the [static record](AMSAF-040-CARDS.md), [carousel record](AMSAF-040-CAROUSEL.md), [R02 evidence](AMSAF-040-MOTION-R02.md), [mobile refinement](AMSAF-040-MOBILE-REFINEMENT.md) and [final QA/closure](AMSAF-040-FINAL-QA.md). AMSAF-040 is Done; other engines, physical devices and sustained performance retain the documented verification limits. No push or deployment is authorized.

Historical first motion iteration (2026-12-07, subsequently rejected): `presence-motion.ts` is a route-local imperative installer invoked by a separate effect in the existing PresenceCarousel boundary. One IntersectionObserver starts bounded WAAPI entrances from readable defaults; cleanup and input/preference/visibility/resize interruptions cancel and retire them. Mobile cards never animate. CSS supplies neutral border and segment-color transitions; reduced motion retains brief color feedback only. Server-rendered content, native carousel logic, global tokens, Hero and client/server composition remain unchanged. No new dependency or client boundary. See [motion evidence](AMSAF-040-MOTION.md). This supersedes the historical motion deferral only within the newly authorized scope; AMSAF-040 remains In progress and no new commit is authorized.

Motion Revision 02 supersedes the rejected small-distance pass. The same installer observes the heading and each grid-row entry; the heading establishes a chapter clock for the paragraph, blue-word resolution and staggered grid groups. WAAPI clip-path/transform/opacity express visible revelation without changing server markup, line wrapping or layout. Tablet rows wait until visible and preserve row-major order. Ordinary vertical wheel events and height-only mobile chrome resizing no longer retire the sequence; horizontal carousel wheel input, direct track engagement, width changes, fragment navigation, hidden document and reduced-motion changes still settle. Native navigation code and client/server boundaries remain unchanged. See [Revision 02](AMSAF-040-MOTION-R02.md); owner visual approval and scoped local commit authorization are recorded below, while final QA remains open.

Revision 02 activation additionally prepares native effects before reading-area entry, observes the stable introduction box rather than masked text, and uses a single-use passive first-scroll gate. This avoids on-entry disappearance and a tall viewport spending the chapter during the Hero. No ongoing scroll sampling or animation scrubbing is introduced; reduced motion/direct anchors/API failure bypass or cancel preparation. The [Revision 02 record](AMSAF-040-MOTION-R02.md) supersedes the old always-readable-animation-frame thesis while retaining complete default/server/no-JS states.

Owner approval checkpoint: The owner manually reviewed and visually approved Motion Revision 02 and authorized the scoped local commit `feat(home): animate digital presence section`. Preserve the approved static composition, content, native carousel and Hero without further motion refinement. AMSAF-040 remains In progress until final QA. Physical iOS/Android, Safari/Firefox, real assistive technology and sustained low-end-device frame pacing remain unverified. No push, deployment or closure is authorized.
