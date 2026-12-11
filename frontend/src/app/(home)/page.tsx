import Link from "next/link";
import { ActionLink } from "@/components/action-link";
import { ContentSection } from "@/components/content-section";
import { JsonLd } from "@/components/json-ld";
import { HomeHero } from "./_components/hero/home-hero";
import { DigitalPresence } from "./_components/digital-presence";
import { ServicesShowcase } from "./_components/services-showcase";
import { CompletedProjects } from "./_components/completed-projects";
import { ProcessSection } from "./_components/process-section";
import { commercialContact } from "@/config/contact";
import { professionalProfile } from "@/config/professional-profile";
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

const textLinkClass =
  "inline-flex min-h-6 items-center rounded-control font-medium underline decoration-content-subtle underline-offset-4 hover:text-accent-text hover:decoration-accent-text active:text-accent-text active:decoration-accent-text";

export default function Home() {
  return (
    <>
      <JsonLd data={buildHomeStructuredData()} />

      <HomeHero />

      <DigitalPresence />

      <ServicesShowcase />

      <CompletedProjects />

      <ProcessSection />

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
