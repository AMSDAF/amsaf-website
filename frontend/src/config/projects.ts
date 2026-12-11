import type { ImageReference, LinkContent } from "@/types/content";

// Homepage card. Only real client work aligned with the service catalog has one.
export interface ProjectShowcase {
  category: string;
  description: string;
  url: string;
  image: ImageReference & { width: number; height: number };
}

export interface ProjectContent {
  slug: string;
  title: string;
  summary: string;
  detail: string;
  technologies: readonly string[];
  decisions: readonly string[];
  results: readonly string[];
  links: readonly LinkContent[];
  images: readonly ImageReference[];
  showcase?: ProjectShowcase;
}

export const projects: readonly ProjectContent[] = [
  {
    slug: "emilly-araujo-fotografia",
    title: "Emilly Araújo Fotografia",
    summary: "Portfólio de fotografia",
    detail:
      "O site da Emilly Araújo Fotografia funciona como portfólio digital para apresentar o trabalho fotográfico de Emilly Araújo.",
    technologies: [],
    decisions: [],
    results: [],
    links: [],
    images: [],
    showcase: {
      category: "Portfólio",
      description:
        "Um espaço digital dedicado à apresentação de trabalhos fotográficos e à conexão com novos clientes.",
      url: "https://emillyaraujofotografia.com.br",
      image: {
        src: "/gallery/projects/emilly-home.webp",
        width: 1280,
        height: 720,
        alt: "Página inicial do site da Emilly Araújo Fotografia, com a frase “Os dias que passam rápido merecem ficar para sempre.” ao lado do retrato de uma gestante na praia.",
      },
    },
  },
];

export function findProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function projectDetailPath(slug: string) {
  return `/portfolio/projetos/${slug}`;
}
