# AMSAF

AMSAF is Antônio Marcos's independent developer identity and the name of his official website project. The site helps prospective clients understand his website services and gives professional audiences a separate place to explore his work.

## Public website

| Route                      | Purpose                                                                                                                                                                                                                                                          |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                        | Commercial homepage for Landing Pages, Portfolios, Institutional Websites, and Commercial Websites. Each category presents a standard scope and an approved starting price. Clients can request a customized proposal and choose optional recurring maintenance. |
| Four product detail routes | One page for each service. See the [M1 route plan](docs/BACKLOG.md#epic-01--structural-foundation-m1) for planning and the [approved route map](docs/ARCHITECTURE.md#approved-public-routes).                                                                    |
| `/portfolio`               | Antônio Marcos's professional profile and verified work, separate from the commercial Portfolios service.                                                                                                                                                        |

The approved routes also include `/contato` for contact and `/portfolio/projetos/[slug]` for project details. WhatsApp is the primary contact channel. The site uses no contact forms, artificial scarcity, or manipulative sales tactics. Public content is in Brazilian Portuguese. Project documentation and technical conventions are in English.

The Claude Design prototype establishes the structural direction. Visual identity and interaction details are open for refinement. The AMSAF commercial homepage runs at `/`, with service details at `/landing-pages`, `/portfolios`, `/institucionais`, and `/comerciais`. The professional portfolio runs at `/portfolio` and contact guidance is available at `/contato`. The portfolio links to the approved project detail for Emilly Araújo Fotografia.

The homepage now uses the owner-approved cinematic Hero, promoted under AMSAF-016. Its implementation lives in `frontend/src/app/(home)/_components/hero/`, with optimized illustrative assets in `frontend/public/gallery/hero/`. The former `/experimentos/hero` route is retired. [Implementation and QA](docs/HERO_CARD_DESIGN_HANDOFF.md#homepage-promotion-and-amsaf-016-completion--december-4) records the promotion and final homepage captures.

## Digital Presence (AMSAF-040)

The homepage at `/#presenca-digital` uses the owner-approved Digital Presence composition and native mobile carousel: a centered introduction, four flat argument cards, a 2x2 tablet grid and a horizontal mobile track with synchronized segments/counter, keyboard navigation, accessible feedback and resize support. The final card titles include “Mostre seu valor.” and “Gere oportunidades.”; “percebida.” retains the existing blue accent. Descriptions, visual tokens and the approved Hero are unchanged. AMSAF-040 stays In progress for entrance/scroll animation definition and final QA; no publication is authorized. See the [static implementation](docs/AMSAF-040-CARDS.md) and [approved carousel verification](docs/AMSAF-040-CAROUSEL.md).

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

For a physical device on the same LAN, run `npm run dev -- --hostname 0.0.0.0` and open the workstation's LAN address on port 3000. The development config allows `192.168.0.193`; update that exact hostname in [next.config.ts](frontend/next.config.ts) locally if the workstation address changes. The allowlist is omitted from production builds and starts.

## Project documentation

- [Commercial offer](docs/commercial-offer.md) for approved pricing, scopes, payment and maintenance terms, and internal assumptions.
- [Roadmap](docs/ROADMAP.md) for milestone scope and exit criteria.
- [Backlog](docs/BACKLOG.md) for tasks, acceptance criteria, and evidence.
- [Design system](docs/DESIGN_SYSTEM.md) for approved requirements and open design directions.
- [Architecture](docs/ARCHITECTURE.md) for the inherited baseline, required adaptations, and technical risks.
- [Development log](docs/DEV_LOG.md) for effort, reuse, decisions, and rework.
- [Repository instructions](AGENTS.md) and [frontend instructions](frontend/AGENTS.md) for contributors.
