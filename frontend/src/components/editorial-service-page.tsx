import Link from "next/link";
import type { ReactNode } from "react";
import { ActionLink } from "@/components/action-link";
import { ServiceHeroMotion } from "@/components/service-hero-motion";
import { IdentificationMotion } from "@/components/identification-motion";
import { DemonstrationMotion } from "@/components/demonstration-motion";
import { ScopeMotion } from "@/components/scope-motion";
import { InvestmentMotion } from "@/components/investment-motion";
import { FaqMotion } from "@/components/faq-motion";
import { ClosingMotion } from "@/components/closing-motion";
import { BenefitsMotion } from "@/components/benefits-motion";
import { ServiceDemonstration } from "@/components/service-demonstration";
import { ServiceFaq } from "@/components/service-faq";
import type { EditorialServicePageProps } from "@/config/service-editorial";
import { serviceProposalNote, services } from "@/config/services";
import { formatBrl } from "@/lib/format-brl";
import "./editorial-service-page.css";

function EditorialSection({
  id,
  title,
  introduction,
  className,
  motion = false,
  children,
}: {
  id: string;
  title: ReactNode;
  introduction?: string;
  className?: string;
  motion?: boolean | "scope" | "investment" | "faq";
  children: ReactNode;
}) {
  const Section =
    motion === "faq"
      ? FaqMotion
      : motion === "investment"
        ? InvestmentMotion
        : motion === "scope"
          ? ScopeMotion
          : motion
            ? IdentificationMotion
            : "section";
  return (
    <Section
      id={id}
      aria-labelledby={`${id}-title`}
      className={["service-editorial-section", className]
        .filter(Boolean)
        .join(" ")}
    >
      <div className={`site-container service-editorial-split`}>
        <div>
          <h2 id={`${id}-title`} className="service-editorial-heading">
            {title}
          </h2>
          {introduction && (
            <p className="service-editorial-description">{introduction}</p>
          )}
        </div>
        <div className="service-editorial-sectionBody">{children}</div>
      </div>
    </Section>
  );
}

