import { serviceContact } from "@/config/contact";
import type { LinkContent } from "@/types/content";
import { servicePaths, type ServiceRoute } from "./service-routes";

export type { ServiceRoute } from "./service-routes";

export interface ServiceContent {
  route: ServiceRoute;
  label: string;
  summary: string;
  audience: string;
  baseScope: readonly string[];
  customScope: readonly string[];
  startingPriceInCentavos: number;
  monthlyMaintenanceInCentavos: number;
  contact: LinkContent;
  proposalContact: LinkContent;
}

// Deliverables, boundaries and responsibilities shared by every service.
export const commonServiceScope: readonly string[] = [
  "Design personalizado, alinhado à identidade e aos objetivos do negócio.",
  "Redação e organização dos textos com base nas informações do seu negócio.",
  "Desenvolvimento responsivo para computadores, tablets e celulares.",
  "Otimização básica para mecanismos de busca.",
  "Configuração do domínio.",
  "Publicação do site.",
];

export const serviceScopeNote =
  "As entregas incluídas correspondem ao escopo inicial do serviço. A quantidade de páginas, produtos, conteúdos e funcionalidades é definida na proposta personalizada, conforme as necessidades do projeto.";

export const serviceExternalCostsNote =
  "O registro e a renovação do domínio e os custos de hospedagem são separados do valor de desenvolvimento. As condições de hospedagem e manutenção opcional são definidas na proposta.";

export const serviceDemonstrationNote =
  "Os projetos demonstrativos ilustram possibilidades de desenvolvimento. Algumas funcionalidades apresentadas podem ser incorporadas mediante orçamento personalizado.";

export const serviceContentNote = {
  title: "Conteúdo desenvolvido com você",
  description:
    "Você não precisa entregar textos prontos. A AMSAF estrutura, escreve e adapta o conteúdo a partir das informações que você compartilha, e você revisa e aprova o resultado.",
  boundary:
    "Logotipo, fotografias e outros materiais existentes são enviados por você. A criação de marca ou identidade visual, a produção fotográfica profissional e os serviços especializados de conteúdo não fazem parte do escopo inicial.",
} as const;

export const landingPagesService: ServiceContent = {
  route: servicePaths.landingPages,
  label: "Landing Pages",
  summary:
    "Uma experiência digital desenvolvida para comunicar sua oferta com clareza e direcionar o visitante ao próximo passo.",
  audience:
    "Profissionais que querem divulgar um serviço, uma oferta, uma campanha, um curso ou um evento.",
  baseScope: [
    "Uma página personalizada dedicada à apresentação de uma oferta, produto ou serviço.",
    "Seções organizadas estrategicamente para apresentar benefícios e diferenciais.",
    "Chamadas para ação direcionadas ao WhatsApp ou a outro destino definido na proposta.",
  ],
  customScope: [
    "Formulários.",
    "Integrações externas.",
    "Páginas adicionais.",
    "Experiências 3D e recursos interativos avançados.",
  ],
  startingPriceInCentavos: 75000,
  monthlyMaintenanceInCentavos: 4990,
  contact: serviceContact("uma Landing Page"),
  proposalContact: serviceContact("uma Landing Page", "proposal"),
};

export const portfoliosService: ServiceContent = {
  route: servicePaths.portfolios,
  label: "Portfólios",
  summary:
    "Um espaço próprio para organizar seus trabalhos, apresentar sua trajetória e facilitar o contato.",
  audience:
    "Fotógrafos, designers, artistas, arquitetos e outros profissionais que precisam apresentar seus trabalhos.",
  baseScope: [
    "Página inicial para apresentação profissional.",
    "Galeria organizada para exposição de trabalhos e projetos.",
    "Página de apresentação da trajetória profissional.",
    "Área de contato e direcionamento para redes sociais.",
  ],
  customScope: [
    "Páginas individuais de projetos.",
    "Gerenciamento de conteúdo.",
    "Galerias avançadas.",
    "Experiências interativas personalizadas.",
  ],
  startingPriceInCentavos: 109000,
  monthlyMaintenanceInCentavos: 7990,
  contact: serviceContact("um Portfólio"),
  proposalContact: serviceContact("um Portfólio", "proposal"),
};

export const institutionalWebsitesService: ServiceContent = {
  route: servicePaths.institutionalWebsites,
  label: "Sites Institucionais",
  summary:
    "Um espaço próprio para apresentar a história, a equipe e a atuação da sua empresa e facilitar o contato.",
  audience:
    "Empresas que precisam explicar quem são, o que fazem e como entrar em contato.",
  baseScope: [
    "Página inicial de apresentação institucional.",
    "Página dedicada à história, identidade e valores da empresa.",
    "Apresentação dos serviços e áreas de atuação.",
    "Apresentação da equipe, quando aplicável.",
    "Informações de localização e canais de contato.",
  ],
  customScope: [
    "Páginas adicionais.",
    "Formulários personalizados.",
    "Integrações.",
    "Áreas restritas.",
    "Gerenciamento de conteúdo.",
  ],
  startingPriceInCentavos: 159000,
  monthlyMaintenanceInCentavos: 11990,
  contact: serviceContact("um Site Institucional"),
  proposalContact: serviceContact("um Site Institucional", "proposal"),
};

export const commercialWebsitesService: ServiceContent = {
  route: servicePaths.commercialWebsites,
  label: "Sites Comerciais",
  summary:
    "Um espaço próprio para organizar produtos e serviços, apresentar informações comerciais e facilitar o atendimento.",
  audience:
    "Empresas que querem apresentar produtos ou serviços e receber consultas ou pedidos.",
  baseScope: [
    "Página inicial de apresentação do negócio.",
    "Catálogo de produtos, serviços ou cardápio digital.",
    "Organização da oferta por categorias.",
    "Encaminhamento de consultas e pedidos pelo WhatsApp.",
    "Informações de localização, horários e atendimento.",
  ],
  customScope: [
    "Gerenciamento de catálogo.",
    "Controle de estoque.",
    "Sistemas de pedidos.",
    "Integrações externas.",
  ],
  startingPriceInCentavos: 199000,
  monthlyMaintenanceInCentavos: 16990,
  contact: serviceContact("um Site Comercial"),
  proposalContact: serviceContact("um Site Comercial", "proposal"),
};

export const services: readonly ServiceContent[] = [
  landingPagesService,
  portfoliosService,
  institutionalWebsitesService,
  commercialWebsitesService,
];
