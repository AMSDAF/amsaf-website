import type { ServiceRoute } from "@/config/services";
import { servicePaths } from "./service-routes";

export interface ServiceShowcaseContent {
  id: string;
  name: string;
  href: ServiceRoute;
  headline: string;
  headlineAccent: string;
  description: string;
  demoUrl?: string;
  preview: {
    src: string;
    width: number;
    height: number;
    alt: string;
  };
}

// Approved editorial presentation copy; commercial terms remain in the shared
// service catalog. Illustrative media can be replaced independently.
export const servicesShowcaseContent: {
  title: readonly [string, string];
  introduction: string;
  services: readonly ServiceShowcaseContent[];
} = {
  title: ["Diferentes objetivos.", "Diferentes soluções."],
  introduction:
    "Cada negócio tem suas particularidades. Desenvolvemos experiências digitais alinhadas à sua identidade e ao que você deseja alcançar.",
  services: [
    {
      id: "landing-page",
      name: "Landing Page",
      href: servicePaths.landingPages,
      demoUrl: "/gallery/services/sonora.webp", // Temporary overlay review.
      headline: "Transforme interesse em ação.",
      headlineAccent: "ação.",
      description:
        "Quando você tem um produto, serviço ou oferta para divulgar, uma Landing Page permite concentrar a atenção do visitante naquilo que realmente importa, apresentando seus diferenciais e facilitando o próximo passo.",
      preview: {
        src: "/gallery/services/sonora.webp",
        width: 1774,
        height: 887,
        alt: "Exemplo ilustrativo de Landing Page da Sonora, com apresentação dos fones Sonora One e seus recursos.",
      },
    },
    {
      id: "portfolio",
      name: "Portfólio",
      href: servicePaths.portfolios,
      demoUrl: "/gallery/services/helena-duarte.webp", // Temporary overlay review.
      headline: "Deixe seu trabalho falar por você.",
      headlineAccent: "falar por você.",
      description:
        "Um Portfólio digital oferece um espaço próprio para apresentar seus projetos, experiências e diferenciais, permitindo que potenciais clientes conheçam a qualidade do seu trabalho antes mesmo de iniciar uma conversa.",
      preview: {
        src: "/gallery/services/helena-duarte.webp",
        width: 1774,
        height: 887,
        alt: "Exemplo ilustrativo de Portfólio de Helena Duarte, com uma galeria de fotografia de arquitetura.",
      },
    },
    {
      id: "commercial",
      name: "Site Comercial",
      href: servicePaths.commercialWebsites,
      demoUrl: "/gallery/services/grao-afeto.webp", // Temporary overlay review.
      headline: "Amplie suas oportunidades de negócio.",
      headlineAccent: "oportunidades",
      description:
        "Com um Site Comercial, seu negócio ganha um canal próprio de divulgação, onde novos clientes podem encontrar seus produtos, conhecer seus serviços e entrar em contato, independentemente do horário ou das redes sociais.",
      preview: {
        src: "/gallery/services/grao-afeto.webp",
        width: 1774,
        height: 887,
        alt: "Exemplo ilustrativo de Site Comercial da cafeteria Grão & Afeto, com cardápio, localização e informações de atendimento.",
      },
    },
    {
      id: "institutional",
      name: "Site Institucional",
      href: servicePaths.institutionalWebsites,
      demoUrl: "https://altera.amsaf.com.br/",
      headline: "Fortaleça a identidade da sua empresa.",
      headlineAccent: "identidade",
      description:
        "Um Site Institucional reúne a história, os valores e a atuação da sua empresa em um ambiente que representa sua identidade, fortalece sua credibilidade e aproxima sua organização de clientes e parceiros.",
      preview: {
        src: "/gallery/services/altera-home.webp",
        width: 1600,
        height: 800,
        alt: "Exemplo ilustrativo de Site Institucional da Altera Engenharia, com apresentação da empresa, áreas de atuação e valores.",
      },
    },
  ],
} as const;
