import type { ServiceContent } from "@/config/services";

interface EditorialItem {
  title: string;
  description: string;
}

// Presentation content is independent of the commercial catalog and route metadata.
export interface ServiceEditorialContent {
  headline: string;
  headlineAccent: string;
  introduction: string;
  audienceTitle: string;
  audienceTitleAccent: string;
  audienceIntroduction: string;
  audience: readonly EditorialItem[];
  benefitsTitle: string;
  benefitsAccent: string;
  benefitsIntroduction: string;
  benefit: EditorialItem;
  demonstration: {
    title: string;
    description: string;
    src: string;
    alt: string;
    caption: string;
    features: readonly EditorialItem[];
  };
  scopeTitle: string;
  investmentTitle: string;
  questions: readonly EditorialItem[];
  closingTitle: string;
  closingAccent: string;
}

export interface EditorialServicePageProps {
  service: ServiceContent;
  editorial: ServiceEditorialContent;
}

export const institutionalServiceEditorial: ServiceEditorialContent = {
  headline: "A identidade da sua empresa merece um",
  headlineAccent: "espaço próprio.",
  introduction:
    "Um Site Institucional reúne a história, os valores e a atuação da sua empresa em um ambiente que representa sua identidade, fortalece sua credibilidade e aproxima sua organização de clientes e parceiros.",
  audienceTitle: "Quando um site institucional faz sentido para",
  audienceTitleAccent: "sua empresa?",
  audienceIntroduction:
    "Cada empresa possui suas próprias necessidades de comunicação. Um site institucional pode ser a solução ideal quando você deseja:",
  audience: [
    {
      title: "Apresentar sua empresa profissionalmente.",
      description:
        "Reunir sua história, sua equipe, seus valores e suas áreas de atuação em um ambiente que represente sua organização.",
    },
    {
      title: "Centralizar informações.",
      description:
        "Disponibilizar informações importantes em um único lugar, facilitando o acesso de clientes, fornecedores e parceiros.",
    },
    {
      title: "Acompanhar o crescimento do seu negócio.",
      description:
        "Planejar uma presença digital que possa evoluir junto com sua empresa, suas atividades e seus novos projetos.",
    },
    {
      title: "Estabelecer um canal próprio de comunicação.",
      description:
        "Ter um espaço independente das redes sociais para divulgar informações, novidades e formas de contato.",
    },
  ],
  benefitsTitle: "Mais do que apresentar sua empresa,",
  benefitsAccent: "fortalecer sua presença.",
  benefitsIntroduction:
    "A maneira como sua empresa se apresenta também influencia a forma como ela é percebida. Um site institucional permite comunicar sua experiência, valorizar seus diferenciais e fortalecer sua credibilidade perante clientes e parceiros.",
  benefit: {
    title: "Sua empresa presente, mesmo quando você não está.",
    description:
      "Ao estabelecer um espaço próprio na internet, sua empresa ganha um canal permanente de divulgação, facilitando sua descoberta nos mecanismos de busca e criando oportunidades para novas relações comerciais, independentemente do horário.",
  },
  demonstration: {
    title: "Conheça um site institucional na prática.",
    description:
      "A Altera Engenharia é uma empresa fictícia criada para ilustrar como um site institucional pode apresentar a identidade e as áreas de atuação de uma organização.",
    src: "/gallery/services/altera-engenharia.webp",
    alt: "Exemplo ilustrativo de Site Institucional da Altera Engenharia, com apresentação da empresa, áreas de atuação e valores.",
    caption:
      "Altera Engenharia é uma empresa fictícia. Imagem ilustrativa, sem navegação interativa.",
    features: [
      {
        title: "Apresentação institucional",
        description: "Quem é a empresa e o que ela faz.",
      },
      {
        title: "Áreas de atuação",
        description: "Serviços e especialidades organizados com clareza.",
      },
      {
        title: "História e valores",
        description: "O que orienta a trajetória da organização.",
      },
      {
        title: "Canais de contato",
        description: "Formas diretas de iniciar uma conversa.",
      },
    ],
  },
  scopeTitle: "Uma estrutura que acompanha as necessidades da sua empresa.",
  investmentTitle: "Um investimento na presença digital da sua empresa.",
  questions: [
    {
      title: "Meu site terá uma identidade visual própria?",
      description:
        "O projeto considera a identidade, os objetivos e as particularidades da sua empresa. A proposta define a apresentação e as entregas que farão parte do desenvolvimento.",
    },
    {
      title: "O site funcionará em celulares e tablets?",
      description:
        "Sim. A estrutura responsiva adapta a apresentação do conteúdo para celulares, tablets e computadores.",
    },
    {
      title: "Meu site poderá aparecer no Google?",
      description:
        "O escopo base inclui otimização básica para mecanismos de busca. Isso prepara as páginas para serem encontradas, sem garantir posições nos resultados.",
    },
    {
      title: "Posso adicionar novas páginas e funcionalidades futuramente?",
      description:
        "Novas páginas, funcionalidades e reformulações podem ser avaliadas em uma proposta separada. As entregas e os valores são combinados antes de cada ampliação.",
    },
    {
      title: "Preciso contratar a manutenção mensal?",
      description:
        "Não. A manutenção é opcional e cobre hospedagem, monitoramento e suporte técnico conforme combinado. Você também pode gerenciar sua própria hospedagem.",
    },
    {
      title: "Qual é o prazo de desenvolvimento?",
      description:
        "O prazo é definido na proposta, conforme as páginas, o conteúdo e as necessidades do projeto.",
    },
    {
      title: "Como funciona a contratação?",
      description:
        "A conversa começa pelo WhatsApp. A proposta personalizada define escopo, prazo e valor final. O pagamento prevê 50% de entrada, com o saldo e possíveis parcelas negociados na proposta.",
    },
  ],
  closingTitle: "Vamos construir a presença digital da sua",
  closingAccent: "empresa?",
};
