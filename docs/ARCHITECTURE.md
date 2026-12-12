# AMSAF architecture

## Scope and baseline

AMSAF is one Next.js application in `frontend/`, with project documentation at the repository root and in `docs/`. The commercial homepage, product pages, contact page, professional portfolio and project details are public routes within that application. Start with static, typed content. A protected administrative panel and persistent editing follow AMSAF-018 runtime/provider proofs and AMSAF-042 workflow acceptance in Functionality. Full publication preparation follows later in AMSAF-017. A separate backend, generic CMS, theme system, and plugin platform are outside the current scope.

The current application uses Next.js App Router/Turbopack, React/React DOM, strict TypeScript, Tailwind CSS, Vitest and Playwright with npm. The manifest currently declares Next.js `^16.4.6`, React/React DOM `19.3.0`, Vitest `^5.1.1` and Playwright `1.65.0`; exact installed/resolved versions are owned by [package-lock.json](../frontend/package-lock.json), not this narrative. See [package.json](../frontend/package.json) for scripts and constraints. The `@/*` alias resolves to `frontend/src/*`.

## Shared service Editorial template

The approved Institutional Websites page is the visual and behavioral reference for all four service detail routes. `EditorialServicePage` composes nine sections in one order: Hero, Identification, Benefits, Demonstration, Scope, Investment, FAQ, final CTA and Related Solutions. `editorial-service-sections.tsx` exposes the eight content sections; the existing `OtherServiceSolutions` provides the ninth and excludes the current route dynamically. All routes reuse the same CSS, motion boundaries, responsive shell, preview selection and exclusive accordion. Route changes reset local selection/accordion state. The obsolete `ServiceDetail` implementation is removed.

`config/service-editorial.ts` owns a typed per-route registry for editorial content, FAQs, independent preview options, optional demonstration URL and SEO overrides. `config/services.ts` remains the source of approved prices, scope and WhatsApp destinations. `buildServiceMetadata` accepts independent title/description overrides without changing indexing gates. No new dependency or parallel page implementation is introduced.

All four services now have their own approved editorial records, FAQ entries and SEO metadata. All four have four final demonstration previews and an approved external URL: Altera, Sonora, Helena Duarte and Grão & Afeto. Structural migration alone does not constitute editorial approval.

The shared entrance profile follows the homepage: 1100ms heading, 900ms accent, 800ms copy, 900ms items, 160ms stagger and `cubic-bezier(0.38, 0, 0.28, 1)`. This supersedes historical compact timing notes below; interaction and ambient-cycle timings remain independent. The Institutional page retains its approved markup, content, geometry, styles and behavior.

## Landing Pages editorial content and Sonora demonstration

The owner approved the complete nine-section Landing Pages content and Sonora integration on 2026-12-10. The service-specific record in `config/service-editorial.ts` owns its copy, FAQ entries and SEO title/description. The catalog retains the approved R$ 750 starting price and commercial conditions; basic search engine optimization was explicitly added to its baseline scope. Search and sales answers explain contributing factors without guaranteeing rankings or conversions.

The four Sonora previews reuse `ServiceDemonstration` and the Altera integration pattern without changing shared markup, CSS, motion or interactions. Native controls map product presentation to `sonora-home.webp`, interactive experience to `sonora-noise.webp`, benefits/differentiators to `sonora-battery.webp`, and conversion journey to `sonora-conversion.webp`. All files are 1600x800 WebP assets under `frontend/public/gallery/services/`. The homepage and dynamically related Landing Page thumbnails reuse the same home asset through `service-showcase.ts`.

Both homepage and service demonstration anchors use the owner-provided production URL `https://sonora.amsaf.com.br`, opening a new tab with `rel="noopener noreferrer"`. The four options are active, the first is selected initially, and no Sonora screenshot or URL gap remains. Sonora is explicitly a fictional premium-audio brand; its demonstration features do not expand the contracted service scope. The shared 2:1 frame, finite image transition, entrance motion, ambient field, responsive order and reduced-motion handling are preserved.

## Portfolio editorial content and Helena Duarte demonstration

The Portfolio service uses its approved nine-section editorial record, FAQ entries and independent SEO metadata. Its approved R$ 1,090 starting price and payment conditions are preserved. The base scope includes the responsive work gallery, professional profile page, contact/social links, domain configuration/publication and basic search engine optimization. Domain registration/renewal and recurring hosting costs are excluded from development pricing. Optional content management or individual project pages require a separately defined proposal; the demonstration does not extend the base deliverables.

