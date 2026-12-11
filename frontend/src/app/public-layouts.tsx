import type { ReactNode } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteShell } from "@/components/site-shell";
import { commercialContact } from "@/config/contact";
import { servicesOverviewHref } from "@/config/service-routes";
import { services as catalog } from "@/config/services";
import { siteContent } from "@/config/site";

const commercialBrand = { href: "/", label: "AMSAF" };
const professionalBrand = {
  href: "/portfolio",
  label: "amsaf — Portfólio profissional",
};
const services = { href: servicesOverviewHref, label: "Serviços" };
const work = { href: "/#trabalhos", label: "Trabalhos" };
const portfolio = { href: "/portfolio", label: "Portfólio profissional" };
const returnToServices = { href: services.href, label: "Voltar aos serviços" };
const returnToProjects = {
  href: "/portfolio#projetos",
  label: "Voltar aos projetos",
};

const commercialHeader = {
  brand: commercialBrand,
  headerLinks: [
    services,
    work,
    { href: "/#como-funciona", label: "Como funciona" },
    { href: "/#sobre", label: "Sobre" },
    portfolio,
  ],
  headerAction: {
    ...commercialContact,
    hrefByPath: Object.fromEntries(
      catalog.map(({ route, contact }) => [route, contact.href]),
    ),
  },
};

export function CommercialHeader() {
  return <SiteHeader {...commercialHeader} />;
}

export function CommercialLayout({
  children,
  headerContent,
}: {
  children: ReactNode;
  headerContent?: ReactNode;
}) {
  return (
    <SiteShell
      {...commercialHeader}
      headerContent={headerContent}
      footerStatement={siteContent.description}
      footerLinks={[services, work, portfolio]}
    >
      {children}
    </SiteShell>
  );
}

export function ServiceLayout({
  children,
  headerContent,
}: {
  children: ReactNode;
  headerContent?: ReactNode;
}) {
  return (
    <SiteShell
      brand={commercialBrand}
      returnLink={returnToServices}
      headerContent={headerContent}
      footerStatement={siteContent.description}
      footerLinks={[portfolio]}
    >
      {children}
    </SiteShell>
  );
}

export function PortfolioLayout({ children }: { children: ReactNode }) {
  return (
    <SiteShell
      brand={professionalBrand}
      headerLinks={[
        { href: "#habilidades", label: "Habilidades" },
        { href: "#experiencia", label: "Experiência e formação" },
        { href: "#projetos", label: "Projetos" },
        returnToServices,
      ]}
      footerLinks={[returnToServices]}
    >
      {children}
    </SiteShell>
  );
}

export function ProjectLayout({ children }: { children: ReactNode }) {
  return (
    <SiteShell
      brand={professionalBrand}
      returnLink={returnToProjects}
      footerLinks={[returnToProjects]}
    >
      {children}
    </SiteShell>
  );
}
