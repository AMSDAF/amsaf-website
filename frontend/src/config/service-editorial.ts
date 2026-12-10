import {
  portfoliosService,
  commercialWebsitesService,
  institutionalWebsitesService,
  serviceProposalNote,
  type ServiceContent,
  type ServiceRoute,
} from "@/config/services";
import { servicesShowcaseContent } from "@/config/service-showcase";
import { servicePaths } from "@/config/service-routes";

interface EditorialItem {
  title: string;
  description: string;
}

export interface ServiceDemoPreview {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface ServiceDemoOption extends EditorialItem {
  id: string;
  preview: ServiceDemoPreview;
}

export interface ServiceDemonstrationContent {
  title: string;
  titleAccent: string;
  description: string;
  options: readonly [ServiceDemoOption, ...ServiceDemoOption[]];
  url?: string;
  // Editorial entries awaiting their own screenshots; not rendered as controls.
  pendingOptions?: readonly (EditorialItem & { id: string })[];
}

// Presentation content is independent of the commercial catalog and route metadata.
export interface ServiceEditorialContent {
  headline: string;
  headlineAccent: string;
  headlineSuffix?: string;
  introduction: string;
  audienceTitle: string;
  audienceTitleAccent: string;
  audienceIntroduction: string;
  audience: readonly EditorialItem[];
  benefitsTitle: string;
  benefitsAccent: string;
  benefitsSuffix?: string;
  benefitsIntroduction: string;
  benefit: EditorialItem;
  demonstration: ServiceDemonstrationContent;
  scopeTitle: string;
  scopeTitleAccent: string;
  scopeConclusion: { text: string; accent: string };
  investment: {
    title: string;
    titleAccent: string;
    introduction: string;
    label: string;
    description: string;
    proposalNote: string;
    ctaLabel: string;
  };
  questions: readonly EditorialItem[];
  closingTitle: string;
  closingAccent: string;
  closingSuffix?: string;
  closingDescription: string;
  seo?: { title?: string; description?: string };
  // Internal editorial review notes; never rendered as public placeholder copy.
  contentGaps?: readonly string[];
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
    url: "https://altera.amsaf.com.br/",
    title: "Conheça um site institucional",
    titleAccent: "na prática.",
    description:
      "Criamos a Altera Engenharia, uma empresa fictícia, para demonstrar como a identidade, a experiência e as áreas de atuação de uma organização podem ganhar forma em um site institucional.",
    options: [
      {
        id: "apresentacao",
        title: "Apresentação institucional",
        description: "Quem é a empresa e o que ela faz.",
        preview: {
          src: "/gallery/services/altera-home.webp",
          width: 1600,
          height: 800,
          alt: "Página inicial do site demonstrativo da Altera Engenharia.",
        },
      },
      {
        id: "atuacao",
        title: "Áreas de atuação",
        description: "Serviços e especialidades organizados com clareza.",
        preview: {
          src: "/gallery/services/altera-services.webp",
          width: 1600,
          height: 800,
          alt: "Página de áreas de atuação do site demonstrativo da Altera Engenharia.",
        },
      },
      {
        id: "historia",
        title: "História e valores",
        description: "O que orienta a trajetória da organização.",
        preview: {
          src: "/gallery/services/altera-about.webp",
          width: 1600,
          height: 800,
          alt: "Página sobre a história e os valores da Altera Engenharia no site demonstrativo.",
        },
      },
      {
        id: "contato",
        title: "Canais de contato",
        description: "Formas diretas de iniciar uma conversa.",
        preview: {
          src: "/gallery/services/altera-contact.webp",
          width: 1600,
          height: 800,
          alt: "Página de contato do site demonstrativo da Altera Engenharia.",
        },
      },
    ],
  },
  scopeTitle: "Uma estrutura que acompanha",
  scopeTitleAccent: "as necessidades da sua empresa.",
  scopeConclusion: {
    text: "A estrutura do seu site é definida de acordo com o que sua empresa precisa comunicar,",
    accent: "hoje e no futuro.",
  },
  investment: {
    title: "Um investimento na",
    titleAccent: "presença digital da sua empresa.",
    introduction:
      "Cada projeto é desenvolvido de acordo com as necessidades e os objetivos da sua empresa.",
    label: "Investimento base",
    description: "Desenvolvimento personalizado de um site institucional.",
    proposalNote:
      "O valor final é definido em uma proposta personalizada, considerando o escopo e as particularidades do projeto.",
    ctaLabel: "Solicitar proposta personalizada",
  },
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
        "O escopo base inclui otimização básica para mecanismos de busca, como o Google e outros buscadores. Isso prepara as páginas para serem encontradas, sem garantir posições nos resultados.",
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
  closingTitle: "Vamos construir a presença digital da",
  closingAccent: "sua empresa?",
  closingDescription:
    "Conte sobre sua empresa, seus objetivos e o que deseja construir. A conversa é o primeiro passo para definir a solução que representa seu negócio.",
};