The owner approved the completed Helena Duarte integration on 2026-12-10. Four independent 1600x800 WebP assets in `frontend/public/gallery/services/` map work selection to `helena-home.webp`, project presentation to `helena-project.webp`, professional background to `helena-about.webp`, and contact channels to `helena-contact.webp`. All four native selection controls are active with the first initially selected. No Helena screenshot or URL gaps remain.

The homepage Services image and related-service thumbnails reuse `helena-home.webp` through shared showcase configuration. Homepage and service demonstration anchors use the owner-provided production URL `https://helena.amsaf.com.br`, opening a new tab with `rel="noopener noreferrer"`. The existing Altera/Sonora integration architecture, 2:1 reserved frame, image transition, motion, ambient field, responsive layout and reduced-motion handling are unchanged. Helena Duarte remains explicitly a fictional architecture photographer, separate from verified client work.

## Institutional demonstration

`ServiceDemonstration` is the reusable selection boundary: typed options own four independent 1600x800 WebP previews in `public/gallery/services/` (home, services, about and contact). The homepage reuses `altera-home.webp`. Native radios provide keyboard/touch selection, the reserved 2:1 frame prevents shifts, and ready images fade for 260ms over an opaque previous image. Rapid selection resolves to the latest choice; reduced motion settles immediately. The preview itself is not a link; its integrated footer owns the external CTA.

`DemonstrationMotion` wraps server-rendered section content. Finite native WAAPI entrances coordinate the heading mask/blue emphasis, following introduction, sequential desktop controls/separators and frame. Tablet/mobile observe content in natural reading order. Reduced motion, focus, width changes, fragment navigation and document hiding settle the effects. The blue field behind the frame is static, reaches full transparency before its bounds and never moves or loops. No autoplay or automatic image switching.

The approved external URL is `https://altera.amsaf.com.br/`, configured in both institutional Editorial content and the homepage Services showcase. Existing anchors open a new tab with `rel="noopener noreferrer"`; hover and entrance behavior are unchanged. The custom domain is active (checked on 2026-12-11).

Below 48rem, the same boundary shows 1080x1440 portrait captures of the published mobile sites through a `<picture>` source, with the options in a two-column grid above the preview and a single caption for the selected option. Tablet and desktop keep the 2:1 captures and their previous order.

## Commercial Websites demonstration

Four Grão & Afeto previews map business presentation to `grao-home.webp`, menu and categories to `grao-menu.webp`, environment to `grao-about.webp`, and contact and visit to `grao-visit.webp`. The approved external URL is `https://grao.amsaf.com.br`. Grão & Afeto is explicitly a fictional coffee shop; its features do not extend the contracted scope.

## Institutional investment

`InvestmentMotion` wraps the shared Editorial section while leaving its content server-rendered. Investment copy belongs to `config/service-editorial.ts`; the complete formatted price still comes from the service catalog. The approved static checkpoint is `9840f89`. The presentation has no pricing card or maintenance offer; its blue WhatsApp CTA retains white text/icon and the established accent-primary contrast treatment.

One finite native WAAPI sequence reveals the masked heading and blue emphasis, introduction, upper rule, label, whole price, supporting description, intermediate rule, proposal, CTA and lower rule. Desktop uses coordinated timing; below 1024px, independent viewport groups preserve reading order through predecessor start times. Transform-only decorative rules retain transparent layout borders. Reduced motion, focus, width changes, fragment navigation and hidden-document interruptions settle effects to readable defaults; observers/listeners are cleaned up. No counting, autoplay or continuous effect is introduced.

The static ambient field is anchored to the price's content-sized paragraph, centered behind the value rather than the full investment column. A bounded radial gradient uses the existing blue at 20% center and 8% intermediate opacity, reaching transparency at 90% before the layer edges. It remains stationary, including under reduced motion. No other section or global motion token changes.

## Institutional FAQ

`FaqMotion` wraps the shared Editorial FAQ section with server-rendered content. The independent `ServiceFaq` boundary retains nullable single-index state, initially collapsed answers, full-row native buttons, labelled panels and inert hidden content. The centered single-column composition remains limited to 1000px, with subtle horizontal rules, blue emphasis and no card or ambient field.

The approved compact entrance rhythm reads `service-entrance-timing.ts`: 540ms heading mask, 420ms accent/copy, 440ms rows, 240ms top-rule fade and 60ms row staggering. The introduction begins after 240ms; the first eligible row follows after another 220ms. Concurrently visible content completes in approximately 1.26s. Independent unmasked viewport targets retain natural reading order on narrow screens. Reduced motion, focus, width changes, fragment navigation and hidden documents settle prepared effects; cleanup releases listeners and observers.

