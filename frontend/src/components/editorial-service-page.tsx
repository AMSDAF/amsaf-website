import type { EditorialServicePageProps } from "@/config/service-editorial";
import { OtherServiceSolutions } from "@/components/other-service-solutions";
import {
  ServiceHeroSection,
  ServiceIdentificationSection,
  ServiceBenefitsSection,
  ServiceDemonstrationSection,
  ServiceScopeSection,
  ServiceInvestmentSection,
  ServiceFaqSection,
  ServiceClosingSection,
} from "./editorial-service-sections";
import "./editorial-service-page.css";

export function EditorialServicePage({
  service,
  editorial,
}: EditorialServicePageProps) {
  return (
    <div className="service-editorial-page" key={service.route}>
      <ServiceHeroSection service={service} editorial={editorial} />
      <ServiceIdentificationSection editorial={editorial} />
      <ServiceBenefitsSection editorial={editorial} />
      <ServiceDemonstrationSection editorial={editorial} />
      <ServiceScopeSection service={service} editorial={editorial} />
      <ServiceInvestmentSection service={service} editorial={editorial} />
      <ServiceFaqSection editorial={editorial} />
      <ServiceClosingSection service={service} editorial={editorial} />
      <OtherServiceSolutions currentRoute={service.route} />
    </div>
  );
}
