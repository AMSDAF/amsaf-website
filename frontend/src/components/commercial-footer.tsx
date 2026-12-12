import Link from "next/link";
import type { ReactNode } from "react";
import type { LinkContent } from "@/types/content";
import { commercialContact, socialProfiles } from "@/config/contact";
import { services } from "@/config/services";
import { siteContent } from "@/config/site";
import { CopyrightYear } from "./copyright-year";
import { SiteWordmark } from "./site-header";

type FooterLink = LinkContent & { icon?: ReactNode };

const brandIcon = "size-4 shrink-0";

/* Monochrome brand marks, drawn in the link's own colour. */
const linkedinIcon = (
  <svg
    aria-hidden="true"
    focusable="false"
    className={brandIcon}
    viewBox="0 0 24 24"
    fill="currentColor"
    fillRule="evenodd"
  >
    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
  </svg>
);

const instagramIcon = (
  <svg
    aria-hidden="true"
    focusable="false"
    className={brandIcon}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <rect x="2" y="2" width="20" height="20" rx="5.5" />
    <circle cx="12" cy="12" r="4.25" />
    <circle cx="17.6" cy="6.4" r="0.6" fill="currentColor" />
  </svg>
);

const columns: { id: string; title: string; links: readonly FooterLink[] }[] = [
  {
    id: "servicos",
    title: "Serviços",
    links: services.map(({ route, label }) => ({ href: route, label })),
  },
  {
    id: "navegacao",
    title: "Navegação",
    links: [
      { href: "/#trabalhos", label: "Trabalhos" },
      { href: "/#como-funciona", label: "Como funciona" },
      { href: "/#sobre", label: "Sobre" },
      { href: "/portfolio", label: "Portfólio profissional" },
    ],
  },
  {
    id: "contato",
    title: "Contato",
    links: [
      { href: commercialContact.href, label: "WhatsApp" },
      { href: "/contato", label: "Como iniciar a conversa" },
      { ...socialProfiles.linkedin, icon: linkedinIcon },
      { ...socialProfiles.instagram, icon: instagramIcon },
    ],
  },
];

const footerLink =
  "inline-flex min-h-11 items-center rounded-control text-body-sm text-content-muted underline-offset-4 transition-colors duration-150 ease-[ease] hover:text-content hover:underline active:text-content lg:min-h-9";

/* The commercial footer: the brand statement, then services, navigation and
   contact. Two columns of links below 48rem, three beside each other below
   the brand until 64rem, four in one row from there. */
export function CommercialFooter({ brand }: { brand: LinkContent }) {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="site-container pt-12 pb-8 lg:pt-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-[minmax(0,2fr)_repeat(3,minmax(0,1fr))] lg:gap-x-8">
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <SiteWordmark brand={brand} />
            <p className="mt-3 max-w-[44ch] text-body-sm text-content-muted">
              {siteContent.description}
            </p>
          </div>
          {columns.map(({ id, title, links }) => (
            <nav
              aria-labelledby={`rodape-${id}`}
              className={
                id === "contato" ? "col-span-2 md:col-span-1" : undefined
              }
              key={id}
            >
              <h2
                className="font-mono text-label text-content-subtle"
                id={`rodape-${id}`}
              >
                {title}
              </h2>
              <ul className="mt-3">
                {links.map(({ href, label, external, icon }) => (
                  <li key={href}>
                    {external ? (
                      <a
                        className={`${footerLink} gap-2`}
                        href={href}
                        rel="noopener noreferrer"
                        target="_blank"
                      >
                        {icon}
                        {label}
                        <span className="sr-only"> (abre em nova aba)</span>
                      </a>
                    ) : (
                      <Link className={footerLink} href={href}>
                        {label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-border pt-6">
          <p className="text-body-sm text-content-subtle">
            © <CopyrightYear buildYear={new Date().getFullYear()} /> AMSAF
          </p>
          <a className={`${footerLink} gap-2`} href="#main-content">
            Voltar ao topo
            <svg
              aria-hidden="true"
              focusable="false"
              className="size-4 shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 19V5m-6 6 6-6 6 6" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