Accordion interaction remains separate: 280ms grid/opacity expansion, 220ms vertical icon-stroke scaling and 180ms active-color/opacity feedback, only with no reduced-motion preference. Entrance cancellation leaves interaction transitions intact. No continuous effect is introduced.

## Approved public routes

Service detail pages use the `/servicos` namespace. All four pages share `app/servicos/(editorial)/layout.tsx` to reuse the homepage's `CommercialHeader` through the existing `ServiceLayout` shell and footer. Route groups do not appear in public URLs. `/servicos` is reserved for a future overview and currently returns 404. Until it exists, every link to the service overview (header, footer, breadcrumb, structured data and the related-services link) uses `servicesOverviewHref`, a temporary `/#servicos` destination in `config/service-routes.ts`. **Dependency:** implementing `/servicos` (AMSAF-047) requires changing that constant and adding the route to the sitemap. The former `/landing-pages`, `/portfolios`, `/comerciais` and `/institucionais` URLs permanently redirect (308) to their corresponding detail pages, preserving query parameters.

`config/service-routes.ts` owns the new service paths and legacy redirects. Service metadata resolves canonical URLs from those paths once the official domain is configured; the sitemap includes them only when the existing indexing gate is enabled. No production domain or indexing authorization is introduced by this migration.

## Search and sharing metadata

`lib/site-metadata.ts` builds page titles, descriptions and Open Graph data; Next.js derives the Twitter card from them. The 1200x630 images in `public/sharing/` keep the brand and headline inside the central 630px square, so they survive square cropping. `lib/structured-data.ts` emits JSON-LD for the homepage (Organization, WebSite) service pages (Service, BreadcrumbList, FAQPage) and project pages (CreativeWork with the client site as `workExample`, BreadcrumbList) from existing configuration. AMSAF is described as an Organization serving Recife and its metropolitan region first, with online service throughout Brazil and no implied physical presence elsewhere; registration, address, opening hours, reviews and credentials must not be added without verified facts.

Absolute URLs (canonical, `og:url`, sharing images, structured-data URLs) depend on `siteSeo.siteUrl`, which stays undefined until publication. Indexing remains disabled.

The institutional Editorial Hero passes server-rendered children through `ServiceHeroMotion`, a small client boundary responsible only for entrance settlement and ambient-light lifecycle. CSS starts a finite 1.2s sequence at first paint and remains readable without hydration; reduced motion and disabled scripting use the static composition. Scroll, focus, pointer input, resize, fragment navigation and page hiding settle the entrance. A stationary layout pseudo-element breathes over 16s only after settlement on desktop, pausing when offscreen or hidden. No animation library or homepage motion dependency is introduced.

The Identification section uses a separate `IdentificationMotion` boundary with server-rendered children. Native finite WAAPI effects start after scroll intent and IntersectionObserver entry: one coordinated desktop chapter, or an introductory block plus independent row triggers below 1024px. Row borders and the list's top rule reveal with their content. Readable default styles remain intact; cancellation removes effect styles on reduced motion, width changes, fragment navigation, focus or page hiding. Desktop/mobile observation uses unmasked targets, avoiding an initially empty clipping region blocking its own trigger. No continuous effect or dependency is added.

Benefits uses `BenefitsMotion` for a finite reading sequence and a single 2400ms timeline fill. The heading mask and blue accent resolve precede the copy/detail and timeline. On narrower screens, content groups trigger on viewport entry and the timeline waits for the detail entrance. Its line uses scaleX with a fixed origin; time-label delays derive from their measured horizontal centers, with 00:00 and 23:59 anchored at the endpoints. Complete filled/highlighted styles are the default, restored by effect cleanup or reduced-motion interruption. No layout dimensions, ambient light or looping effects are animated.

| Route                        | Responsibility                                                       |
| ---------------------------- | -------------------------------------------------------------------- |
| `/`                          | Commercial homepage and service discovery.                           |
| `/servicos/landing-pages`             | Landing Pages service.                                               |
| `/servicos/portfolios`                | Portfolios service.                                                  |
| `/servicos/sites-institucionais`            | Institutional Websites service.                                      |
| `/servicos/sites-comerciais`                | Commercial Websites service.                                         |
| `/contato`                   | Contact guidance and primary WhatsApp action. No contact form.       |
| `/portfolio`                 | Antônio Marcos's professional profile and verified project listing.  |
| `/projetos/[slug]`           | Commercial project page backed by a project-specific record. `/portfolio/projetos/[slug]` redirects here permanently. |

