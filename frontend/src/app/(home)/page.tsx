import { JsonLd } from "@/components/json-ld";
import { HomeHero } from "./_components/hero/home-hero";
import { DigitalPresence } from "./_components/digital-presence";
import { ServicesShowcase } from "./_components/services-showcase";
import { CompletedProjects } from "./_components/completed-projects";
import { ProcessSection } from "./_components/process-section";
import { AboutSection } from "./_components/about-section";
import { ContactInvitation } from "./_components/contact-invitation";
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

export default function Home() {
  return (
    <>
      <JsonLd data={buildHomeStructuredData()} />

      <HomeHero />

      <DigitalPresence />

      <ServicesShowcase />

      <CompletedProjects />

      <ProcessSection />

      <AboutSection />

      <ContactInvitation />
    </>
  );
}
