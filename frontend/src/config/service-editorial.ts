import type { ServiceContent, ServiceRoute } from "@/config/services";
import { servicePaths } from "@/config/service-routes";

interface EditorialItem {
  title: string;
  description: string;
}

export interface ServiceDemoPreview {
  src: string;
  // Portrait (3:4) capture of the same scene on the published mobile site.
  mobileSrc: string;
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

// Answers shared by every service, so commercial terms stay consistent.
const sharedQuestions: readonly EditorialItem[] = [
  {
    title: "Preciso fornecer os textos e as imagens do site?",
    description:
      "Você não precisa entregar textos prontos. A AMSAF desenvolve e organiza os textos a partir das informações que você compartilha, e você pode revisar e solicitar ajustes durante o desenvolvimento. Materiais próprios, como logotipo e fotografias existentes, são fornecidos por você.",
  },
  {
    title: "O domínio e a hospedagem estão incluídos?",
    description:
      "A configuração do domínio e a publicação do site estão incluídas. O registro e a renovação do domínio e os custos de hospedagem são separados do valor de desenvolvimento. As condições de hospedagem são definidas na proposta.",
  },
  {
    title: "Preciso contratar a manutenção mensal?",
    description:
      "Não. A manutenção é opcional e suas condições são definidas na proposta. Conforme o que for combinado, ela pode incluir hospedagem, monitoramento e suporte técnico. Você também pode gerenciar sua própria hospedagem.",
  },
];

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
          mobileSrc: "/gallery/services/altera-home-mobile.webp",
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
          mobileSrc: "/gallery/services/altera-services-mobile.webp",
          width: 1600,
          height: 800,
          alt: "Página de áreas de atuação do site demonstrativo da Altera Engenharia.",
        },
      },
      {
        id: "historia",
        title: "Missão, visão e valores",
        description: "O que orienta as decisões da organização.",
        preview: {
          src: "/gallery/services/altera-about.webp",
          mobileSrc: "/gallery/services/altera-about-mobile.webp",
          width: 1600,
          height: 800,
          alt: "Missão, visão e valores da Altera Engenharia no site demonstrativo.",
        },
      },
      {
        id: "contato",
        title: "Contato",
        description:
          "Um formulário para apresentar o projeto e iniciar a conversa.",
        preview: {
          src: "/gallery/services/altera-contact.webp",
          mobileSrc: "/gallery/services/altera-contact-mobile.webp",
          width: 1600,
          height: 800,
          alt: "Página de contato do site demonstrativo da Altera Engenharia, com formulário de mensagem.",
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
    label: "A partir de",
    description:
      "Desenvolvimento de um Site Institucional com o escopo inicial apresentado.",
    proposalNote:
      "O valor final é definido em uma proposta personalizada, considerando o escopo e as particularidades do projeto.",
    ctaLabel: "Solicitar proposta personalizada",
  },
  questions: [
    {
      title: "Meu site terá uma identidade visual própria?",
      description:
        "O design do site é personalizado e parte da identidade que sua empresa já possui, como logotipo, cores e linguagem. A criação de uma marca ou de uma nova identidade visual não faz parte do escopo inicial.",
    },
    {
      title:
        "Qual é a diferença entre um Site Institucional e um Site Comercial?",
      description:
        "O Site Institucional apresenta a empresa: sua história, seus valores, sua equipe e suas áreas de atuação. O Site Comercial apresenta a oferta: produtos ou serviços organizados em catálogo ou cardápio, com contato pelo WhatsApp. Se a prioridade é transmitir credibilidade, o institucional costuma ser o caminho. Se é mostrar o que você vende e receber consultas, o comercial atende melhor.",
    },
    {
      title: "O site funcionará em celulares e tablets?",
      description:
        "Sim. A estrutura responsiva adapta a apresentação do conteúdo para celulares, tablets e computadores.",
    },
    {
      title: "Meu site poderá aparecer no Google?",
      description:
        "O escopo inicial inclui otimização básica para mecanismos de busca, como o Google e outros buscadores. Isso prepara as páginas para serem encontradas, sem garantir posições nos resultados.",
    },
    {
      title: "Posso adicionar novas páginas e funcionalidades futuramente?",
      description:
        "Novas páginas, funcionalidades e reformulações podem ser avaliadas em uma proposta separada. As entregas e os valores são combinados antes de cada ampliação.",
    },
    ...sharedQuestions,
    {
      title: "Qual é o prazo de desenvolvimento?",
      description:
        "O prazo é definido na proposta, conforme as páginas, o conteúdo e as necessidades do projeto.",
    },
    {
      title: "Como funciona a contratação e o pagamento?",
      description:
        "A conversa começa pelo WhatsApp. A proposta personalizada define escopo, prazo e valor final. O pagamento prevê 50% de entrada, com o saldo e possíveis parcelas negociados na proposta.",
    },
  ],
  closingTitle: "Vamos construir a presença digital da",
  closingAccent: "sua empresa?",
  closingDescription:
    "Conte sobre sua empresa, seus objetivos e o que deseja construir. A conversa é o primeiro passo para definir a solução que representa seu negócio.",
  seo: {
    title: "Sites Institucionais para empresas | AMSAF",
    description:
      "Apresente a história, os serviços e a equipe da sua empresa em um Site Institucional personalizado e responsivo. Projetos a partir de R$ 1.590,00.",
  },
};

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
          mobileSrc: "/gallery/services/sonora-home-mobile.webp",
          width: 1600,
          height: 800,
          alt: "Exemplo ilustrativo de Landing Page da Sonora, com apresentação dos fones Sonora One.",
        },
      },
      {
        id: "experiencia-interativa",
        title: "Experiência interativa",
        description: "Demonstração de cancelamento de ruído.",
        preview: {
          src: "/gallery/services/sonora-noise.webp",
          mobileSrc: "/gallery/services/sonora-noise-mobile.webp",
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
          mobileSrc: "/gallery/services/sonora-battery-mobile.webp",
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
          mobileSrc: "/gallery/services/sonora-conversion-mobile.webp",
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
    label: "A partir de",
    description:
      "Desenvolvimento de uma Landing Page com o escopo inicial apresentado.",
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
        "Sim. O escopo inicial inclui uma página responsiva, adaptada para celulares, tablets e computadores.",
    },
    {
      title: "Minha Landing Page poderá aparecer no Google?",
      description:
        "Sim. A página é desenvolvida com fundamentos técnicos de otimização para mecanismos de busca, facilitando sua descoberta pelo Google e outros buscadores. O posicionamento depende de diversos fatores e não pode ser garantido.",
    },
    {
      title: "Posso incluir formulários ou outras integrações?",
      description:
        "Sim, mediante orçamento personalizado. O escopo inicial inclui chamadas para ação direcionadas ao WhatsApp ou a outro destino definido na proposta; formulários, integrações e outras funcionalidades têm suas entregas e valores combinados antes da contratação.",
    },
    ...sharedQuestions,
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
export const portfoliosEditorial: ServiceEditorialContent = {
  headline: "Deixe seu trabalho",
  headlineAccent: "falar por você.",
  introduction:
    "Um Portfólio digital reúne seus projetos, apresenta sua trajetória e valoriza o que torna seu trabalho único, ajudando potenciais clientes a conhecer sua atuação e iniciar uma conversa.",
  audienceTitle: "Quando um Portfólio faz sentido",
  audienceTitleAccent: "para o seu trabalho?",
  audienceIntroduction:
    "Cada profissional tem uma maneira própria de criar e apresentar seu trabalho. Um Portfólio digital pode ser a solução ideal quando você deseja:",
  audience: [
    {
      title: "Reunir seus melhores trabalhos.",
      description:
        "Organizar uma seleção de projetos em um único endereço, facilitando o acesso de quem deseja conhecer sua produção.",
    },
    {
      title: "Valorizar sua identidade profissional.",
      description:
        "Apresentar seus trabalhos de uma forma coerente com sua linguagem, sua especialidade e o público que você deseja alcançar.",
    },
    {
      title: "Apresentar quem está por trás dos projetos.",
      description:
        "Compartilhar sua trajetória e sua forma de trabalhar, oferecendo contexto para além das imagens.",
    },
    {
      title: "Facilitar novas conversas.",
      description:
        "Disponibilizar informações de contato e links para suas redes sociais junto à apresentação dos seus trabalhos.",
    },
  ],
  benefitsTitle: "Mais do que mostrar projetos,",
  benefitsAccent: "revelar sua forma de trabalhar.",
  benefitsIntroduction:
    "A escolha dos trabalhos e a maneira como eles são apresentados ajudam a comunicar seu olhar, suas habilidades e suas áreas de atuação. Um Portfólio digital organiza essa apresentação para que potenciais clientes possam avaliar a afinidade entre o que procuram e o que você desenvolve.",
  benefit: {
    title: "Seu trabalho disponível para ser descoberto.",
    description:
      "Seu Portfólio permanece como um ponto de referência para sua apresentação profissional. Um endereço que você pode compartilhar em propostas, redes sociais e conversas, permitindo que outras pessoas conheçam seus projetos no momento mais conveniente para elas.",
  },
  demonstration: {
    url: "https://helena.amsaf.com.br",
    title: "Conheça um Portfólio",
    titleAccent: "na prática.",
    description:
      "Criamos Helena Duarte, uma fotógrafa fictícia de arquitetura, para demonstrar como um Portfólio pode transformar uma seleção de trabalhos em uma experiência que comunica identidade, competência e personalidade.",
    options: [
      {
        id: "selecao-trabalhos",
        title: "Seleção de trabalhos",
        description:
          "Uma visão inicial da produção e da linguagem visual da profissional.",
        preview: {
          src: "/gallery/services/helena-home.webp",
          mobileSrc: "/gallery/services/helena-home-mobile.webp",
          width: 1600,
          height: 800,
          alt: "Exemplo ilustrativo de Portfólio de Helena Duarte, com uma galeria de fotografia de arquitetura.",
        },
      },
      {
        id: "apresentacao-projeto",
        title: "Apresentação de um projeto",
        description:
          "Imagens e contexto para conhecer um trabalho com mais profundidade.",
        preview: {
          src: "/gallery/services/helena-project.webp",
          mobileSrc: "/gallery/services/helena-project-mobile.webp",
          width: 1600,
          height: 800,
          alt: "Apresentação de um projeto no Portfólio demonstrativo de Helena Duarte.",
        },
      },
      {
        id: "trajetoria-profissional",
        title: "Trajetória profissional",
        description: "A apresentação de quem está por trás das imagens.",
        preview: {
          src: "/gallery/services/helena-about.webp",
          mobileSrc: "/gallery/services/helena-about-mobile.webp",
          width: 1600,
          height: 800,
          alt: "Página sobre a trajetória profissional da fotógrafa fictícia Helena Duarte.",
        },
      },
      {
        id: "canais-contato",
        title: "Contato",
        description:
          "Um formulário em formato de carta para iniciar a conversa.",
        preview: {
          src: "/gallery/services/helena-contact.webp",
          mobileSrc: "/gallery/services/helena-contact-mobile.webp",
          width: 1600,
          height: 800,
          alt: "Página de contato do Portfólio demonstrativo de Helena Duarte, com formulário em formato de carta.",
        },
      },
    ],
  },
  scopeTitle: "Uma estrutura para apresentar",
  scopeTitleAccent: "o que você faz de melhor.",
  scopeConclusion: {
    text: "A estrutura do seu Portfólio considera os trabalhos que você deseja destacar e",
    accent: "a identidade que deseja comunicar.",
  },
  investment: {
    title: "Um investimento na apresentação",
    titleAccent: "do seu trabalho.",
    introduction:
      "Cada projeto considera sua área de atuação, os trabalhos selecionados e a maneira como você deseja se apresentar.",
    label: "A partir de",
    description:
      "Desenvolvimento de um Portfólio digital com o escopo inicial apresentado.",
    proposalNote:
      "O valor final é definido em uma proposta personalizada, considerando o escopo e as particularidades do projeto.",
    ctaLabel: "Solicitar proposta personalizada",
  },
  questions: [
    {
      title: "Para quais profissionais um Portfólio é indicado?",
      description:
        "Fotógrafos, designers, artistas, arquitetos e outros profissionais que precisam apresentar seus trabalhos. A organização do Portfólio considera a área de atuação e o material selecionado para o projeto.",
    },
    {
      title: "Qual é a diferença entre um Portfólio e um site institucional?",
      description:
        "O Portfólio coloca os trabalhos e a identidade profissional no centro da apresentação. Um site institucional apresenta uma empresa de forma mais ampla, com informações sobre sua atuação, serviços e canais de contato.",
    },
    {
      title: "Preciso apresentar todos os meus trabalhos?",
      description:
        "Não. Uma seleção pode ajudar a destacar os projetos mais relevantes para o tipo de trabalho que você deseja apresentar. A quantidade e a organização do material são definidas na proposta.",
    },
    {
      title: "O Portfólio funcionará em celulares e tablets?",
      description:
        "Sim. O escopo inicial inclui uma galeria responsiva, adaptada para apresentar seus trabalhos em celulares, tablets e computadores.",
    },
    {
      title: "Poderei adicionar novos trabalhos depois?",
      description:
        "Sim. Seu Portfólio pode acompanhar a evolução do seu trabalho. As formas de atualização são definidas de acordo com suas necessidades, podendo incluir atualizações pontuais ou uma solução personalizada de gerenciamento de conteúdo.",
    },
    {
      title: "Meu Portfólio poderá aparecer no Google?",
      description:
        "Sim. O Portfólio é desenvolvido com fundamentos técnicos de otimização para mecanismos de busca, facilitando a descoberta do seu trabalho pelo Google e outros buscadores. O posicionamento depende de diversos fatores e não pode ser garantido.",
    },
    {
      title: "Posso ter uma página para cada projeto?",
      description:
        "Sim, essa possibilidade pode ser avaliada na proposta. O escopo inicial inclui a página inicial, a galeria de trabalhos, a página sobre sua trajetória e a área de contato. Páginas individuais de projetos têm suas entregas e valores definidos separadamente.",
    },
    ...sharedQuestions,
    {
      title: "Qual é o prazo de desenvolvimento?",
      description:
        "O prazo é definido na proposta, conforme a organização dos trabalhos, o conteúdo e as necessidades do projeto.",
    },
    {
      title: "Como funciona a contratação e o pagamento?",
      description:
        "A conversa começa pelo WhatsApp. A proposta personalizada define escopo, prazo e valor final. O pagamento prevê 50% de entrada, com o saldo e possíveis parcelas negociados na proposta.",
    },
  ],
  closingTitle: "Vamos criar um espaço",
  closingAccent: "à altura do seu trabalho?",
  closingDescription:
    "Conte sobre sua atuação, os projetos que deseja apresentar e o público com quem quer se conectar. Essa conversa ajuda a definir o Portfólio adequado ao seu momento profissional.",
  seo: {
    title: "Portfólios para profissionais e projetos criativos | AMSAF",
    description:
      "Apresente seus trabalhos em um Portfólio digital com galeria responsiva, trajetória profissional e contato. Projetos a partir de R$ 1.090,00.",
  },
  contentGaps: [],
};
export const commercialWebsitesEditorial: ServiceEditorialContent = {
  headline: "Amplie suas",
  headlineAccent: "oportunidades",
  headlineSuffix: "de negócio.",
  introduction:
    "Um Site Comercial reúne seus produtos, serviços e informações de atendimento em um endereço próprio, ajudando potenciais clientes a descobrir seu negócio, conhecer sua oferta e entrar em contato ou planejar uma visita.",
  audienceTitle: "Quando um Site Comercial faz sentido",
  audienceTitleAccent: "para o seu negócio?",
  audienceIntroduction:
    "Cada negócio tem sua própria rotina de atendimento. Um Site Comercial pode ser a solução ideal quando você deseja:",
  audience: [
    {
      title: "Apresentar seus produtos e serviços.",
      description:
        "Organizar sua oferta em um catálogo ou cardápio digital, com categorias que facilitem a consulta.",
    },
    {
      title: "Ajudar novos clientes a encontrar seu negócio.",
      description:
        "Reunir informações claras sobre o que você oferece, onde atende e como entrar em contato.",
    },
    {
      title: "Facilitar contatos e visitas.",
      description:
        "Disponibilizar localização, horários de funcionamento e acesso ao WhatsApp para quem deseja tirar dúvidas, consultar um produto ou planejar uma visita.",
    },
    {
      title: "Complementar suas redes sociais.",
      description:
        "Ter um endereço próprio para compartilhar nas suas divulgações, mantendo as informações comerciais reunidas além das publicações do dia a dia.",
    },
  ],
  benefitsTitle: "Seu negócio presente.",
  benefitsAccent: "Novas possibilidades de ser encontrado.",
  benefitsIntroduction:
    "As redes sociais ajudam a divulgar novidades e manter conversas com seu público. Um Site Comercial complementa essa presença, oferecendo um endereço próprio para apresentar produtos, serviços e informações que o cliente precisa consultar antes de entrar em contato.",
  benefit: {
    title: "Informações disponíveis, mesmo fora do horário de atendimento.",
    description:
      "Mesmo quando seu estabelecimento está fechado, potenciais clientes podem descobrir seu negócio, conhecer seus produtos e planejar uma visita. Seu site funciona como um canal permanente de divulgação, ampliando as possibilidades de descoberta para além das redes sociais.",
  },
  demonstration: {
    url: "https://grao.amsaf.com.br",
    title: "Conheça um Site Comercial",
    titleAccent: "na prática.",
    description:
      "Criamos a Grão & Afeto, uma cafeteria brasileira fictícia de cafés especiais, para demonstrar como um Site Comercial pode apresentar produtos, transmitir a personalidade de um negócio e facilitar o contato e a visita de novos clientes.",
    options: [
      {
        id: "apresentacao-negocio",
        title: "Apresentação do negócio",
        description:
          "Uma introdução à cafeteria, à sua identidade e ao que ela oferece.",
        preview: {
          src: "/gallery/services/grao-home.webp",
          mobileSrc: "/gallery/services/grao-home-mobile.webp",
          width: 1600,
          height: 800,
          alt: "Página inicial do site demonstrativo da Grão & Afeto, com uma xícara de café e acessos ao cardápio e à visita.",
        },
      },
      {
        id: "cardapio-categorias",
        title: "Cardápio e categorias",
        description:
          "Produtos organizados para facilitar a descoberta e a consulta.",
        preview: {
          src: "/gallery/services/grao-menu.webp",
          mobileSrc: "/gallery/services/grao-menu-mobile.webp",
          width: 1600,
          height: 800,
          alt: "Cardápio e categorias da cafeteria fictícia Grão & Afeto.",
        },
      },
      {
        id: "ambiente-experiencia",
        title: "Ambiente e experiência",
        description: "Uma apresentação do espaço e da proposta da cafeteria.",
        preview: {
          src: "/gallery/services/grao-about.webp",
          mobileSrc: "/gallery/services/grao-about-mobile.webp",
          width: 1600,
          height: 800,
          alt: "Apresentação do ambiente e da experiência da cafeteria fictícia Grão & Afeto.",
        },
      },
      {
        id: "contato-visita",
        title: "Contato e visita",
        description:
          "Horários de funcionamento e caminhos para chegar ou conversar com o negócio.",
        preview: {
          src: "/gallery/services/grao-visit.webp",
          mobileSrc: "/gallery/services/grao-visit-mobile.webp",
          width: 1600,
          height: 800,
          alt: "Página de visita do site demonstrativo da Grão & Afeto, com horários por dia da semana e acessos para chegar e conversar.",
        },
      },
    ],
  },
  scopeTitle: "Uma estrutura para apresentar sua oferta",
  scopeTitleAccent: "e aproximar seus clientes.",
  scopeConclusion: {
    text: "A estrutura do seu Site Comercial considera o que você oferece, como atende e",
    accent: "o que seus clientes precisam encontrar.",
  },
  investment: {
    title: "Um investimento na presença digital",
    titleAccent: "do seu negócio.",
    introduction:
      "Cada projeto considera sua oferta, a organização das categorias e as informações necessárias para aproximar seu negócio dos clientes.",
    label: "A partir de",
    description:
      "Desenvolvimento de um Site Comercial com o escopo inicial apresentado.",
    proposalNote:
      "O valor final é definido em uma proposta personalizada, considerando o escopo e as particularidades do projeto.",
    ctaLabel: "Solicitar proposta personalizada",
  },
  questions: [
    {
      title: "Para quais negócios um Site Comercial é indicado?",
      description:
        "Para negócios que desejam apresentar produtos ou serviços, disponibilizar informações comerciais e receber consultas ou pedidos pelo WhatsApp. Pode atender cafeterias, restaurantes, lojas, prestadores de serviços e outros estabelecimentos, conforme o escopo definido na proposta.",
    },
    {
      title:
        "Qual é a diferença entre um Site Comercial, uma Landing Page e um site institucional?",
      description:
        "O Site Comercial organiza a oferta e as informações de atendimento de um negócio, com catálogo ou cardápio e categorias. Uma Landing Page concentra a comunicação de uma oferta ou campanha em uma ação específica. Um site institucional apresenta a empresa de forma mais ampla, com foco em sua identidade, trajetória e atuação.",
    },
    {
      title: "Qual é a diferença entre um Site Comercial e um e-commerce?",
      description:
        "Um Site Comercial apresenta os produtos, serviços e informações de um negócio, facilitando consultas e pedidos por canais como o WhatsApp. Já um e-commerce permite que o cliente realize compras diretamente pelo site, com recursos como carrinho, checkout e pagamentos online. No Site Comercial, o pedido chega como mensagem no WhatsApp e a venda é concluída no atendimento.\n\nEnquanto o Site Comercial aproxima o cliente do negócio e facilita o atendimento, o e-commerce oferece uma estrutura para realizar vendas diretamente pela internet.",
    },
    {
      title: "Meu negócio precisa ter um endereço físico?",
      description:
        "Não. O site também pode apresentar serviços e áreas de atendimento. Quando existe um estabelecimento físico, localização e horários ajudam o visitante a planejar sua visita.",
    },
    {
      title: "O site substitui minhas redes sociais e meu WhatsApp?",
      description:
        "Não. Ele complementa esses canais com um endereço próprio para reunir sua oferta e suas informações comerciais. As redes sociais podem direcionar visitantes ao site, e o WhatsApp continua como caminho para o atendimento.",
    },
    {
      title: "Meu Site Comercial poderá aparecer no Google?",
      description:
        "Sim. O site é desenvolvido com fundamentos técnicos de otimização para mecanismos de busca, facilitando sua descoberta pelo Google e outros buscadores. O posicionamento depende de diversos fatores e não pode ser garantido.",
    },
    {
      title: "Como um Site Comercial pode ajudar a atrair novos clientes?",
      description:
        "Ao disponibilizar seus produtos, serviços e informações comerciais em um endereço próprio, seu negócio ganha mais possibilidades de ser descoberto e conhecido. Os resultados também dependem da sua oferta, da divulgação e da experiência de atendimento.",
    },
    {
      title: "O site funcionará em celulares e tablets?",
      description:
        "Sim. A implementação responsiva adapta a apresentação do catálogo, das categorias e das informações comerciais para celulares, tablets e computadores.",
    },
    {
      title: "Poderei atualizar produtos, preços e horários depois?",
      description:
        "Sim. Seu site pode acompanhar as mudanças do seu negócio. As formas de atualização são definidas conforme suas necessidades, podendo incluir atualizações pontuais ou uma solução personalizada de gerenciamento de conteúdo. O gerenciamento de catálogo não faz parte do escopo inicial.",
    },
    {
      title: "Quais funcionalidades não fazem parte do escopo inicial?",
      description:
        "Gerenciamento de catálogo, controle de estoque, sistemas de pedidos e integrações externas não fazem parte do escopo inicial e podem ser avaliados em um orçamento personalizado. O Site Comercial não possui checkout ou processamento de pagamentos integrado. As consultas e os pedidos são encaminhados para o seu WhatsApp.",
    },
    ...sharedQuestions,
    {
      title: "Qual é o prazo de desenvolvimento?",
      description:
        "O prazo é definido na proposta, conforme a organização das categorias, o conteúdo e as necessidades do projeto.",
    },
    {
      title: "Como funciona a contratação e o pagamento?",
      description:
        "A conversa começa pelo WhatsApp. A proposta personalizada define escopo, prazo e valor final. O pagamento prevê 50% de entrada, com o saldo e possíveis parcelas negociados na proposta.",
    },
  ],
  closingTitle: "Vamos ampliar a presença digital",
  closingAccent: "do seu negócio?",
  closingDescription:
    "Conte o que você oferece, como atende seus clientes e quais informações deseja apresentar. Essa conversa ajuda a definir o Site Comercial adequado à sua rotina.",
  seo: {
    title: "Sites Comerciais para produtos, serviços e negócios locais | AMSAF",
    description:
      "Apresente produtos, serviços, localização e horários em um Site Comercial responsivo, com contato pelo WhatsApp e SEO básico. Projetos a partir de R$ 1.990,00.",
  },
  contentGaps: [],
};

export const serviceEditorialByRoute: Record<
  ServiceRoute,
  ServiceEditorialContent
> = {
  [servicePaths.landingPages]: landingPagesEditorial,
  [servicePaths.portfolios]: portfoliosEditorial,
  [servicePaths.commercialWebsites]: commercialWebsitesEditorial,
  [servicePaths.institutionalWebsites]: institutionalServiceEditorial,
};
