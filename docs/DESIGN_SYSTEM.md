# AMSAF design system

**Shared service Editorial reference (2026-12-09).** The approved Institutional Websites composition now supplies all four service detail pages through one nine-section template. Preserve its layouts, spacing, responsive behavior, motion, ambient fields, interactive preview, accordion and hover treatment. Content and asset counts remain data-driven. All four service pages now have approved service-specific editorial records and four-preview demonstrations with external URLs, including Grão & Afeto. Shared entrances use the homepage-aligned 1100ms heading, 900ms accent/items, 800ms copy and 160ms stagger; these values supersede the historical shorter timing notes below. No redesign or service-overview page is included.

**Mobile demonstrations - owner-approved (2026-12-11).** Below 48rem, all four services show portrait 3:4 captures of the real mobile sites. The four options form a two-column grid above the preview, one caption describes the selected option, and the external CTA spans the frame. Tablet and desktop compositions, homepage images and related-service thumbnails are unchanged.

## Current approval scope and tool context

**Portfolio and Helena Duarte - owner-approved integration (2026-12-10).** Preserve the approved Portfolio content, FAQ entries, SEO metadata, R$ 1,090 starting price and commercial conditions. The demonstration uses four independent 1600x800 screenshots for work selection, project presentation, professional background and contact channels. Homepage and related-service thumbnails reuse `helena-home.webp`. Both demonstration anchors use `https://helena.amsaf.com.br` in a new tab. Reuse the Altera/Sonora browser frame, native selection, image transition, entrance motion, ambient lighting and responsive order; no redesign or additional functionality. Helena remains a fictional photographer. Existing focused validations are reused for consolidation without new QA or evidence.


**Landing Pages and Sonora - owner-approved content and integration (2026-12-10).** Preserve the approved nine-section service copy, brand-blue editorial emphasis, FAQ entries, R$ 750 starting price and unchanged commercial conditions. The base scope now includes approved basic search engine optimization. Sonora is a fictional premium-audio demonstration with four independent 1600x800 screenshots: product presentation, noise-cancellation experience, battery calculator and conversion journey. Reuse the Altera browser frame, selection/dissolve, ambient lighting, entrance motion and responsive behavior. Homepage and related-service thumbnails share `sonora-home.webp`; homepage/service external anchors use `https://sonora.amsaf.com.br` in a new tab. No extra deliverables, conversion guarantees, automatic switching or new visual behavior are implied. Existing validation is reused for this approved consolidation; no new QA, evidence or deployment.


**Institutional FAQ - owner-approved entrance and interaction (2026-12-09).** Preserve the centered heading/introduction, brand-blue emphasis, 1000px single-column accordion, horizontal separators and initially collapsed questions. One answer may be open at a time. The compact approved rhythm uses a 540ms masked heading, delayed 420ms blue resolve/copy, 440ms rows and 60ms staggering; the concurrently visible sequence finishes in about 1.26s. Rows and separators enter together according to viewport visibility. Full-row native buttons retain keyboard/focus behavior, 280ms expansion/collapse, a 220ms plus/minus transition and 180ms active-blue feedback. Reduced motion shows complete content and uses immediate accordion state changes. Preserve maintenance without monthly pricing and the search-engine answer without ranking guarantees. No ambient lighting, cards or continuous animation. This approval is limited to the FAQ.

**Institutional Investment - owner-approved static and motion composition (2026-12-09).** Preserve the two-column desktop layout, vertically centered left content and sequential narrow layout. Use the approved brand-blue heading emphasis, catalog-driven complete price, subtle rules and blue WhatsApp CTA with white text/icon; no card, maintenance offer or redundant copy. Native finite entrances follow the established easing: 900ms heading mask, delayed 650ms blue resolve, following introduction, expanding rules, sequential label/whole price/description, proposal and CTA. Viewport groups preserve narrow-screen reading order; reduced motion uses complete static content. The approved ambient light is static and centered on the price text itself, with a smooth transparent boundary. No animated counting, continuous lighting or frame movement. Section-specific approval does not imply approval of other sections or publication.

**Institutional Demonstration - owner-approved final experience (2026-12-09).** Preserve the two-line desktop heading and blue "na prática." emphasis, approved introduction, minimal vertical selection indicator/blue typography, consistent horizontal separators and vertically centered desktop controls. The browser-style frame contains four final 2:1 Altera screenshots and a footer with "Projeto demonstrativo" and the external CTA. Below desktop the frame/footer precede controls. Selection uses a finite 260ms dissolve; entrances follow the existing 900ms heading mask, 700ms blue resolve/copy, 800ms sequential controls and coordinated 900ms frame treatment. The ambient blue field is stationary and fades to transparency before its bounds (26% center, 12% intermediate, transparent at 90%). Respect reduced motion and preserve readable defaults. No autoplay, continuous frame movement or automatic selection. Both approved external links use https://altera.amsaf.com.br/ in a new tab; the domain is active. This approval is section-specific, not global publication approval.

**Institutional Hero motion (2026-12-09).** The owner authorized the proposed editorial entrance and stationary ambient breathing for `/servicos/sites-institucionais`: label, masked headline with blue emphasis, description and grouped CTAs overlap across 1.2s, using the existing entrance easing. Navbar and breadcrumb stay available. After settlement, a stationary 16s light varies opacity from 1 to 0.72; mobile keeps static light and reduces entrance travel from 18px to 8px. Reduced motion uses the complete static composition. Essential local validation is complete; implementation authorization does not establish final owner visual approval. Typography, content, shared navigation and subsequent sections retain their existing treatment.

The owner-approved reassessment on 2026-12-04 preserves identity/tokens and shared-component approvals but requires independent final review for all other sections/pages. **The homepage Hero has final section-level approval; AMSAF-016 remains Done. The Digital Presence static composition is approved with its final requested accent implemented; AMSAF-040 remains In progress by owner instruction.** November page/capture approvals are historical baseline evidence. AMSAF-031 through AMSAF-038 are reopened. AMSAF-040 is next; AMSAF-045 consolidates the homepage, and AMSAF-038 remains the global public visual checkpoint. No redesign is implied.