M1 uses static, typed project records with unique slugs. The portfolio listing and detail route read the same records. The build prerenders a detail page for each approved slug, and unknown slugs return HTTP 404. Each page uses one three-section template: presentation, about the project and closing. Persistence/provider decisions belong to AMSAF-018; full hosting/publication verification belongs to AMSAF-017.

**Adding a commercial project.** Project pages need no structural change: add one record to `config/projects.ts` (category, description, need, solution, characteristics and the live URL, verified against the client site), three screenshots in `public/gallery/projects/` (16:9 main view, 16:10 desktop view, two 390:844 mobile views) and a 1200x630 sharing image at `public/sharing/projetos/<slug>.jpg` that follows the service sharing composition. The homepage card, page, metadata, canonical URL, sitemap entry and JSON-LD derive from the record. Unit tests check that every referenced image exists.

| Location                   | Current responsibility                                                                                       |
| -------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `frontend/src/app/`        | Root document and metadata, public pages and layouts, global styles, robots, and sitemap. The root sets `lang="pt-BR"`. |
| `frontend/src/components/` | Shared site shell, hero, sections and service page components. The shell receives navigation from route layouts. |
| `frontend/src/config/`     | Static service, contact, professional profile, project, and site identity content, plus centralized SEO settings. |
| `frontend/src/types/`      | Shared content and navigation contracts.                                                                     |
| `frontend/public/gallery/` | Service demonstration previews and optimized conceptual Hero WebP screenshots.                                                                                    |
| `frontend/tests/`          | Node-based Vitest checks for service and project structure, indexing, and sitemap behavior.                  |

The approved cinematic homepage Hero lives in `frontend/src/app/(home)/_components/hero/`. The homepage layout reuses `CommercialLayout` and `SiteShell` through an optional `headerContent` slot, wrapping the commercial header in the Hero surface while preserving one main landmark and the existing footer. The scene is a section within that main. A resize observer reserves the approved background gradient area independently of the longer homepage, and scoped anchor scroll margins account for the sticky header. The generic `components/hero.tsx` remains shared by other pages. Optimized conceptual screenshots remain in `frontend/public/gallery/hero/`. The former `/experimentos/hero` page was retired after promotion on 2026-12-04.

The browser regression in `frontend/tests/browser/` checks the introduction on `/` against `next dev` with App Router Strict Mode, as well as the homepage landmarks, content sections, metadata, anchors, and retired-route 404s.

Indexing is currently disabled and the canonical site URL is unset. The layout uses the indexing flag, robots disallows crawling, and the sitemap function returns no entries. When authorized for production, keep route metadata, robots, and sitemap aligned with the central policy. Include the fixed public URLs and concrete published project URLs in the production sitemap and keep previews non-indexable. Protect private resources through authorization.

Each of the eight approved public route patterns uses a route layout with `SiteShell` to render the header, main landmark, and footer. The four services share a composition. Home and contact share the commercial composition. The portfolio page lives in `app/portfolio/(profile)/`. Project pages live in `app/projetos/` and use the commercial composition. The profile route group resolves to `/portfolio`.

M2 uses the root layout and global styles for one dark visual foundation, with route layouts supplying distinct navigation. The mobile disclosure belongs in the shared shell; the commercial header opts into its full-screen menu, while the professional portfolio keeps the dropdown panel. Commercial layouts pass `CommercialFooter` through `SiteShell`'s `footerContent` slot; the portfolio keeps the default footer. The root 404 uses the commercial composition, which supplies its single main landmark and skip link. See [EPIC-02](BACKLOG.md#epic-02--visual-identity-m2).

