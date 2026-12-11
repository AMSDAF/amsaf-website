import type { ImageReference } from "@/types/content";

export interface ProjectImage extends ImageReference {
  width: number;
  height: number;
}

export interface ProjectContent {
  slug: string;
  title: string;
  // One-line label for the professional portfolio list.
  summary: string;
  category: string;
  description: string;
  url: string;
  image: ProjectImage;
  need: string;
  solution: string;
  features: readonly { title: string; description: string }[];
  gallery: {
    desktop: ProjectImage;
    mobile: readonly [ProjectImage, ProjectImage];
  };
}

// Only real client work aligned with the service catalog. Screenshots are 16:9
// for the main image, 16:10 for the desktop view and 390:844 for mobile views.
export const projects: readonly ProjectContent[] = [
  {
    slug: "emilly-araujo-fotografia",
    title: "Emilly Araújo Fotografia",
    summary: "Portfólio de fotografia",
    category: "Portfólio",
    description:
      "Um espaço digital dedicado à apresentação de trabalhos fotográficos e à conexão com novos clientes.",
    url: "https://emillyaraujofotografia.com.br",
    image: {
      src: "/gallery/projects/emilly-home.webp",
      width: 1920,
      height: 1080,
      alt: "Página inicial do site da Emilly Araújo Fotografia, com a frase “Os dias que passam rápido merecem ficar para sempre.” ao lado do retrato de uma gestante na praia.",
    },
    need: "Emilly Araújo atua no segmento de fotografia em Recife. O projeto surgiu da necessidade de reunir seus trabalhos em um espaço próprio, apresentar seus serviços e facilitar o contato com potenciais clientes.",
    solution:
      "Desenvolvemos um portfólio que valoriza suas fotografias, com galeria organizada por categorias, identidade visual acolhedora e contato simplificado pelo WhatsApp.",
    features: [
      {
        title: "Fotografias em destaque",
        description: "Galeria de parto e gestantes com filtros por categoria.",
      },
      {
        title: "Identidade acolhedora",
        description: "Tons claros, tipografia clássica e molduras em arco.",
      },
      {
        title: "Contato simplificado",
        description: "O formulário leva a mensagem para o WhatsApp.",
      },
      {
        title: "Experiência responsiva",
        description: "Navegação e galeria adaptadas a cada tamanho de tela.",
      },
    ],
    gallery: {
      desktop: {
        src: "/gallery/projects/emilly-gallery.webp",
        width: 1600,
        height: 1000,
        alt: "Página de portfólio do site, com filtros por categoria e fotografias de gestantes em molduras em arco.",
      },
      mobile: [
        {
          src: "/gallery/projects/emilly-home-mobile.webp",
          width: 780,
          height: 1688,
          alt: "Página inicial do site no celular, com o título, os botões de acesso e o retrato de uma gestante.",
        },
        {
          src: "/gallery/projects/emilly-gallery-mobile.webp",
          width: 780,
          height: 1688,
          alt: "Galeria do site no celular, com fotografias em duas colunas.",
        },
      ],
    },
  },
];

export function findProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function projectDetailPath(slug: string) {
  return `/projetos/${slug}`;
}

// Project pages moved from the professional portfolio to the commercial site.
export const legacyProjectRedirects = [
  {
    source: "/portfolio/projetos/:slug",
    destination: "/projetos/:slug",
    permanent: true,
  },
];
