# AMSAF

AMSAF is Antônio Marcos's independent developer identity and the name of his official website project. The site helps prospective clients understand his website services and gives professional audiences a separate place to explore his work.

## Public website

| Route                      | Purpose                                                                                                                                                                                                                                                          |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                        | Commercial homepage for Landing Pages, Portfolios, Institutional Websites, and Commercial Websites. Each category links to its service page, where the scope and approved starting price appear. The homepage shows no prices. |
| Four product detail routes | One page for each service, with its scope, starting price, demonstration and FAQ. Maintenance is presented as optional, without a public price. See the [M1 route plan](docs/BACKLOG.md#epic-01--structural-foundation-m1) for planning and the [approved route map](docs/ARCHITECTURE.md#approved-public-routes).                                                                    |
| `/portfolio`               | Antônio Marcos's professional profile and verified work, separate from the commercial Portfolios service.                                                                                                                                                        |

The approved routes also include `/contato` for contact and `/projetos/[slug]` for commercial project pages. WhatsApp is the primary contact channel. The site uses no contact forms, artificial scarcity, or manipulative sales tactics. Public content is in Brazilian Portuguese. Project documentation and technical conventions are in English.

The Claude Design prototype establishes structural direction. Preserve the approved identity and Hero; other sections and pages require individual final visual review. The AMSAF commercial homepage runs at `/`, with service details at `/servicos/landing-pages`, `/servicos/portfolios`, `/servicos/sites-institucionais`, and `/servicos/sites-comerciais`. The professional portfolio runs at `/portfolio` and contact guidance is available at `/contato`. The portfolio links to the approved project detail for Emilly Araújo Fotografia.

The homepage now uses the owner-approved cinematic Hero, promoted under AMSAF-016. Its implementation lives in `frontend/src/app/(home)/_components/hero/`, with optimized illustrative assets in `frontend/public/gallery/hero/`. The former `/experimentos/hero` route is retired. [Implementation and QA](docs/HERO_CARD_DESIGN_HANDOFF.md#homepage-promotion-and-amsaf-016-completion--december-4) records the promotion and final homepage captures.

## Digital Presence (AMSAF-040)

**AMSAF-040 is Done (2026-12-08).** The owner-approved section at `/#presenca-digital` includes final copy/accent, four desktop cards, tablet grid, accessible native mobile carousel, progressive entrances, overlapping mobile indicator/counter fades, backward-aware indicator feedback and stationary shared desktop lighting. Background continuity preserves the Hero; reduced motion and no-JS content remain supported. Final local QA passed 51 Edge browser cases, eight unit tests, lint, typecheck and production build. See [final QA, reused evidence and platform limitations](docs/AMSAF-040-FINAL-QA.md). No publication is authorized.

## Current development stage

Structure and shared foundations are delivered; the base UI is not the final visual product. The homepage Hero has final section-level approval, and AMSAF-016 remains Done. The Digital Presence static composition is approved with its final accent verified; AMSAF-040 is Done following owner-approved final local QA on 2026-12-08. The approved order is **Design → Functionality → Quality Assurance → Publication**, with no immediate publication deadline. AMSAF-031 through AMSAF-038 are reopened, and AMSAF-033 is Done since 2026-12-11; AMSAF-017 and AMSAF-022 belong to Publication. AMSAF-039 is completed; **AMSAF-040 is Done** with the Exploration 4 static argument cards at `/#presenca-digital`, reused by `/experimentos/presenca-digital`. The approved new marketing copy replaces the old checklist. The final static composition, native carousel, motion and ambient lighting are owner-approved; local QA and closure are recorded in [the final report](docs/AMSAF-040-FINAL-QA.md). See the [Exploration 4 review](docs/AMSAF-040-CARDS.md).

Use [PRODUCT.md](PRODUCT.md) and [DESIGN.md](DESIGN.md) for Impeccable context, the [detailed design system](docs/DESIGN_SYSTEM.md) for approval provenance, and the [frontend workflow](docs/FRONTEND_WORKFLOW.md) for independent section acceptance. See the [AMSAF-040 preparation](docs/AMSAF-040.md). Current task status lives in the backlog; historical evidence is preserved.

## Local development

The Next.js application lives in `frontend/`. Use Node.js 20.9 or later and npm. [Next.js installation requirements](https://nextjs.org/docs/app/getting-started/installation)

```sh
cd frontend
npm ci
npm run dev
```

Open <http://localhost:3000>. Run checks from `frontend/`.

```sh
npm run lint
npm run build
npm run typecheck
npm test
npm run format:check
```

The build generates Next.js route types used by the standalone type check on a fresh checkout. The repository lockfile defines the dependency versions.

Run `npx playwright install chromium` once, then `npm run test:e2e` from `frontend/` to check the homepage Hero introduction, shell, and anchor links under the App Router's default React Strict Mode. The browser test starts its own development server on port 3130.

For a physical device on the same LAN, run `npm run dev -- --hostname 0.0.0.0` and open the workstation's LAN address on port 3000. The development config allows the workstation's current IPv4 addresses, read from its active network interfaces when the server starts; virtual adapters (WSL, Hyper-V, Docker, VirtualBox, VMware) are skipped. Restart the development server after the workstation's address changes. The allowlist is omitted from production builds and starts.

## Project documentation

- [Commercial offer](docs/commercial-offer.md) for approved pricing, scopes, payment and maintenance terms, and internal assumptions.
- [Roadmap](docs/ROADMAP.md) for milestone scope and exit criteria.
- [Backlog](docs/BACKLOG.md) for tasks, acceptance criteria, and evidence.
- [Design system](docs/DESIGN_SYSTEM.md) for approved requirements and open design directions.
- [Architecture](docs/ARCHITECTURE.md) for the inherited baseline, required adaptations, and technical risks.
- [Development log](docs/DEV_LOG.md) for effort, reuse, decisions, and rework.
- [Repository instructions](AGENTS.md) and [frontend instructions](frontend/AGENTS.md) for contributors.