Root [PRODUCT.md](../PRODUCT.md) records confirmed product truth. Root [DESIGN.md](../DESIGN.md) and [.impeccable/design.json](../.impeccable/design.json) are synchronized portable tool context extracted from approved requirements and current source. This file retains detailed approval provenance and constraints. On disagreement, report and reconcile the derived context against explicit owner decisions; never silently replace approved identity. See [workflow and acceptance](FRONTEND_WORKFLOW.md).

## Confirmed structure and content

The committed Claude Design exports establish the structural direction below. They provide hierarchy and navigation context. Example copy, prices, claims, media, palettes, typography, spacing, and interaction behavior need separate approval.

| Reference                                                                                          | Route and section order                                                                                                                                                                                                                      |
| -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Commercial homepage](references/Home%20%28%20%29.pdf)                                             | `/`. Header and WhatsApp → introduction with site preview → digital presence and checklist → four service offers and maintenance options → selected work → process → developer introduction with portfolio link → WhatsApp contact → footer. |
| [Landing Pages product detail](references/P%C3%A1gina%20de%20produto%20%28%20landing-pages%29.pdf) | `/servicos/landing-pages`. Header and return to services → product selector → introduction, audience, base scope and customization, with starting-price and WhatsApp summary → footer with professional portfolio link.                               |
| [Professional portfolio](references/Portf%C3%B3lio%20profissional%20%28%20portfolio%29.pdf)        | `/portfolio`. Professional section navigation → introduction → skills → experience and education → software projects → return to commercial services.                                                                                        |

