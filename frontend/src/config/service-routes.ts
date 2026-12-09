export const servicePaths = {
  landingPages: "/servicos/landing-pages",
  portfolios: "/servicos/portfolios",
  commercialWebsites: "/servicos/sites-comerciais",
  institutionalWebsites: "/servicos/sites-institucionais",
} as const;

export type ServiceRoute = (typeof servicePaths)[keyof typeof servicePaths];

export const legacyServiceRedirects = [
  {
    source: "/landing-pages",
    destination: servicePaths.landingPages,
    permanent: true,
  },
  {
    source: "/portfolios",
    destination: servicePaths.portfolios,
    permanent: true,
  },
  {
    source: "/comerciais",
    destination: servicePaths.commercialWebsites,
    permanent: true,
  },
  {
    source: "/institucionais",
    destination: servicePaths.institutionalWebsites,
    permanent: true,
  },
];