function splitHeadline(text: string, accent: string) {
  const index = text.indexOf(accent);
  return {
    text: text.slice(0, index).trim(),
    accent,
    suffix: text.slice(index + accent.length).trim() || undefined,
  };
}

// Existing catalog/home copy is the migration baseline, not newly approved
// service-specific editorial writing. Missing material is tracked explicitly.
function fromApprovedCatalog(
  service: ServiceContent,
  overrides: Partial<ServiceEditorialContent> = {},
): ServiceEditorialContent {
  const showcase = servicesShowcaseContent.services.find(
    ({ href }) => href === service.route,
  );
  if (!showcase) throw new Error(`Missing service showcase: ${service.route}`);
  const headline = splitHeadline(showcase.headline, showcase.headlineAccent);
  return {
    headline: headline.text,
    headlineAccent: headline.accent,
    headlineSuffix: headline.suffix,
    introduction: showcase.description,
    audienceTitle: "Ideal para",
    audienceTitleAccent: "",
    audienceIntroduction: service.summary,
    audience: [{ title: service.label, description: service.audience }],
    benefitsTitle: headline.text,
    benefitsAccent: headline.accent,
    benefitsSuffix: headline.suffix,
    benefitsIntroduction: showcase.description,
    benefit: {
      title: "Precisa de algo a mais?",
      description: serviceProposalNote,
    },
    demonstration: {
      title: showcase.name,
      titleAccent: "na prática.",
      description: showcase.preview.alt,
      options: [
        {
          id: `${showcase.id}-preview`,
          title: showcase.name,
          description: service.summary,
          preview: { ...showcase.preview },
        },
      ],
      // The homepage's temporary image-overlay URL is not a demo website URL.
    },
    scopeTitle: "O que está no",
    scopeTitleAccent: "escopo base",
    scopeConclusion: {
      text: "Uma proposta personalizada define as entregas e o valor final",
      accent: "de acordo com o que você precisa.",
    },
    investment: {
      title: "Investimento",
      titleAccent: "base",
      introduction: servicesShowcaseContent.introduction,
      label: "A partir de",
      description: service.summary,
      proposalNote: serviceProposalNote,
      ctaLabel: service.contact.label,
    },
    // Share only applicable, already approved answers. SEO scope and payment
    // commitments require individual approval for these three services.
    questions: institutionalServiceEditorial.questions
      .filter(
        ({ title }) =>
          title !== "Meu site poderá aparecer no Google?" &&
          title !== "Como funciona a contratação?",
      )
      .map((question) => ({ ...question })),
    closingTitle: headline.text,
    closingAccent: headline.accent,
    closingSuffix: headline.suffix,
    closingDescription: service.summary,
    seo: { title: `${service.label} | AMSAF`, description: service.summary },
    contentGaps: [
      "Dedicated Identification and Benefits editorial content; existing catalog/home copy reused.",
      "Additional approved demo options, independent screenshots and final demo website URL.",
      "Service-specific FAQ review, including search scope and contracting terms.",
      "Dedicated Scope, Investment and closing editorial copy; existing shared copy reused.",
    ],
    ...overrides,
  };
}