Four dedicated product pages are required for M1. The Landing Pages export provides the shared product-detail structure. The service slugs are approved in the [public route map](ARCHITECTURE.md#approved-public-routes). The Portfolios product is a commercial service with its own route. The M1 checklist below preserves the historical static treatment. The preview was superseded by AMSAF-016; the current presence/checklist final review is AMSAF-040.

- The commercial homepage at `/` presents the four service categories without prices. Service pages show the scope and approved starting price, customized proposals and optional maintenance without a public amount. Use the [commercial offer](commercial-offer.md#confirmed-prices-and-baseline-scopes) and format prices for Brazilian Portuguese.
- The professional portfolio at `/portfolio` presents Antônio Marcos and verified work. Its purpose is distinct from the Portfolios service.
- The approved route map adds `/contato` and `/projetos/[slug]` (formerly `/portfolio/projetos/[slug]`). Contact uses WhatsApp without a form. The M1 checklist below gives the shared project detail section order.
- Use Brazilian Portuguese for public copy, labels, and accessible names. Keep pricing and scope clear. Use WhatsApp as the primary contact action.
- Exclude contact forms, artificial scarcity, and manipulative sales tactics. Publish testimonials and results only when verified and approved.

## M1 route acceptance checklist

**Institutional Editorial navigation refinement (2026-12-08).** The owner's current direction supersedes the historical service navigation below only for `/servicos/sites-institucionais`: reuse the global commercial header and its existing responsive menu, omit the service tabs and return link, retain the contextual breadcrumb, and identify the service with a blue monospace label and short rule above the Hero headline. Remaining Hero content, subsequent sections and footer retain their current implementation.

The project owner approved this checklist in AMSAF-002 on 2026-11-08. Use it to compare the implemented M1 pages against the agreed section order, navigation, and interaction treatment.

| Route | Ordered structure | Navigation and destinations |
| --- | --- | --- |
| `/` | Commercial header → introduction with illustrative site preview → digital presence with checklist → four service offers and optional maintenance (`#servicos`) → selected work (`#trabalhos`) → process (`#como-funciona`) → developer introduction (`#sobre`) → contact invitation → commercial footer. | Header brand → `/`. Header section links go to the four anchors in order, with a professional portfolio link to `/portfolio` and a direct WhatsApp action. Hero links go to `#servicos` and `#trabalhos`. Each offer links to its service route and WhatsApp. The developer introduction links to `/portfolio`. The contact invitation (`#contato`) has one action, which opens WhatsApp. The commercial footer (AMSAF-048) links to the four service routes, `#trabalhos`, `#como-funciona`, `#sobre`, `/portfolio`, WhatsApp, `/contato`, LinkedIn and Instagram (both in a new tab), and back to the top. |
| `/servicos/landing-pages`, `/servicos/portfolios`, `/servicos/sites-institucionais`, `/servicos/sites-comerciais` | Service header → four-service selector → introduction → intended audience → base scope → customization note → summary with approved starting price, optional maintenance where applicable, and primary WhatsApp action → service footer. The summary sits alongside the main content where space allows and follows it in reading order. | Brand → `/`. Return to services → `/#servicos`. The selector lists the four routes in homepage order and identifies the current service. Footer → `/portfolio`. |
| `/contato` | Commercial header → contact heading → brief guidance on what to share → primary WhatsApp action → commercial footer. The homepage contact invitation supplies the structural model. | Reuse commercial navigation with absolute homepage anchors, including `/#servicos`. Use the approved WhatsApp destination and omit a contact form. |
| `/portfolio` | Professional header → profile introduction → skills (`#habilidades`) → experience and education (`#experiencia`) → software projects (`#projetos`) → commercial return. | Portfolio brand → `/portfolio`. Header section links go to the three anchors in order. Header and closing commercial links go to `/#servicos`. Each verified project links to its own detail URL. |
| `/projetos/[slug]` | Commercial header → presentation (category, title, description, main screenshot, external "Visitar site") → about the project (need, solution, one desktop and two mobile screenshots, four characteristics) → closing (commercial question, WhatsApp, return) → commercial footer. One template and one static record per project. | Commercial navigation. "Visitar site" opens the client site in a new tab; the return link goes to `/#trabalhos`. `/portfolio/projetos/[slug]` redirects permanently. Unknown slugs return a 404. |

- Use the Landing Pages hierarchy for all four services. The introduction, audience, base scope, customization, price, maintenance information, and contact context come from each service's own record. The commercial `/servicos/portfolios` offer shares this hierarchy and stays separate from the professional `/portfolio`.
- Project pages require every field of the template and use real screenshots of the client site with alt text. Content is verified against the live site; no invented features, testimonials or results.
- Keep the homepage preview as one static, clearly identified illustrative example and the checklist as a static list. Remove the preview category controls, checkbox affordances, and score from the prototype's M1 treatment. Keep the preview and checklist in their reference positions.
- The professional portfolio and the homepage cards link each project to its page at `/projetos/[slug]` (owner-approved 2026-12-11). The presentation and description enter with the first paint (CSS); description, screens, characteristics and closing otherwise enter once when reached, using the shared homepage timing; reduced motion shows the complete page. The homepage completed projects section (owner-approved 2026-12-11) shows only real client work aligned with the services. Each card opens the project page; the live client site stays available through its "Visitar site" action. Cards stay centered while they fit; otherwise the list scrolls horizontally with a progress bar, plus arrow buttons for pointer devices, and no autoplay. The entrance plays once with the shared homepage timing, and carousel navigation never replays it.
- The homepage process (`#como-funciona`, owner-approved 2026-12-11) draws the five steps as one path: numbers as nodes, horizontal from 64rem and vertical below it. The mandatory path is solid accent blue; the optional care follows a gray dashed connection into a dashed block outside the ordered list. Its one-time entrance fills the line step by step with the shared homepage timing; reduced motion shows the final state.
- The homepage About (`#sobre`, owner-approved 2026-12-11) centers the statement and introduction, shows three open principles with blue outline icons, and groups the founder's information beside the portrait in one surface card (portrait above when stacked). AMSAF leads; the founder is presented alone. Its one-time entrance follows the shared homepage timing; the faint blue glow behind the founder card is the section's only continuous motion and stops with reduced motion.
- The homepage contact invitation (`#contato`, owner-approved 2026-12-11) closes the page: a centered statement with "algo único." in accent on its own line, a description, one enlarged contact action (white label and icon on the accent mixed 92% with black, like the Hero and header actions) and a reassurance note. A blue light rises from beneath the section and ends in a horizon line over the center of the footer's top border; it is the strongest light on the homepage. Its one-time entrance raises the light, unmasks the heading, brings "algo único." into focus from a glow, then the description, the action with a brief swell of the light, and the note. The light then breathes on an 8 s cycle, which stops with reduced motion. The single action replaces the former guidance link to `/contato`.

## M1 public content inputs

- Use the approved commercial WhatsApp number `+5581999370547` for the homepage, service pages, and `/contato`. The direct link is `https://wa.me/5581999370547`.
- Use provisional Brazilian Portuguese commercial copy, subject to refinement. Base service copy on the [commercial offer](commercial-offer.md). On `/contato`, invite visitors to describe their business and what they need from the site.
- Keep the homepage introduction and professional profile to verified facts. Antônio Marcos is an independent software developer and AMSAF is his independent developer identity.
- Emilly Araújo Fotografia is the sole project authorized for initial display in the commercial showcase and professional portfolio. Use the same project record across the showcase, portfolio, and detail page.
- Omit unavailable optional material, including project links, technologies, decisions, results, images, testimonials, metrics, and professional claims. Include alt text for any approved images used.

### Emilly Araújo Fotografia

Use this minimal Brazilian Portuguese case study for M1, subject to editorial refinement. The approved project selection and the [commercial homepage reference](references/Home%20%28%20%29.pdf) establish the project name and identify it as a photography portfolio.

| Field | Content |
| --- | --- |
| Title | Emilly Araújo Fotografia |
| Summary | Portfólio de fotografia |
| Slug | `emilly-araujo-fotografia` |
| Project detail | O site da Emilly Araújo Fotografia funciona como portfólio digital para apresentar o trabalho fotográfico de Emilly Araújo. |

The approved M1 case study omits technologies, decisions, results, external links, and images with their associated alt text. It also omits testimonials and metrics.

## Inherited implementation

The current shell, hero, sections, cards, gallery, neutral Tailwind color roles, and focus styling are scaffold assets. The abstract gallery images are demonstration assets. Assess reuse against the AMSAF content and structure. Existing typography, palette, spacing, and assets carry no AMSAF visual approval.

## M2 visual direction

Apply a dark theme on every public page, including the professional portfolio, project details, and 404. Use a neutral black-and-white foundation with blue accents and the lowercase `amsaf.` wordmark with a blue dot. Maintain the different commercial and professional purposes through hierarchy, layout, content, and navigation. Keep the professional portfolio and project details editorial on the same dark theme, distinguished by layout and hierarchy rather than a separate palette. The [Claude Design exports](#confirmed-structure-and-content) guide composition, and the [M1 route acceptance checklist](#m1-route-acceptance-checklist) governs section order and destinations.

Use a compact mobile header with a navigation panel below the header. Creative motion, mascot behavior, and other personality interactions belong in M3. The homepage preview and checklist keep their static M1 behavior.

Use Bricolage Grotesque for display, Instrument Sans for body and interface text, and JetBrains Mono for labels, self-hosted as local variable fonts. Use geometric components with restrained corner radii, a spacious hero with compact cards, and SVG icons. The [approved visual specification](#m2-approved-visual-specification) below defines the exact values. The committed PDFs are the visual references. The [typography exploration](m2-typography-exploration.md) records the compared candidates. The [M2 visual audit](m2-visual-audit.md) provides sampled colors, type estimates, and composition ideas, and labels its superseded and resolved items. Where the audit or the references disagree with this specification, this specification applies.

Use approved Portuguese copy, prices, and verified work. The audit's sample tags and labels, highlighted headline wording, and extra showcase entry would require separate approval. Prefilled WhatsApp messages were approved for service pages on 2026-12-11. Design the selected work and developer introduction for the approved content available today, which includes neither project imagery nor a developer portrait.

## M2 approved visual specification

The project owner approved this specification in [AMSAF-015](BACKLOG.md#amsaf-015--approve-visual-specifications) on 2026-11-08. It applies to every public route and the 404. It changes presentation only. M1 content, section order, anchors, destinations, and landmarks stay as defined in the [M1 route acceptance checklist](#m1-route-acceptance-checklist).

### Owner approvals

| Area | Approved decision |
| --- | --- |
| Typography | Bricolage Grotesque for display, Instrument Sans for body and interface, JetBrains Mono for labels. |
| Theme | Dark theme on every route. |
| Core colors | Background `#0D0D0D`, surfaces `#141416`, primary text `#F4F5F1`, accent `#3973FF`. |
| Identity | Lowercase `amsaf.` wordmark with a blue dot. |
| Shape | Geometric buttons and components with restrained corner radii. These replace the reference's pill buttons. |
| Density | Spacious hero and compact cards. |
| Professional pages | Editorial portfolio and project details within the shared dark identity. |
| Navigation | Compact mobile header with a navigation panel below the header. |
| Assets and loading | SVG icons and performance-conscious local font hosting. |

The derived color roles, scale, spacing, and states below implement these decisions. They were tested against the approved core colors.

### Color roles

| Token | Value | Role |
| --- | --- | --- |
| `canvas` | `#0D0D0D` | Page background on every route. Approved. |
| `surface` | `#141416` | Cards, price summary, mobile navigation panel, illustrative preview frame. Approved. |
| `surface-muted` | `#1A1A1D` | Hover and pressed backgrounds for secondary controls and linked cards. |
| `border` | `#1F1F21` | Decorative card and section borders. |
| `rule` | `#2A2A2D` | Dividers, scope rows, editorial rules, and the dashed price divider. |
| `border-strong` | `#6A6C67` | Boundaries of secondary buttons, the menu button, and other controls. |
| `content` | `#F4F5F1` | Primary text, headings, and wordmark letters. Approved. |
| `content-muted` | `#9D9F9A` | Secondary text, ledes, summaries, and inactive navigation. |
| `content-subtle` | `#82847F` | Metadata, paths, process numerals, and availability notes. |
| `accent` | `#3973FF` | Contact fills, wordmark dot, icons, current-state indicators, focus ring, and large accent text. Approved. |
| `accent-hover` | `#5A8BFF` | Contact fill on hover. |
| `accent-active` | `#4A7EFF` | Contact fill while pressed. |
| `accent-text` | `#6E98FF` | Accent text below large-text size, including route labels and link hover. |
| `on-accent` | `#0D0D0D` | Labels and icons on accent fills. |
| `inverse` | `#F4F5F1` | Primary action fill. Hover `#FFFFFF`, pressed `#DCDDD8`. |
| `on-inverse` | `#0D0D0D` | Labels on inverse fills. |
| `focus` | `#3973FF` | Focus ring. |

The theme is dark under both light and dark system preferences. Set `color-scheme: dark` and add no `prefers-color-scheme` variants. Text selection uses `on-accent` on `accent`.

### Tested pairings

Contrast ratios were calculated with the WCAG 2.2 relative luminance formula. Normal text needs 4.5:1. Large text (24 px, or 18.66 px bold) and required control indicators need 3:1.

| Foreground | Background | Ratio | Permitted use |
| --- | --- | --- | --- |
| `content` | `canvas` / `surface` / `surface-muted` | 17.75 / 16.80 / 15.86 | All text. |
| `content-muted` | `canvas` / `surface` / `surface-muted` | 7.27 / 6.89 / 6.50 | All text. |
| `content-subtle` | `canvas` / `surface` / `surface-muted` | 5.14 / 4.87 / 4.59 | All text. |
| `accent-text` | `canvas` / `surface` / `surface-muted` | 7.03 / 6.66 / 6.28 | All text. |
| `accent` | `canvas` | 4.69 | Large text, icons, indicators, focus ring. Use `accent-text` for small text. |
| `accent` | `surface` / `surface-muted` | 4.44 / 4.19 | Large text, icons, indicators, focus ring only. |
| `on-accent` | `accent` / `accent-hover` / `accent-active` | 4.69 / 6.08 / 5.29 | Contact labels and icons in every state. |
| `on-inverse` | `inverse` / hover / pressed | 17.75 / 19.44 / 14.23 | Primary action labels in every state. |
| `border-strong` | `canvas` / `surface` / `surface-muted` | 3.66 / 3.46 / 3.27 | Control boundaries. |
| `focus` ring | `canvas` / `surface` | 4.69 / 4.44 | Focus indicator on any background used. |

Do not place `content` (3.78:1) or white (4.14:1) text on `accent`. Do not darken the contact fill for its pressed state, because dark labels fall below 4.5:1. `border` and `rule` are decorative and never the only indicator of a control or state.

### Typography

| Role | Family | Local file (Latin subset, WOFF2) | Variable axes | Size | Preload |
| --- | --- | --- | --- | --- | --- |
| Display | Bricolage Grotesque | `bricolage-grotesque-latin-wght.woff2` | `wght` 200–800, other axes at defaults | 40.4 KiB | Yes |
| Body and interface | Instrument Sans | `instrument-sans-latin-wght.woff2` | `wght` 400–700 | 29.4 KiB | Yes |
| Labels | JetBrains Mono | `jetbrains-mono-latin-wght.woff2` | `wght` 100–800 | 39.5 KiB | No |

- **Hosting.** Store the files in `frontend/src/app/fonts/` with each family's OFL licence text. Load them with `next/font/local` in the root layout using `display: "swap"`, the default `adjustFontFallback`, and the CSS variables `--font-bricolage`, `--font-instrument`, and `--font-jetbrains`. Set `preload: false` for JetBrains Mono. The approved subset is Google Fonts' `latin` range, which covers every Portuguese character in current content. No request goes to a third-party font service at build time or run time.
- **Licensing.** All three families use the SIL Open Font License 1.1 with no Reserved Font Name, so subsetted self-hosted copies are permitted.
- **Fallback stacks.** Sans roles: `ui-sans-serif, system-ui, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`. Labels: `ui-monospace, "Cascadia Mono", "SF Mono", Menlo, Consolas, monospace`.
- **Styles.** Use upright styles only. Do not load italics, and avoid synthesized italic or bold.

Fluid sizes interpolate between the 320–375 px and 1280 px values shown.

| Token | Family and weight | Size (mobile → desktop) | Line height | Tracking | Use |
| --- | --- | --- | --- | --- | --- |
| `display-xl` | Bricolage 800 | `clamp(2.5rem, 1rem + 6vw, 5.5rem)` (40 → 88 px) | 0.98 | −0.035em | Historical homepage hero, `/contato` heading, 404 heading. The homepage contact invitation uses a scoped variant from 36 to 84 px. |
| `display-name` | Bricolage 800 | `clamp(3rem, 1rem + 8vw, 6.5rem)` (48 → 104 px) | 0.92 | −0.035em | Professional name on `/portfolio`. |
| `display-lg` | Bricolage 800 | `clamp(2.5rem, 1.5rem + 4vw, 4.5rem)` (40 → 72 px) | 1 | −0.03em | Service and project detail titles. |
| `heading` | Bricolage 700 | `clamp(2rem, 1.25rem + 3vw, 3.25rem)` (32 → 52 px) | 1.05 | −0.03em | Section headings. |
| `title` | Bricolage 700 | `clamp(1.5rem, 1.25rem + 1vw, 2rem)` (24 → 32 px) | 1.1 | −0.02em | Card titles, project rows, sub-headings. |
| `price` | Bricolage 700 | `clamp(2.25rem, 1.8rem + 1.5vw, 3rem)` (36 → 48 px) | 1 | −0.02em | Starting prices. |
| `numeral` | Bricolage 700 | `clamp(2.5rem, 2rem + 2vw, 3.5rem)` (40 → 56 px) | 1 | −0.02em | Process step numerals, in `content-subtle`. |
| `wordmark` | Bricolage 800 | `clamp(1.5rem, 1.35rem + 0.4vw, 1.625rem)` (24 → 26 px) | 1 | −0.04em | `amsaf.` in headers and footers. |
| `lede` | Instrument 400 | `clamp(1.0625rem, 0.95rem + 0.4vw, 1.25rem)` (17 → 20 px) | 1.55 | 0 | Hero and section introductions. |
| `body` | Instrument 400 | `1rem` (16 px) | 1.6 | 0 | Paragraphs, scope items, notes. |
| `body-sm` | Instrument 400 | `0.875rem` (14 px) | 1.5 | 0 | Price context, maintenance terms, captions. |
| `nav` | Instrument 500 | `0.9375rem` (15 px) | 1.4 | 0 | Header, footer, and selector links. |
| `button` | Instrument 600 | `0.9375rem` (15 px) | 1.25 | 0 | Button labels. |
| `label` | JetBrains 400 | `0.8125rem` (13 px) | 1.5 | 0 | Route labels, scope numbers, section labels, editorial row labels. |
| `label-sm` | JetBrains 400 | `0.75rem` (12 px) | 1.5 | 0 | Paths, dates, stacks, and skill tags. |

- **Measure.** Hero headings at most 12ch. Other headings at most 18ch. Ledes at most 38ch. Body text at most 65ch.
- **Wrapping.** Use `text-wrap: balance` on headings and `text-wrap: pretty` on body text. Do not hyphenate automatically. Let paths and URLs break with `overflow-wrap: anywhere`.
- **Case and figures.** Set labels as written, without case transforms. Use proportional figures for standalone prices and tabular figures only for aligned numeric columns.
- **Hierarchy.** Each page keeps one `h1`. The token follows the visual role, not the heading level.

### Spacing and width

| Token or rule | Value | Use |
| --- | --- | --- |
| Base unit | `0.25rem` (Tailwind default) | All spacing utilities. |
| `container-site` | `77.5rem` (1240 px) maximum content width | Header, sections, footer. |
| Gutters | 16 px below 640, 24 px from 640, 32 px from 1024 | Container inline padding. |
| `spacing-hero` | `clamp(4.5rem, 2rem + 8vw, 9rem)` (72 → 134 px at 1280) | Hero block padding. |
| `spacing-section` | `clamp(4rem, 2.5rem + 5vw, 7rem)` (64 → 104 px at 1280) | Section block padding. |
| Section header to content | 40 px, 56 px from 1024 | Gap after a section heading or split header. |
| Label to heading | 12 px | Optional label above a heading. |
| Heading to lede | 16 px, 24 px from 1024 | Gap after headings. |
| Content to actions | 32 px | Gap before an action group. |
| Action gap | 12 px | Between buttons, wrapping as needed. |
| Card padding | 20 px, 24 px from 640 | Compact cards and the price summary. |
| Card gap | 16 px, 20 px from 1024 | Card grids. |
| Row padding | 12 px block | Scope rows, editorial rows, mobile navigation rows (minimum 48 px row height). |
| Header height | 64 px, 72 px from 1024 | All header compositions. |

### Shape and borders

| Token | Value | Use |
| --- | --- | --- |
| `radius-tag` | `0.25rem` (4 px) | Skill tags and small chips. |
| `radius-control` | `0.375rem` (6 px) | Buttons, menu button, skip link, service selector items. |
| `radius-card` | `0.625rem` (10 px) | Cards, price summary, mobile navigation panel, illustrative preview window. |

Borders are 1 px. Rules separate editorial rows and scope rows at full width. The price divider is a 1 px dashed `rule`. For shared foundations, do not introduce pill shapes, shadows, or gradients. The final approved cinematic Hero is a scoped exception: preserve its existing depth, shadows and gradients under AMSAF-016; do not generalize those effects to other sections.

### Responsive layout

Use Tailwind's default breakpoints: 640 (`sm`), 768 (`md`), 1024 (`lg`), and 1280 px (`xl`). Reading order always follows the DOM order defined in M1.

| Pattern | Below the breakpoint | At and above the breakpoint |
| --- | --- | --- |
| Commercial header (`lg`, AMSAF-048) | Wordmark, a 44 × 44 px WhatsApp icon action and the menu button. The menu fills the screen: numbered section links with the current section marked, the professional portfolio apart with a horizontal arrow, then the WhatsApp action and reassurance, which follow the links when the screen is short. | One row with the wordmark and the WhatsApp action at the viewport gutters and the links centered; on the homepage the current section is underlined in accent. |
| Portfolio header (`lg`) | Wordmark and a 44 × 44 px menu button. Links appear in the dropdown panel. | One row with the wordmark and the links centered. |
| Service and project headers | One row at every width: wordmark and the return link. No disclosure. | Same. |
| Homepage hero before AMSAF-016 (`lg`) | Text, actions, then the illustrative preview. | Two columns: text and actions left, preview right. |
| Section headers (`lg`) | Label, heading, then introduction. | Split: heading in the left 5/12, introduction in the right 7/12. |
| Presence checklist (`lg`) | Below the introduction. | Right column beside the heading. |
| Service cards | One column; two from 640. | Four columns from 1280. |
| Service detail summary (`lg`) | Follows the details. | Beside the details, 3fr and 2fr. |
| Process steps | One column; two from 640. | Five columns from 1024 with vertical rules. |
| Professional rows (`md`) | Label above content. | Label column 1fr, content 3fr. |
| Homepage contact invitation | Centered, heading at most 15ch, one action. | Same, centered. |
| `/contato` | Centered, heading at most 18ch, actions wrapping. | Same, centered. |
| Commercial footer (`md`, `lg`, AMSAF-048) | Brand and statement, then services and navigation in two columns and contact below them; copyright and back-to-top in a bottom row. | From `md`, the three link columns sit side by side below the brand; from `lg`, four columns in one row. LinkedIn and Instagram carry 16 px monochrome brand icons in the link colour. |
| Portfolio footer (`md`) | Brand line, then links, stacked. | One row: brand line left, links right. |

- **Mobile navigation.** Below the desktop breakpoint, the "Menu" button opens a modal navigation panel directly below the header row. The panel uses black at 88% opacity with 12 px backdrop blur and scrolls internally on short screens. The header row shows the wordmark and a borderless "Fechar menu" button. The panel lists 48 px link rows and any composition action at full width. Focus starts on the close button. The page behind the dialog is inert and its scroll is locked. The panel slides down 24 px as it fades in over 550 ms. Escape and the close button slide it back up as it fades out over 450 ms, then return focus to the trigger. Navigation links dismiss the dialog immediately. With reduced motion, the dialog opens and closes instantly.
- **Targets.** Interactive targets are at least 44 × 44 px for buttons and the menu button, and at least 24 px tall for inline and footer links. No layout produces horizontal overflow from 320 px.

### Components and states

The [cinematic homepage Hero](#experimental-hero), promoted from the experiment under AMSAF-016, uses the shared header behavior and a sticky surface that transitions when the page scrolls.

Hover and color transitions use 150 ms ease and apply to color, background, and border only. Every interactive element shows the focus ring on `:focus-visible`: a 2 px solid `focus` outline with a 2 px offset. Current location uses `aria-current`. Components have no disabled state because no approved flow needs one.

| Component | Rest | Hover | Pressed | Current or other |
| --- | --- | --- | --- | --- |
| Contact button (WhatsApp) | `accent` fill, `on-accent` label and chat icon, `radius-control`, 44 px minimum height, 18 px inline padding | `accent-hover` | `accent-active` | Full width in the service summary and the mobile panel. |
| Primary button | `inverse` fill, `on-inverse` label | `#FFFFFF` | `#DCDDD8` | Used for the main hero action. |
| Secondary button | Transparent, 1 px `border-strong`, `content` label | `surface-muted` background | `surface-muted` background, `content-muted` border | "Ver trabalhos" and "Ver detalhes". |
| Header compact action | Contact button at 44 px minimum height and 16 px inline padding | As contact | As contact | Desktop header only. |
| Inline link | `content`, underline with 4 px offset in `content-subtle` | `accent-text` text and underline | Same as hover | Visited state matches rest. |
| Navigation link | `content-muted` | `content` | `content` | Current: `content` with a 2 px `accent` underline. |
| Service selector item | `content-muted` label on `canvas`, `radius-control` | `content`, `surface` background | Same as hover | Current: `content` label, `surface` background, 2 px `accent` bottom indicator. |
| Card | `surface` fill, 1 px `border`, `radius-card` | Linked cards: `border-strong` border | No change | Static cards have no hover state. |
| Scope row | 1 px top `rule`, `label` number in `content-subtle`, `body` text | — | — | Numbered from 01. |
| Price block | Dashed `rule` above, "A partir de" in `body-sm` `content-muted`, amount in `price` | — | — | Maintenance terms in `body-sm`. |
| Editorial row | 1 px top `rule`, `label` row heading in `content-muted` | — | — | Project rows show the title in `title`, the summary in `body`, and an arrow icon in `accent`. |
| Skill tag | 1 px `rule`, `radius-tag`, `label-sm` | — | — | Only with verified skills. |
| Menu button | Transparent, 1 px `border-strong`, menu icon | `surface-muted` background | `surface-muted` background | Expanded: close icon, `surface-muted` background. |
| Skip link | Hidden until focused, then `accent` fill, `on-accent` label, `radius-control` | — | — | First focusable element on every page. |

### Icons and wordmark

- **Icons.** Author icons as local inline SVG components without an icon dependency. Use a 24 × 24 viewBox, 2 px strokes with round caps and joins, and `currentColor`. Render at 16, 20, or 24 px. Mark them `aria-hidden="true"` and `focusable="false"`, and name the control instead. The approved set is arrow left, arrow right, menu, close, and a generic chat bubble for the WhatsApp action. Use SVG for directional arrows because the Latin font subsets do not include arrow glyphs.
- **Wordmark.** Render `amsaf` in `content` and the dot in `accent` as live text in the `wordmark` style. Both identities display only `amsaf.`. The commercial brand links to `/` and keeps the accessible name "AMSAF". The professional brand links to `/portfolio` and uses the accessible name "amsaf — Portfólio profissional".

### Implementation tokens

AMSAF-026 applies these tokens in `frontend/src/app/globals.css`, replacing the scaffold values and keeping the existing token names where they match.

```css
@theme {
  --color-canvas: #0d0d0d;
  --color-surface: #141416;
  --color-surface-muted: #1a1a1d;
  --color-border: #1f1f21;
  --color-rule: #2a2a2d;
  --color-border-strong: #6a6c67;
  --color-content: #f4f5f1;
  --color-content-muted: #9d9f9a;
  --color-content-subtle: #82847f;
  --color-accent: #3973ff;
  --color-accent-hover: #5a8bff;
  --color-accent-active: #4a7eff;
  --color-accent-text: #6e98ff;
  --color-on-accent: #0d0d0d;
  --color-inverse: #f4f5f1;
  --color-inverse-hover: #ffffff;
  --color-inverse-active: #dcddd8;
  --color-on-inverse: #0d0d0d;
  --color-focus: #3973ff;

  --text-display-xl: clamp(2.5rem, 1rem + 6vw, 5.5rem);
  --text-display-xl--line-height: 0.98;
  --text-display-xl--letter-spacing: -0.035em;
  --text-display-xl--font-weight: 800;
  --text-display-name: clamp(3rem, 1rem + 8vw, 6.5rem);
  --text-display-name--line-height: 0.92;
  --text-display-name--letter-spacing: -0.035em;
  --text-display-name--font-weight: 800;
  --text-display-lg: clamp(2.5rem, 1.5rem + 4vw, 4.5rem);
  --text-display-lg--line-height: 1;
  --text-display-lg--letter-spacing: -0.03em;
  --text-display-lg--font-weight: 800;
  --text-heading: clamp(2rem, 1.25rem + 3vw, 3.25rem);
  --text-heading--line-height: 1.05;
  --text-heading--letter-spacing: -0.03em;
  --text-heading--font-weight: 700;
  --text-title: clamp(1.5rem, 1.25rem + 1vw, 2rem);
  --text-title--line-height: 1.1;
  --text-title--letter-spacing: -0.02em;
  --text-title--font-weight: 700;
  --text-price: clamp(2.25rem, 1.8rem + 1.5vw, 3rem);
  --text-price--line-height: 1;
  --text-price--letter-spacing: -0.02em;
  --text-price--font-weight: 700;
  --text-numeral: clamp(2.5rem, 2rem + 2vw, 3.5rem);
  --text-numeral--line-height: 1;
  --text-numeral--letter-spacing: -0.02em;
  --text-numeral--font-weight: 700;
  --text-wordmark: clamp(1.5rem, 1.35rem + 0.4vw, 1.625rem);
  --text-wordmark--line-height: 1;
  --text-wordmark--letter-spacing: -0.04em;
  --text-wordmark--font-weight: 800;
  --text-lede: clamp(1.0625rem, 0.95rem + 0.4vw, 1.25rem);
  --text-lede--line-height: 1.55;
  --text-body: 1rem;
  --text-body--line-height: 1.6;
  --text-body-sm: 0.875rem;
  --text-body-sm--line-height: 1.5;
  --text-nav: 0.9375rem;
  --text-nav--line-height: 1.4;
  --text-nav--font-weight: 500;
  --text-button: 0.9375rem;
  --text-button--line-height: 1.25;
  --text-button--font-weight: 600;
  --text-label: 0.8125rem;
  --text-label--line-height: 1.5;
  --text-label-sm: 0.75rem;
  --text-label-sm--line-height: 1.5;

  --container-site: 77.5rem;
  --spacing-hero: clamp(4.5rem, 2rem + 8vw, 9rem);
  --spacing-section: clamp(4rem, 2.5rem + 5vw, 7rem);

  --radius-tag: 0.25rem;
  --radius-control: 0.375rem;
  --radius-card: 0.625rem;
}

@theme inline {
  --font-display: var(--font-bricolage), ui-sans-serif, system-ui, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  --font-sans: var(--font-instrument), ui-sans-serif, system-ui, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  --font-mono: var(--font-jetbrains), ui-monospace, "Cascadia Mono", "SF Mono", Menlo, Consolas, monospace;
}
```

Display tokens set size, line height, tracking, and weight. Pair them with `font-display`. Body tokens inherit `font-sans` from the root. Label tokens pair with `font-mono`.

### Homepage hero and preview

The following static preview and two-column homepage treatment is historical. On 2026-12-04, the owner approved replacing it with the [cinematic Hero](#experimental-hero) at `/`. The other commercial homepage sections retain their implemented structure, but their final composition and visual approval remain pending individual review under the 2026-12-04 reassessment.

Highlight only “seu trabalho” in the approved hero heading using `accent` (`#3973FF`). The illustrative browser keeps the AMSAF `surface` frame and uses a separate warm palette inside the mock site. Use cream `#F1ECE6` for the mock background, `#282119` and `#655A4E` for text, and `#D8CEC0` and `#E2D8CB` for the decorative tiles.

### Open decisions

| Decision | Status | Affected scope |
| --- | --- | --- |
| Numbered section label wording and service category tags. | Open. Requires copy approval. Components render without them. | AMSAF-029, AMSAF-031 |
| Official WhatsApp logo. | Not approved. Use the generic chat icon. | AMSAF-029, AMSAF-031, AMSAF-033, AMSAF-034 |
| Bricolage Grotesque optical-size axis. It adds the display optical cut for 34.7 KiB more. | Not adopted. The approved specimens used the weight-only file. Revisit only with owner approval. | AMSAF-026 |

## Experimental Hero

The owner approved the mobile navigation, responsive composition, cinematic introduction, static conceptual images, and final brightness refinement originally developed on `/experimentos/hero`. On 2026-12-04 the owner gave final visual approval and authorized promotion to the commercial homepage `/`. That promotion supersedes the historical static homepage Hero and preview treatment above. The experimental route is retired.

From 768 px through 1151 px, four foreground cards surround the centered headline and actions. Five smaller, softer cards add depth: two above the headline, two partly cropped at the sides, and one below the actions. Portrait spreads the layers vertically; landscape caps the card sizes to protect the reading area. The depth layer is decorative and does not take focus or intercept input. Both card layers are decorative and omitted from keyboard traversal and accessibility announcements. Reduced motion leaves both layers static.

The owner approved the desktop composition and static conceptual-image integration. The final image treatment uses `brightness(0.9)` for Forma in `upper-left` and `brightness(0.65)` for Linha in `high-left`, `mid-right`, and `low-center`. These CSS filters apply only to the inner image. Existing frame blur, grayscale, opacity, and all scene motion remain intact. Vértice, Nexo, Casa Brasa, and Lume retain their image treatment. The [Hero handoff](HERO_CARD_DESIGN_HANDOFF.md#homepage-promotion-and-amsaf-016-completion--december-4) records the mapping, final validation, and the completed AMSAF-016 homepage promotion.

The Hero header transitions its background, border, and blur when the page scrolls. Reduced motion removes that transition. The shared mobile panel keeps its modal state and scroll lock during the 450 ms exit. If dismissal interrupts the 550 ms entrance, the exit starts from the current offset and opacity.

The introduction leads with the existing background, then types the actual header wordmark at the center. The blue dot appears at 700 ms. At 850 ms the wordmark begins its 850 ms flight into the header. At 1.37 s the card composition begins: five depth cards approach with position, scale, and opacity changes; four foreground cards follow with staggered movement and fades. The headline and actions enter during the composition, and a temporary starfield fades out by 2.82 s. Responsive breakpoints retain the approved resting card visibility. The entrance ends in the existing layout and ambient drift.

The introduction runs once per fresh visit, including a full refresh at the top of the page. Focus, pointer input, scroll, or a viewport resize during playback settles it immediately. Reduced motion and visits with a fragment or restored scroll position go straight to the resting view. A late or unavailable script leaves the content accessible through the initial CSS fallback.

## Digital presence - Exploration 4 local specification

The latest 2026-12-07 owner request approves the selected [Exploration 4 PDF](references/AMSAF-040-exploration-4.pdf), its new exact marketing copy and four-card structure, superseding the previous checklist/list/map compositions. The owner approved the static rendered composition subject to the final “percebida.” accent, now implemented with the existing accent token; AMSAF-040 remains In progress and interaction/animation is still deferred. The older presence row in the responsive table is historical for this section. The final approved card headings are “Seja encontrado.”, “Transmita confiança.”, “Mostre seu valor.” and “Gere oportunidades.”; descriptions are unchanged. “percebida.” uses the existing accent token. Desktop headings fit naturally on one line without changing typography or spacing.

Reuse canvas/surface/border/content/muted/accent-text, local fonts, site-container/gutters and the 10px card radius. Authorized local composition: centered 22ch H2 and centered lede, fixed 24px display card titles, four columns from 1280px, 2x2 from 768px, 82%-width native horizontal cards below 768px with next-card peek. Cards stretch equally within each row. Local padding is 20px mobile/desktop and 28px tablet, with 64-96px section spacing. No global token value is changed. The counter and segmented indicator are the initial static mobile foundation, not interactive controls or live state. No images, icons, shadows, browser frames, perspective, hover affordance or section animation. See [implementation evidence and pending work](AMSAF-040-CARDS.md).

Functional enhancement note (2026-12-07): the owner subsequently authorized the native mobile carousel over static commit cdb702e. The visual specification above remains unchanged; “initial static indicator” describes the baseline. The current implementation synchronizes that same indicator/counter, uses native mandatory mobile snap, and adds nonvisual keyboard/live-position feedback within a narrow client boundary. The owner approved the functional enhancement and authorized its scoped local commit; entrance/scroll animations and final QA remain pending. See [functional evidence](AMSAF-040-CAROUSEL.md).

### Digital Presence first motion iteration — rejected

The 2026-12-07 request authorizes the first scoped motion pass over approved static/carousel commits. Earlier no-motion statements describe that baseline. Preserve the approved composition and static tokens. Reuse Hero arrival easing at 6–10px rather than its perspective/depth. Heading: 540ms/8px; lede: 460ms/6px with 65ms delay; blue accent: existing accent to accent-text and back over 720ms with 100ms delay. Grid cards: 500ms/10px with 70ms reading-order intervals, four across desktop and pairs per tablet row. Mobile cards remain stationary. Fine-pointer hover changes only the neutral border over 160ms, without lift, pointer cursor or CTA behavior. Active segments transition color over 180ms; counter and settled live feedback remain immediate.

Entrances run once from readable defaults, without scrub, replay, layout animation or a hidden pending class. Direct fragments/restored scroll start settled. Track interaction, resize, hidden document and live reduced-motion preference settle and retire choreography. Reduced motion removes entrance/pulse and keeps 80ms color feedback plus approved instant keyboard scrolling. No-JS content stays complete. These are section-local values, not new global motion tokens. See [implementation, evidence and limits](AMSAF-040-MOTION.md). Manual motion validation remains pending; AMSAF-040 stays In progress.

### Digital Presence Motion Revision 02 — owner visually approved

The owner rejected Revision 01 as practically imperceptible. The current direction is expressive, coordinated revelation while preserving static identity and native behavior. Reveal the heading across its actual wrapped lines with a mask/32px approach over 1100ms; the final blue word resolves at 650ms over 900ms, briefly using accent-text before returning to approved accent. The paragraph complements the chapter at 360ms over 800ms/20px. Grid cards combine opacity, 40px approach and partial reveal over 900ms, 200ms apart; tablet rows preserve natural row-major order and actual visibility. No automatic mobile card movement or entrance.

Stationary hover visibly brightens the neutral surface/frame and numeric marker over 300ms, without lift, cursor or link treatment. Native active-segment changes grow from 20% to full width over 480ms with a 300ms color handoff. Reduced motion removes all spatial entrance/fill/pulse while retaining 80ms color feedback. Default/no-JS/failure states remain complete. Use actual normal-speed recordings to judge stage separation, rhythm and expressiveness; test success and internal review never replace owner visual approval. See [approved Revision 02 evidence](AMSAF-040-MOTION-R02.md). The owner manually reviewed and visually approved the implementation and authorized its scoped local commit. Keep AMSAF-040 In progress until cross-browser, physical-device and final QA. No further motion refinement, push or deployment.

### Digital Presence — final approved contract and closure

**Done (2026-12-08).** The final owner-approved section preserves the four-card layout, typography, content, blue accent and stationary hover. Mobile reveals the track/peek, then the four whole indicator bars and current/slash/total through overlapping 420ms fades; native navigation never replays entrance, and backward indicator travel mirrors only its origin. The section background continues the existing Hero light and blends into canvas. Desktop lighting is one fixed neutral field behind the group, with 16s opacity variation, resting intervals, gradual transparency and 18px diffusion; cards remain stationary. It starts after entrance and pauses offscreen/when hidden; tablet/mobile and reduced motion retain their existing behavior. Individual card lighting and floating experiments were rejected and are absent from the approved implementation.

[Final local QA](AMSAF-040-FINAL-QA.md) passed 51 Edge browser cases, eight unit tests, lint/type/build. Existing visual evidence and owner approvals are reused. Physical devices, other engines, real assistive technology and sustained performance remain explicit limitations; no global visual approval or publication is inferred. Earlier stage-level pending restrictions are historical.

## Further exploration

| Area | Status |
| --- | --- |
| Identity, layout, and components | Specified for M2 above. Changes need owner approval and an update to this design system. |
| Personality | Explore purposeful motion or interactive details in M3 and compare them with simpler states. Include keyboard, touch, and reduced-motion behavior in any evaluation. |

Record the approved creative interactions and their accessibility behavior in M3.
