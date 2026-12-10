import { commercialContact } from "@/config/contact";
import type { LinkContent } from "@/types/content";
import { servicePaths, type ServiceRoute } from "./service-routes";

export type { ServiceRoute } from "./service-routes";

export interface ServiceContent {
  route: ServiceRoute;
  label: string;
  summary: string;
  audience: string;
  baseScope: readonly string[];
  scopeNote?: string;
  startingPriceInCentavos: number;
  monthlyMaintenanceInCentavos: number;
  contact: LinkContent;
}

export const serviceProposalNote =
  "Uma proposta personalizada define as entregas e o valor final de acordo com o que você precisa.";

export const serviceMaintenanceNote =
  "A manutenção mensal é opcional e cobre hospedagem, monitoramento e suporte técnico conforme combinado. Você também pode gerenciar sua própria hospedagem.";

export const landingPagesService: ServiceContent = {
  route: servicePaths.landingPages,
  label: "Landing Pages",
  summary:
    "Uma experiência digital desenvolvida para comunicar sua oferta com clareza e direcionar o visitante ao próximo passo.",
  audience:
    "Profissionais que querem divulgar um serviço, uma oferta, uma campanha, um curso ou um evento.",
  baseScope: [
    "Uma página responsiva organizada em seções",
    "Botão de contato direto pelo WhatsApp",
    "Configuração do domínio e publicação",
    "Otimização básica para mecanismos de busca.",
  ],
  startingPriceInCentavos: 75000,
  monthlyMaintenanceInCentavos: 4990,
  contact: commercialContact,
};

export const portfoliosService: ServiceContent = {
  route: servicePaths.portfolios,
  label: "Portfólios",
  summary:
    "Um espaço próprio para organizar seus trabalhos, apresentar sua trajetória e facilitar o contato.",
  audience:
    "Fotógrafos, designers, artistas, arquitetos e outros profissionais que precisam apresentar seus trabalhos.",
  baseScope: [
    "Galeria responsiva de trabalhos",
    "Página sobre o profissional",
    "Informações de contato e links para redes sociais",
    "Configuração do domínio e publicação.",
    "Otimização básica para mecanismos de busca.",
  ],
  scopeNote:
    "Registro e renovação do domínio e custos recorrentes de hospedagem não estão incluídos no preço de desenvolvimento.",
  startingPriceInCentavos: 109000,
  monthlyMaintenanceInCentavos: 7990,
  contact: commercialContact,
};

export const institutionalWebsitesService: ServiceContent = {
  route: servicePaths.institutionalWebsites,
  label: "Sites Institucionais",
  summary: "Um site para apresentar sua empresa e facilitar o contato.",
  audience:
    "Empresas que precisam explicar quem são, o que fazem e como entrar em contato.",
  baseScope: [
    "Páginas internas de serviços, equipe, localização e contato",
    "Otimização básica para mecanismos de busca",
  ],
  startingPriceInCentavos: 159000,
  monthlyMaintenanceInCentavos: 11990,
  contact: commercialContact,
};

export const commercialWebsitesService: ServiceContent = {
  route: servicePaths.commercialWebsites,
  label: "Sites Comerciais",
  summary:
    "Um espaço próprio para organizar produtos e serviços, apresentar informações comerciais e facilitar o atendimento.",
  audience:
    "Empresas que querem apresentar produtos ou serviços e receber consultas ou pedidos.",
  baseScope: [
    "Implementação responsiva para celulares, tablets e computadores.",
    "Catálogo ou cardápio digital responsivo",
    "Páginas por categoria",
    "Encaminhamento de consultas e pedidos pelo WhatsApp.",
    "Otimização básica para mecanismos de busca.",
    "Configuração do domínio e publicação.",
  ],
  scopeNote:
    "Os custos de registro e renovação do domínio e de hospedagem recorrente não estão incluídos no preço de desenvolvimento.",
  startingPriceInCentavos: 199000,
  monthlyMaintenanceInCentavos: 16990,
  contact: commercialContact,
};

export const services: readonly ServiceContent[] = [
  landingPagesService,
  portfoliosService,
  institutionalWebsitesService,
  commercialWebsitesService,
];