export const landingPagesEditorial: ServiceEditorialContent = {
  headline: "Transforme interesse",
  headlineAccent: "em ação.",
  introduction:
    "Uma Landing Page reúne a apresentação do seu produto, serviço ou campanha em uma página com um objetivo claro: ajudar o visitante a entender sua oferta e dar o próximo passo.",
  audienceTitle: "Quando uma Landing Page faz sentido",
  audienceTitleAccent: "para o seu negócio?",
  audienceIntroduction:
    "Cada oferta precisa de uma apresentação adequada ao seu público. Uma Landing Page pode ser a solução ideal quando você deseja:",
  audience: [
    {
      title: "Apresentar um produto ou serviço.",
      description:
        "Reunir os principais benefícios e diferenciais da sua oferta, ajudando o visitante a entender o que você oferece.",
    },
    {
      title: "Dar um destino à sua campanha.",
      description:
        "Direcionar visitantes de anúncios, redes sociais ou outras divulgações para uma página dedicada à mesma mensagem.",
    },
    {
      title: "Receber contatos mais alinhados.",
      description:
        "Apresentar informações relevantes antes da conversa, para que as pessoas entrem em contato conhecendo melhor sua oferta.",
    },
    {
      title: "Divulgar uma oferta específica.",
      description:
        "Concentrar a comunicação de um lançamento, curso, evento ou ação comercial em um único endereço.",
    },
  ],
  benefitsTitle: "Uma oferta bem apresentada.",
  benefitsAccent: "Um próximo passo claro.",
  benefitsIntroduction:
    "Quando o visitante encontra uma mensagem coerente, entende para quem a oferta foi pensada e reconhece seus diferenciais, fica mais fácil avaliar se ela atende ao que procura. Uma Landing Page organiza esse percurso, da apresentação ao contato.",
  benefit: {
    title: "Sua oferta disponível, mesmo fora do horário comercial.",
    description:
      "Sua Landing Page permanece disponível como um canal permanente de divulgação, permitindo que potenciais clientes conheçam sua oferta e deem o próximo passo no momento mais conveniente para eles.",
  },
  demonstration: {
    url: "https://sonora.amsaf.com.br",
    title: "Conheça uma Landing Page",
    titleAccent: "na prática.",
    description:
      "Criamos a Sonora, uma marca fictícia de áudio premium, para demonstrar como uma Landing Page pode despertar interesse, apresentar diferenciais e conduzir o visitante a uma ação.",
    options: [
      {
        id: "apresentacao-produto",
        title: "Apresentação do produto",
        description: "Apresentação do Sonora One.",
        preview: {
          src: "/gallery/services/sonora-home.webp",
          width: 1600,
          height: 800,
          alt: "Exemplo ilustrativo de Landing Page da Sonora, com apresentação dos fones Sonora One e seus recursos.",
        },
      },
      {
        id: "experiencia-interativa",
        title: "Experiência interativa",
        description: "Demonstração de cancelamento de ruído.",
        preview: {
          src: "/gallery/services/sonora-noise.webp",
          width: 1600,
          height: 800,
          alt: "Demonstração interativa de cancelamento de ruído dos fones Sonora One.",
        },
      },
      {
        id: "beneficios-diferenciais",
        title: "Benefícios e diferenciais",
        description: "Calculadora de autonomia da bateria.",
        preview: {
          src: "/gallery/services/sonora-battery.webp",
          width: 1600,
          height: 800,
          alt: "Calculadora de autonomia da bateria dos fones Sonora One.",
        },
      },
      {
        id: "jornada-conversao",
        title: "Jornada de conversão",
        description: "Apresentação final do produto e chamada para compra.",
        preview: {
          src: "/gallery/services/sonora-conversion.webp",
          width: 1600,
          height: 800,
          alt: "Apresentação final dos fones Sonora One e chamada para compra no projeto demonstrativo.",
        },
      },
    ],
  },
  scopeTitle: "Uma página organizada",
  scopeTitleAccent: "em torno da sua oferta.",
  scopeConclusion: {
    text: "A estrutura da sua Landing Page considera sua oferta, seu público e",
    accent: "a ação que você deseja incentivar.",
  },
  investment: {
    title: "Um investimento na apresentação",
    titleAccent: "da sua oferta.",
    introduction:
      "Cada projeto considera o que você deseja divulgar, o público que pretende alcançar e o objetivo da página.",
    label: "Investimento base",
    description:
      "Desenvolvimento de uma Landing Page com o escopo base apresentado.",
    proposalNote:
      "O valor final é definido em uma proposta personalizada, considerando o escopo e as particularidades do projeto.",
    ctaLabel: "Solicitar proposta personalizada",
  },
  questions: [
    {
      title:
        "Qual é a diferença entre uma Landing Page e um site institucional?",
      description:
        "Uma Landing Page concentra a apresentação de uma oferta e incentiva uma ação específica. Um site institucional apresenta a empresa de forma mais ampla, com informações sobre sua atuação, serviços e canais de contato.",
    },
    {
      title:
        "Posso usar a página para divulgar produtos, serviços ou campanhas?",
      description:
        "Sim. A Landing Page pode apresentar um produto, serviço, oferta, curso ou evento. A proposta define as seções e o conteúdo necessários para o objetivo do projeto.",
    },
    {
      title: "Como uma Landing Page pode contribuir para minhas vendas?",
      description:
        "Uma Landing Page organiza a apresentação da sua oferta, destaca seus diferenciais e facilita o próximo passo do visitante. Os resultados também dependem da qualidade da oferta, do público alcançado, da estratégia de divulgação e do atendimento.",
    },
    {
      title: "A página funcionará em celulares e tablets?",
      description:
        "Sim. O escopo base inclui uma página responsiva, adaptada para celulares, tablets e computadores.",
    },
    {
      title: "Minha Landing Page poderá aparecer no Google?",
      description:
        "Sim. A página é desenvolvida com fundamentos técnicos de otimização para mecanismos de busca, facilitando sua descoberta pelo Google e outros buscadores. O posicionamento depende de diversos fatores e não pode ser garantido.",
    },
    {
      title: "Posso incluir formulários ou outras integrações?",
      description:
        "Essas necessidades são avaliadas na proposta. O escopo base inclui contato direto pelo WhatsApp; outras funcionalidades precisam ter suas entregas e valores definidos antes da contratação.",
    },
    {
      title: "Preciso contratar a manutenção mensal?",
      description:
        "Não. A manutenção é opcional e cobre hospedagem, monitoramento e suporte técnico conforme combinado. Você também pode gerenciar sua própria hospedagem.",
    },
    {
      title: "Qual é o prazo de desenvolvimento?",
      description:
        "O prazo é definido na proposta, conforme as seções, o conteúdo e as necessidades do projeto.",
    },
    {
      title: "Como funciona a contratação e o pagamento?",
      description:
        "A conversa começa pelo WhatsApp. A proposta personalizada define escopo, prazo e valor final. O pagamento prevê 50% de entrada, com o saldo e possíveis parcelas negociados na proposta.",
    },
  ],
  closingTitle: "Vamos dar à sua oferta",
  closingAccent: "uma apresentação à altura?",
  closingDescription:
    "Conte o que você deseja divulgar, para quem e qual ação espera do visitante. Essa conversa ajuda a definir a Landing Page adequada ao seu projeto.",
  seo: {
    title: "Landing Pages para produtos, serviços e campanhas | AMSAF",
    description:
      "Apresente sua oferta em uma Landing Page responsiva, com contato pelo WhatsApp e otimização básica para buscadores. Projetos a partir de R$ 750,00.",
  },
  contentGaps: [],
};
export const portfoliosEditorial = fromApprovedCatalog(portfoliosService);
export const commercialWebsitesEditorial = fromApprovedCatalog(
  commercialWebsitesService,
);

export const serviceEditorialByRoute: Record<
  ServiceRoute,
  ServiceEditorialContent
> = {
  [servicePaths.landingPages]: landingPagesEditorial,
  [servicePaths.portfolios]: portfoliosEditorial,
  [servicePaths.commercialWebsites]: commercialWebsitesEditorial,
  [servicePaths.institutionalWebsites]: institutionalServiceEditorial,
};