The [approved visual specification](DESIGN_SYSTEM.md#m2-approved-visual-specification) sets the planned M2 implementation boundaries:

- **Fonts.** Commit Latin-subset WOFF2 files and their OFL licences under `frontend/src/app/fonts/`, and load them with `next/font/local` from the root layout. Builds and visitors then make no third-party font requests.
- **Tokens.** Extend the Tailwind theme in `globals.css`.
- **Icons.** Use local inline SVG components with no icon dependency.

The service catalog supplies the homepage and detail pages in the approved display order. Starting prices and optional monthly maintenance are stored as integer centavos in BRL; starting prices render only on the service pages and maintenance amounts are not rendered. `config/contact.ts` owns the WhatsApp destination and generates the encoded, prefilled message for each service and intent (general contact or proposal). On service pages, the header takes the message from `hrefByPath`; other pages open an empty conversation. The project collection is shared across the commercial showcase, professional portfolio, and project details. Empty collections represent unavailable professional and project material and allow the page to omit that content.

Each service route passes its catalog record and independently configured Editorial record to `EditorialServicePage` inside the shared Editorial layout. Scope notes render when supplied; approved catalog prices and WhatsApp destinations feed the shared Investment section. The global commercial header replaces the former service selector; the Hero breadcrumb and dynamic Related Solutions provide service context and navigation.

## Required adaptations

- Replace the template-specific copy, navigation, gallery examples, and metadata with AMSAF content in M1. Review the shell and component contracts for reuse across the homepage, product details, contact page, professional portfolio, and project details. The inherited package name remains `portfolio-foundation`.
- Keep public copy in Brazilian Portuguese and document approved visual choices in M2. Existing styles provide a neutral scaffold.
- Reassess inherited service assumptions in AMSAF-018 (Functionality) and full hosting configuration in AMSAF-017 (Publication). Vercel was a template possibility. Cloudflare is the deployment target to validate. Authentication, content and media providers, and optional analytics or search integrations remain undecided. None of these integrations are configured in the repository.

## Technical risks and validation gates

| Risk                       | What to decide and verify                                                                                                                                                                                                                                                                                                                                                      |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Cloudflare deployment      | The repository has no Cloudflare runtime configuration. Choose a deployment path that supports the pinned Next.js App Router app and the panel's server needs. Verify the build, public and metadata routes, static assets, environment bindings, and representative server requests in a Cloudflare preview. A local Next.js build alone cannot verify runtime compatibility. |
| Authentication             | Decide the provider, operator access policy, and session lifecycle. In preview, verify cookie and callback behavior on the selected runtime, server-side authorization for protected reads and mutations, sign-out, and rejection of expired or unauthorized sessions. Keep credentials server-side.                                                                           |
| Persistent content storage | Decide editable fields, schema, source of truth, publication and cache behavior, migrations, and recovery. Verify authorized writes, survival across redeploys, public reads, and cache refresh. Treat bundled static configuration as an initial content source.                                                                                                              |
| Image management           | Local SVGs exercise bundled assets only. Choose storage, delivery and optimization, upload limits and validation, access controls, alt text handling, and replacement and deletion rules. Verify representative uploads and `next/image` behavior on the target runtime. Test recovery from partial failures that could leave broken references or orphaned files.             |

Consult Cloudflare's current Next.js guidance when executing the compatibility task. Record minimal target-runtime capability proofs in AMSAF-018 before AMSAF-019/020 depend on them; keep full preview/domain/deploy/rollback validation in AMSAF-017 after QA. A technical proof is not launch authorization. [Cloudflare Next.js deployment guide](https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/)

## Dependency rules

- `app` composes route-level UI and can use components, configuration, types, and feature or service modules once they are needed.
- Keep feature-specific data, types, and behavior close to their feature. Create `features/` or `lib/` when concrete responsibilities justify them. Avoid dependencies between sibling features and cycles between layers.
- Shared components can consume typed props and shared contracts. Keep feature-specific content in its owning route, feature, or configuration. Data, configuration, services, and types do not import presentation. Configuration may import shared types.
- Keep the indexing policy centralized for metadata, robots, and sitemap. Give external integrations clear boundaries and introduce them when the corresponding task requires them.

## Conventions

Use kebab-case for filenames and directories, PascalCase for components and types, and camelCase for functions and variables. Use English and Conventional Commits for commit messages. Use `AMSAF-###` for tasks and `EPIC-##` for epic identifiers.


## Documentation and development gates

The four phases in docs/ROADMAP.md govern execution; M1–M6 remain historical references. PRODUCT.md owns the confirmed product summary; DESIGN.md is the synchronized machine-readable visual context and docs/DESIGN_SYSTEM.md retains detailed approval provenance. docs/BACKLOG.md owns task states and independent acceptance; docs/FRONTEND_WORKFLOW.md defines the per-surface record. Do not infer final page approval from structural completion or shared primitives. AMSAF-016 remains Done. AMSAF-040 is Done after owner-approved static, functional, motion and lighting stages and final local QA. See AMSAF-040-FINAL-QA.md for accepted scope and platform limitations. Only its final local commit is authorized; no push or deployment.


## AMSAF-040 presence section and mobile carousel

**Current contract and closure (2026-12-08).** AMSAF-040 is Done after owner approval and [final local QA](AMSAF-040-FINAL-QA.md). `presence-motion.ts` signals settled/bypassed entrances to `presence-light.ts` inside the existing carousel boundary. One fixed group pseudo-layer animates opacity over 16 seconds with 18px diffusion; observer, viewport/pointer media, visibility and reduced-motion listeners gate activity and clean up on unmount. It is desktop-only and does not move cards. The background projects the Hero's lower light into this section with its existing height variable, then blends into canvas, without editing Hero source. Mobile controls use seven overlapping 420ms fades; actual index/direction update atomically and only backward indicator origin changes. No dependency or new client boundary. Historical iteration notes below retain their original scope.

The approved static composition remains in `app/(home)/_components/digital-presence.tsx` with prefixed `digital-presence.css`: exact approved content, a centered introduction, 24px card headings, existing typography/color/radius/container/gutters, four columns from 1280px and 2x2 from 768px. The Hero and other homepage sections are unchanged.

The authorized functional iteration introduces only `presence-carousel.tsx` as a feature-local client boundary. The server component passes the card children and title strings; no homepage/header/card-content module is promoted into the client graph. Native horizontal mobile scrolling and CSS mandatory snapping provide movement/alignment. A passive scroll observer synchronizes the existing indicator/counter; native scrollend with an idle fallback supplies polite settled-position feedback. Mobile Left/Right/Home/End keys preserve list focus and reduced-motion preferences. ResizeObserver/media changes retain the logical active card across mobile/grid transitions. No dependency or custom drag/animation engine.

All content remains available without JavaScript, with the initial decorative counter as fallback. The review alias still renders Home directly. See the [static record](AMSAF-040-CARDS.md), [carousel record](AMSAF-040-CAROUSEL.md), [R02 evidence](AMSAF-040-MOTION-R02.md), [mobile refinement](AMSAF-040-MOBILE-REFINEMENT.md) and [final QA/closure](AMSAF-040-FINAL-QA.md). AMSAF-040 is Done; other engines, physical devices and sustained performance retain the documented verification limits. No push or deployment is authorized.

Historical first motion iteration (2026-12-07, subsequently rejected): `presence-motion.ts` is a route-local imperative installer invoked by a separate effect in the existing PresenceCarousel boundary. One IntersectionObserver starts bounded WAAPI entrances from readable defaults; cleanup and input/preference/visibility/resize interruptions cancel and retire them. Mobile cards never animate. CSS supplies neutral border and segment-color transitions; reduced motion retains brief color feedback only. Server-rendered content, native carousel logic, global tokens, Hero and client/server composition remain unchanged. No new dependency or client boundary. See [motion evidence](AMSAF-040-MOTION.md). This supersedes the historical motion deferral only within the newly authorized scope; AMSAF-040 remains In progress and no new commit is authorized.

Motion Revision 02 supersedes the rejected small-distance pass. The same installer observes the heading and each grid-row entry; the heading establishes a chapter clock for the paragraph, blue-word resolution and staggered grid groups. WAAPI clip-path/transform/opacity express visible revelation without changing server markup, line wrapping or layout. Tablet rows wait until visible and preserve row-major order. Ordinary vertical wheel events and height-only mobile chrome resizing no longer retire the sequence; horizontal carousel wheel input, direct track engagement, width changes, fragment navigation, hidden document and reduced-motion changes still settle. Native navigation code and client/server boundaries remain unchanged. See [Revision 02](AMSAF-040-MOTION-R02.md); owner visual approval and scoped local commit authorization are recorded below, while final QA remains open.

Revision 02 activation additionally prepares native effects before reading-area entry, observes the stable introduction box rather than masked text, and uses a single-use passive first-scroll gate. This avoids on-entry disappearance and a tall viewport spending the chapter during the Hero. No ongoing scroll sampling or animation scrubbing is introduced; reduced motion/direct anchors/API failure bypass or cancel preparation. The [Revision 02 record](AMSAF-040-MOTION-R02.md) supersedes the old always-readable-animation-frame thesis while retaining complete default/server/no-JS states.

Owner approval checkpoint: The owner manually reviewed and visually approved Motion Revision 02 and authorized the scoped local commit `feat(home): animate digital presence section`. Preserve the approved static composition, content, native carousel and Hero without further motion refinement. AMSAF-040 remains In progress until final QA. Physical iOS/Android, Safari/Firefox, real assistive technology and sustained low-end-device frame pacing remain unverified. No push, deployment or closure is authorized.
