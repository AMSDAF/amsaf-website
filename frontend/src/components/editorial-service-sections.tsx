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
import { servicesOverviewHref } from "@/config/service-routes";
import {
  commonServiceScope,
  serviceContentNote,
  serviceDemonstrationNote,
  serviceExternalCostsNote,
  serviceScopeNote,
} from "@/config/services";
import { formatBrl } from "@/lib/format-brl";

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

export function ServiceHeroSection({
  service,
  editorial,
}: EditorialServicePageProps) {
  return (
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
                <Link href={servicesOverviewHref}>Serviços</Link>
              </li>
              <li aria-current="page">{service.label}</li>
            </ol>
          </nav>
          <p className="service-editorial-serviceLabel">{service.label}</p>
        </div>
        <h1 id="service-title" className="service-editorial-heroTitle">
          {editorial.headline} <span>{editorial.headlineAccent}</span>
          {editorial.headlineSuffix && <> {editorial.headlineSuffix}</>}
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
  );
}

export function ServiceIdentificationSection({
  editorial,
}: Pick<EditorialServicePageProps, "editorial">) {
  return (
    <EditorialSection
      id="para-quem"
      motion
      className="service-editorial-identification"
      title={
        <>
          {editorial.audienceTitle} <span>{editorial.audienceTitleAccent}</span>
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
  );
}

export function ServiceBenefitsSection({
  editorial,
}: Pick<EditorialServicePageProps, "editorial">) {
  return (
    <BenefitsMotion
      id="beneficios"
      aria-labelledby="beneficios-title"
      className={`service-editorial-section service-editorial-benefits`}
    >
      <div className="site-container">
        <h2 id="beneficios-title" className="service-editorial-benefitsTitle">
          {editorial.benefitsTitle} <span>{editorial.benefitsAccent}</span>
          {editorial.benefitsSuffix && <> {editorial.benefitsSuffix}</>}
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
  );
}

export function ServiceDemonstrationSection({
  editorial,
}: Pick<EditorialServicePageProps, "editorial">) {
  return (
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
          note={serviceDemonstrationNote}
        />
      </div>
    </DemonstrationMotion>
  );
}

export function ServiceScopeSection({
  service,
  editorial,
}: EditorialServicePageProps) {
  return (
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
          <div>
            <h3>O que está incluído</h3>
            <ul className="service-editorial-scopeList" role="list">
              {service.baseScope.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Em todo projeto AMSAF</h3>
            <ul className="service-editorial-scopeList" role="list">
              {commonServiceScope.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="service-editorial-scopeNote">
              {serviceExternalCostsNote}
            </p>
          </div>
        </div>
        <div className="service-editorial-scopeBlock">
          <span className="service-editorial-scopeDivider" aria-hidden="true" />
          <div>
            <h3>Além do essencial</h3>
            <p>{serviceScopeNote}</p>
            <h4>Sob orçamento personalizado</h4>
            <ul className="service-editorial-scopeList" role="list">
              {service.customScope.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>{serviceContentNote.title}</h3>
            <p>{serviceContentNote.description}</p>
            <p className="service-editorial-scopeNote">
              {serviceContentNote.boundary}
            </p>
          </div>
        </div>
        <span
          className="service-editorial-scopeRule service-editorial-scopeRuleLower"
          aria-hidden="true"
        />
      </div>
      <p className="service-editorial-scopeConclusion">
        {editorial.scopeConclusion.text}{" "}
        <span>{editorial.scopeConclusion.accent}</span>
      </p>
    </EditorialSection>
  );
}

export function ServiceInvestmentSection({
  service,
  editorial,
}: EditorialServicePageProps) {
  return (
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
          href={service.proposalContact.href}
          label={editorial.investment.ctaLabel}
          variant="contact"
        />
        <span
          className="service-editorial-investmentRule service-editorial-investmentRuleLower"
          aria-hidden="true"
        />
      </div>
    </EditorialSection>
  );
}

export function ServiceFaqSection({
  editorial,
}: Pick<EditorialServicePageProps, "editorial">) {
  return (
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
  );
}

export function ServiceClosingSection({
  service,
  editorial,
}: EditorialServicePageProps) {
  return (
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
          {editorial.closingSuffix && <> {editorial.closingSuffix}</>}
        </h2>
        <div className="service-editorial-closingCopy">
          <p>{editorial.closingDescription}</p>
          <ActionLink {...service.contact} variant="contact" />
        </div>
      </div>
    </ClosingMotion>
  );
}
