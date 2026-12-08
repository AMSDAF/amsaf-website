# AMSAF-040 preparation — Digital presence and checklist

> Historical record: the latest 2026-12-07 request approves Exploration 4 and new exact marketing content, superseding this composition. See [current static card review](AMSAF-040-CARDS.md). Rendered owner approval remains pending.


> Superseded implementation direction (2026-12-07): the owner requested a static editorial list on the homepage and removal of the convergence experiment. See [current static review](AMSAF-040-STATIC.md). Previous descriptions and captures below are historical; final owner approval is still pending.


**Status:** In progress. The owner authorized an isolated functional prototype on 2026-12-04: original Direction 02 (Convergence Map) on desktop, original Direction 01 (Editorial Passages) on mobile, with tablet driven by readability. Editorial Convergence and its abstract website illustration were rejected. Final visual approval and production promotion remain pending. AMSAF-016 remains Done.

The existing-implementation notes below describe the unchanged production section. The prototype lives at `/experimentos/presenca-digital`; see the [prototype review record](AMSAF-040-PROTOTYPE.md).

## Existing implementation

Source: frontend/src/app/(home)/page.tsx. HomeHero is followed by ContentSection at #presenca-digital, then #servicos. ContentSection uses headingLayout="beside-content": the introduction occupies 5/12 and the list 7/12 from 1024px; below it the content stacks in DOM reading order. The global site container, section spacing, display heading, lede and title roles are reused.

The checklist is a static ul labelled by #checklist-title, with five li rows using the surface, border and card-radius foundations. It is not a form, checkbox group, score or interactive diagnostic. No state, integration, storage or additional CTA is required by the approved structural inventory.

## Existing Brazilian Portuguese content

- H2: “Sua presença digital em um endereço próprio”.
- Introduction: “Um site complementa suas redes sociais e reúne o que você faz, seus serviços e seus canais de contato.”
- H3: “O que vale conferir no seu site”.
- Item 1: “Explicar o que você faz a quem ainda não conhece seu trabalho.”
- Item 2: “Reunir seus serviços e, quando fizer sentido, seus preços.”
- Item 3: “Ter um endereço que as pessoas possam buscar pelo seu nome ou pela sua área.”
- Item 4: “Mostrar como falar com você ou encontrar seu endereço.”
- Item 5: “Ter um link para compartilhar na bio, no cartão ou no e-mail.”

Preserve the existing copy as the approved M1 input unless an explicit editorial revision is approved in this task. Do not infer search rankings or measurable business outcomes from the generic presence guidance.

## Requirements and constraints

Preserve section order, #presenca-digital, H2/H3 hierarchy, list label/semantics and five content items. Preserve the approved Hero, header, service/portfolio/contact destinations and disabled indexing. Keep the list informational and usable without JavaScript.

Follow PRODUCT.md and DESIGN.md with the detailed docs/DESIGN_SYSTEM.md requirements: existing dark identity; Bricolage Grotesque, Instrument Sans and JetBrains Mono; approved contrast roles; site width 77.5rem; responsive gutters; section spacing and restrained existing radii. The current 5/12–7/12 split is implementation evidence and a structural starting point, not a newly approved final composition. Hero-specific perspective, shadows and gradients are scoped exceptions, not a requirement to spread those effects into this section.

## Dependencies and reuse

- AMSAF-039: Done, product/design context and per-section acceptance workflow.
- AMSAF-015/026/029: approved foundations and section patterns.
- AMSAF-016: Done regression reference; must not be reopened or redesigned.
- Existing ContentSection, typography/color/layout tokens and static content are reuse candidates. No new dependency or abstraction is justified by this preparation.
- Independent content/visual approval of this section feeds AMSAF-045 (homepage) and then AMSAF-038 (global public visual consolidation). Cloudflare/publication is not a dependency.

## Independent acceptance

| Subtask                                | Current status | Completion evidence                                                                                                                                                                                                                    |
| -------------------------------------- | -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 040-A Presence introduction            | Planned        | Purpose, exact approved copy or separately approved revision, semantic heading, anchor and order preserved; explicit visual approval                                                                                                   |
| 040-B Checklist                        | Planned        | Five items, descriptive heading and labelled static list preserved; independent visual/content approval                                                                                                                                |
| 040-C Responsive and visual acceptance | Planned        | Reviewed rendered captures at 320, 375, 768, 1024, 1280 and 1440px; hierarchy, reading order and no unintended overflow; record owner/date/version/states                                                                              |
| 040-D Integration and quality          | Planned        | Normal text contrast >=4.5:1, applicable indicators >=3:1; applicable keyboard/focus checks; transition from Hero and to services inspected; Hero/navigation/content/indexing regressions and scope-appropriate README checks recorded |

Prototype structural/functional evidence is recorded separately; owner acceptance is still pending for every affected subtask. The parent remains open until all four pass. No interactive target requirement is invented for static list rows. Capture existing baseline before editing; use Impeccable shape for unresolved composition, then the scoped review workflow in FRONTEND_WORKFLOW.md. Neither captures nor passing automated checks alone grant owner acceptance.

## Open decisions and blockers

No missing factual input prevents starting scoped design review. The original composition decision has now been resolved for functional prototyping by the owner; final rendered review remains open. This does not affect completed AMSAF-039. Any proposed copy, new imagery, motion or interactive controls needs an explicit decision before implementation. Numbered labels and service tags remain optional open copy decisions in the design system and are not prerequisites for this section.

A standing comp-first/code-first preference has not been selected. For this prototype only, the owner explicitly requested rendered browser exploration without more static studies. Leave global buildPath unset. Live instrumentation is not configured or injected in this documentation-only pass. No publication task, new asset or provider decision blocks this section.
