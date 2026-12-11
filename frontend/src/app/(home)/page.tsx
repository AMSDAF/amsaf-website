import Link from "next/link";
import { ActionLink } from "@/components/action-link";
import { ContentSection } from "@/components/content-section";
import { JsonLd } from "@/components/json-ld";
import { HomeHero } from "./_components/hero/home-hero";
import { DigitalPresence } from "./_components/digital-presence";
import { ServicesShowcase } from "./_components/services-showcase";
import { commercialContact } from "@/config/contact";
import { professionalProfile } from "@/config/professional-profile";
import { projectDetailPath, projects } from "@/config/projects";
import { buildPageMetadata } from "@/lib/site-metadata";
import { buildHomeStructuredData } from "@/lib/structured-data";

export const metadata = buildPageMetadata({
  path: "/",
  title: "Criação de sites para empresas e profissionais | AMSAF",
  description:
    "A AMSAF desenvolve Landing Pages, Portfólios, Sites Institucionais e Sites Comerciais em Recife e região metropolitana, com atendimento online em todo o Brasil.",
  sharingImage: {
    src: "/sharing/home.jpg",
    alt: "AMSAF. Seu negócio é único. Seu site também deve ser.",
  },
});

const processSteps = [
  {
    title: "Conversa",
    description: "Você me conta sobre seu negócio e o que espera do site.",
  },
  {
    title: "Proposta",
    description: "Envio uma proposta com as entregas e o valor.",
  },
  {
    title: "Desenvolvimento",
    description: "Desenvolvo o site e compartilho o andamento para revisão.",
  },
  {
    title: "Entrega",
    description: "Publico o site no domínio combinado.",
  },
  {
    title: "Manutenção opcional",
    description: "Se quiser, combinamos hospedagem, monitoramento e suporte.",
  },
];

const textLinkClass =
  "inline-flex min-h-6 items-center rounded-control font-medium underline decoration-content-subtle underline-offset-4 hover:text-accent-text hover:decoration-accent-text active:text-accent-text active:decoration-accent-text";

export default function Home() {
  return (
    <>
      <JsonLd data={buildHomeStructuredData()} />

      <HomeHero />

      <DigitalPresence />

      <ServicesShowcase />

      <ContentSection
        content={{ id: "trabalhos", title: "Trabalhos selecionados" }}
      >
        <ul className="mt-10 space-y-4 lg:mt-14" role="list">
          {projects.map((project) => (
            <li key={project.slug}>
              <Link
                className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 rounded-card border border-border bg-surface p-5 transition-[color,background-color,border-color] duration-150 ease-[ease] hover:border-border-strong hover:bg-surface-muted active:bg-surface-muted sm:p-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)_auto] lg:gap-x-6"
                href={projectDetailPath(project.slug)}
              >
                <h3 className="max-w-[18ch] font-display text-title group-hover:text-accent-text group-active:text-accent-text">
                  {project.title}
                </h3>
                <p className="col-start-1 row-start-2 text-content-muted lg:col-start-2 lg:row-start-1">
                  {project.summary}
                </p>
                <svg
                  aria-hidden="true"
                  className="col-start-2 row-span-2 row-start-1 size-5 text-accent lg:col-start-3 lg:row-span-1"
                  fill="none"
                  focusable="false"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M4 12h15m-6-6 6 6-6 6" />
                </svg>
              </Link>
            </li>
          ))}
        </ul>
      </ContentSection>

      <ContentSection
        content={{
          id: "como-funciona",
          title: "Da primeira conversa à publicação",
        }}
      >
        <ol
          className="mt-10 grid gap-x-5 border-b border-rule sm:grid-cols-2 lg:mt-14 lg:grid-cols-5 lg:gap-0"
          role="list"
        >
          {processSteps.map(({ title, description }, index) => (
            <li
              className="border-t border-rule py-5 lg:px-4 lg:not-first:border-l lg:first:pl-0 lg:last:pr-0"
              key={title}
            >
              <span
                aria-hidden="true"
                className="font-display text-numeral text-content-subtle"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-body font-semibold">{title}</h3>
              <p className="mt-2 text-body text-content-muted">{description}</p>
            </li>
          ))}
        </ol>
      </ContentSection>

      <ContentSection
        content={{
          id: "sobre",
          title: `Sobre ${professionalProfile.name}`,
        }}
        headingLayout="beside-content"
      >
        <p className="max-w-[38ch] text-lede text-content-muted">
          {professionalProfile.introduction}
        </p>
        <div className="mt-8">
          <ActionLink
            href="/portfolio"
            label="Ver portfólio profissional"
            variant="secondary"
          />
        </div>
      </ContentSection>

      <ContentSection
        content={{
          id: "contato",
          title: "Vamos conversar sobre seu site?",
          description:
            "Me conte sobre seu negócio e o que você precisa apresentar no site.",
        }}
        headingLayout="centered"
        headingSize="display-xl"
      >
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-center">
          <ActionLink {...commercialContact} variant="contact" />
          <Link className={textLinkClass} href="/contato">
            Veja como iniciar a conversa
          </Link>
        </div>
      </ContentSection>
    </>
  );
}