export function EditorialServicePage({
  service,
  editorial,
}: EditorialServicePageProps) {
  return (
    <div className="service-editorial-page">
      <div className="site-container">
        <ServiceHeroMotion>
          <div className="service-editorial-heroTop">
            <nav
              aria-label="Caminho da página"
              className="service-editorial-breadcrumb"
            >
              <ol role="list">
                <li>
                  <Link href="/">Início</Link>
                </li>
                <li>
                  <Link href="/#servicos">Serviços</Link>
                </li>
                <li aria-current="page">{service.label}</li>
              </ol>
            </nav>
            <p className="service-editorial-serviceLabel">{service.label}</p>
          </div>
          <h1 id="service-title" className="service-editorial-heroTitle">
            {editorial.headline} <span>{editorial.headlineAccent}</span>
          </h1>
          <div className="service-editorial-heroBottom">
            <div>
              <p className="service-editorial-lede">{editorial.introduction}</p>
              <div className="service-editorial-actions">
                <ActionLink
                  href="#para-quem"
                  label="Explore as possibilidades"
                  variant="accent-primary"
                />
                <ActionLink
                  href={service.contact.href}
                  label="Converse sobre seu projeto"
                  variant="secondary"
                />
              </div>
            </div>
          </div>
        </ServiceHeroMotion>
      </div>

      <EditorialSection
        id="para-quem"
        motion
        className="service-editorial-identification"
        title={
          <>
            {editorial.audienceTitle}{" "}
            <span>{editorial.audienceTitleAccent}</span>
          </>
        }
        introduction={editorial.audienceIntroduction}
      >
        <ul className="service-editorial-rows" role="list">
          {editorial.audience.map((item, index) => (
            <li key={item.title} className="service-editorial-audienceRow">
              <span
                className="service-editorial-audienceNumber"
                aria-hidden="true"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </li>
          ))}
        </ul>
      </EditorialSection>

      <BenefitsMotion
        id="beneficios"
        aria-labelledby="beneficios-title"
        className={`service-editorial-section service-editorial-benefits`}
      >
        <div className="site-container">
          <h2 id="beneficios-title" className="service-editorial-benefitsTitle">
            {editorial.benefitsTitle} <span>{editorial.benefitsAccent}</span>
          </h2>
          <div className="service-editorial-equalSplit">
            <p className="service-editorial-lede">
              {editorial.benefitsIntroduction}
            </p>
            <div className="service-editorial-benefitDetail">
              <h3>{editorial.benefit.title}</h3>
              <p>{editorial.benefit.description}</p>
              <div className="service-editorial-day" aria-hidden="true">
                <div>
                  <span className="service-editorial-dayFill" />
                </div>
                <span>00:00</span>
                <span>06:00</span>
                <span>12:00</span>
                <span>18:00</span>
                <span>23:59</span>
              </div>
            </div>
          </div>
        </div>
      </BenefitsMotion>

      <DemonstrationMotion
        id="demonstracao"
        aria-labelledby="demonstracao-title"
        className="service-editorial-section service-editorial-demonstration"
      >
        <div className="site-container">
          <div className="service-editorial-demoHeader">
            <h2 id="demonstracao-title" className="service-editorial-heading">
              {editorial.demonstration.title}{" "}
              <span>{editorial.demonstration.titleAccent}</span>
            </h2>
            <p className="service-editorial-description">
              {editorial.demonstration.description}
            </p>
          </div>
          <ServiceDemonstration
            options={editorial.demonstration.options}
            url={editorial.demonstration.url}
          />
        </div>
      </DemonstrationMotion>

      <EditorialSection
        id="escopo"
        motion="scope"
        className="service-editorial-scope"
        title={
          <>
            {editorial.scopeTitle} <span>{editorial.scopeTitleAccent}</span>
          </>
        }
        introduction={service.summary}
      >
        <div className="service-editorial-scopeColumns">
          <span
            className="service-editorial-scopeRule service-editorial-scopeRuleUpper"
            aria-hidden="true"
          />
          <div className="service-editorial-scopeBlock">
            <h3>O que está incluído</h3>
            <ul className="service-editorial-scopeList" role="list">
              {service.baseScope.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {service.scopeNote && <p>{service.scopeNote}</p>}
          </div>
          <div className="service-editorial-scopeBlock">
            <h3>Além do essencial</h3>
            <span
              className="service-editorial-scopeDivider"
              aria-hidden="true"
            />
            <p>{serviceProposalNote}</p>
            <p>
              Novas páginas, funcionalidades e reformulações são avaliadas e
              orçadas separadamente.
            </p>
          </div>
          <span
            className="service-editorial-scopeRule service-editorial-scopeRuleLower"
            aria-hidden="true"
          />
        </div>
        <p className="service-editorial-scopeConclusion">
          A estrutura do seu site é definida de acordo com o que sua empresa
          precisa comunicar, <span>hoje e no futuro.</span>
        </p>
      </EditorialSection>

      <EditorialSection
        id="investimento"
        motion="investment"
        className="service-editorial-investment"
        title={
          <>
            {editorial.investment.title}{" "}
            <span>{editorial.investment.titleAccent}</span>
          </>
        }
        introduction={editorial.investment.introduction}
      >
        <div className="service-editorial-investmentPresentation">
          <span
            className="service-editorial-investmentRule service-editorial-investmentRuleUpper"
            aria-hidden="true"
          />
          <div className="service-editorial-investmentValue">
            <p className="service-editorial-priceLabel">
              {editorial.investment.label}
            </p>
            <p className="service-editorial-price">
              {formatBrl(service.startingPriceInCentavos)}
            </p>
            <p className="service-editorial-investmentDescription">
              {editorial.investment.description}
            </p>
          </div>
          <div className="service-editorial-priceNote">
            <span
              className="service-editorial-investmentRule service-editorial-investmentRuleMiddle"
              aria-hidden="true"
            />
            <p>{editorial.investment.proposalNote}</p>
          </div>
          <ActionLink
            href={service.contact.href}
            label={editorial.investment.ctaLabel}
            variant="contact"
          />
          <span
            className="service-editorial-investmentRule service-editorial-investmentRuleLower"
            aria-hidden="true"
          />
        </div>
      </EditorialSection>

      <EditorialSection
        id="duvidas"
        motion="faq"
        className="service-editorial-faq"
        title={
          <>
            Perguntas <span>frequentes.</span>
          </>
        }
        introduction="Esclareça as principais dúvidas antes de conversar sobre seu projeto."
      >
        <ServiceFaq questions={editorial.questions} />
      </EditorialSection>

      <ClosingMotion
        className="service-editorial-section service-editorial-closing"
        aria-labelledby="service-contact-title"
      >
        <div className="site-container">
          <h2
            id="service-contact-title"
            className="service-editorial-closingTitle"
          >
            {editorial.closingTitle} <span>{editorial.closingAccent}</span>
          </h2>
          <div className="service-editorial-closingCopy">
            <p>
              Conte sobre sua empresa, seus objetivos e o que deseja construir.
              A conversa é o primeiro passo para definir a solução que
              representa seu negócio.
            </p>
            <ActionLink {...service.contact} variant="contact" />
          </div>
        </div>
      </ClosingMotion>

      <section
        className="service-editorial-section"
        aria-labelledby="other-services-title"
      >
        <div className="site-container">
          <div className="service-editorial-equalSplit">
            <h2 id="other-services-title" className="service-editorial-heading">
              Encontre a solução ideal para o seu negócio.
            </h2>
            <p className="service-editorial-description">
              Explore outras possibilidades de desenvolvimento de acordo com
              seus objetivos.
            </p>
          </div>
          <ul className="service-editorial-otherServices" role="list">
            {services
              .filter(({ route }) => route !== service.route)
              .map((item) => (
                <li key={item.route}>
                  <Link href={item.route}>
                    <h3>{item.label}</h3>
                    <p>{item.summary}</p>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <path d="M5 12h14m-6-6 6 6-6 6" />
                    </svg>
                  </Link>
                </li>
              ))}
          </ul>
          <Link href="/#servicos" className="service-editorial-allServices">
            Conheça todas as soluções <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
