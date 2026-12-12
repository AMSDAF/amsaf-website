import type { ReactNode } from "react";
import Link from "next/link";
import type { LinkContent } from "@/types/content";
import { SiteHeader, SiteWordmark, type SiteHeaderProps } from "./site-header";

type SiteShellProps = SiteHeaderProps & {
  footerLinks?: readonly LinkContent[];
  footerStatement?: string;
  /** Replaces the default footer, as the commercial footer does. */
  footerContent?: ReactNode;
  headerContent?: ReactNode;
  children: ReactNode;
};

function FooterNavigation({ links }: { links: readonly LinkContent[] }) {
  return (
    <nav aria-label="Navegação do rodapé">
      <ul className="flex flex-wrap gap-x-5 gap-y-2 text-nav text-content-muted md:justify-end">
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link
              className="inline-flex min-h-6 items-center rounded-control underline-offset-4 transition-colors duration-150 ease-[ease] hover:text-content hover:underline active:text-content active:underline"
              href={href}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function SiteShell({
  footerLinks = [],
  footerStatement,
  footerContent,
  headerContent,
  children,
  ...header
}: SiteShellProps) {
  return (
    <div className="flex min-h-screen flex-col">
      {headerContent ?? <SiteHeader {...header} />}

      {/* The scroll margin keeps "Voltar ao topo" and the skip link clear of
          sticky headers. */}
      <main
        className="flex-1 scroll-mt-16 lg:scroll-mt-[4.5rem]"
        id="main-content"
        tabIndex={-1}
      >
        {children}
      </main>

      {footerContent ?? (
        <footer className="border-t border-border bg-surface">
          <div className="site-container flex flex-col items-start gap-4 py-8 md:flex-row md:items-center md:justify-between">
            <div>
              <SiteWordmark brand={header.brand} />
              {footerStatement ? (
                <p className="mt-2 max-w-[46ch] text-body-sm text-content-muted">
                  {footerStatement}
                </p>
              ) : null}
            </div>
            <FooterNavigation links={footerLinks} />
          </div>
        </footer>
      )}
    </div>
  );
}
