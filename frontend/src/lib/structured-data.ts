import { commercialContact } from "@/config/contact";
import { professionalProfile } from "@/config/professional-profile";
import { projectDetailPath, type ProjectContent } from "@/config/projects";
import type { ServiceEditorialContent } from "@/config/service-editorial";
import { servicesOverviewHref } from "@/config/service-routes";
import { services, type ServiceContent } from "@/config/services";
import { siteContent } from "@/config/site";
import { absoluteUrl } from "./site-metadata";

// Only facts already published on the site. No address, hours, registration or
// reviews are published, so AMSAF is an Organization and not a LocalBusiness.
// URL fields stay undefined, and are dropped from the JSON, until the official
// domain is configured.

// Regional priority first. Nationwide coverage is online only, as stated by the
// contact point and service channel; it does not imply presence elsewhere.
const brazil = { "@type": "Country", name: "Brasil" };
const areaServed = [
  { "@type": "City", name: "Recife" },
  { "@type": "AdministrativeArea", name: "Região Metropolitana do Recife" },
  brazil,
];

function organization() {
  return {
    "@type": "Organization",
    "@id": absoluteUrl("/#amsaf"),
    name: siteContent.name,
    url: absoluteUrl("/"),
    logo: absoluteUrl("/icon.png"),
    description: siteContent.description,
    founder: { "@type": "Person", name: professionalProfile.name },
    areaServed,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      url: commercialContact.href,
      areaServed: brazil,
      availableLanguage: "pt-BR",
    },
  };
}

function breadcrumbs(trail: readonly { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map(({ name, path }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: absoluteUrl(path),
    })),
  };
}

function serviceNode(service: ServiceContent) {
  return {
    "@type": "Service",
    name: service.label,
    serviceType: "Desenvolvimento de sites",
    description: service.summary,
    url: absoluteUrl(service.route),
  };
}

export function buildHomeStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        ...organization(),
        makesOffer: services.map((service) => ({
          "@type": "Offer",
          itemOffered: serviceNode(service),
        })),
      },
      {
        "@type": "WebSite",
        name: siteContent.name,
        url: absoluteUrl("/"),
        inLanguage: "pt-BR",
      },
    ],
  };
}

export function buildServiceStructuredData(
  service: ServiceContent,
  { questions }: Pick<ServiceEditorialContent, "questions">,
) {
  const trail = [
    { name: "Início", path: "/" },
    { name: "Serviços", path: servicesOverviewHref },
    { name: service.label, path: service.route },
  ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        ...serviceNode(service),
        provider: organization(),
        areaServed,
        availableChannel: {
          "@type": "ServiceChannel",
          name: "Atendimento online em todo o Brasil",
          serviceUrl: commercialContact.href,
        },
      },
      breadcrumbs(trail),
      {
        "@type": "FAQPage",
        mainEntity: questions.map(({ title, description }) => ({
          "@type": "Question",
          name: title,
          acceptedAnswer: { "@type": "Answer", text: description },
        })),
      },
    ],
  };
}

// The client's own site is the work; only facts shown on the project page.
export function buildProjectStructuredData(project: ProjectContent) {
  const path = projectDetailPath(project.slug);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        name: project.title,
        description: project.description,
        genre: project.category,
        url: absoluteUrl(path),
        image: absoluteUrl(project.image.src),
        inLanguage: "pt-BR",
        creator: organization(),
        workExample: {
          "@type": "WebSite",
          name: project.title,
          url: project.url,
        },
      },
      breadcrumbs([
        { name: "Início", path: "/" },
        { name: "Projetos", path: "/#trabalhos" },
        { name: project.title, path },
      ]),
    ],
  };
}
