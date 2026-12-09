import { buildServiceMetadata } from "@/lib/service-metadata";
import { EditorialServicePage } from "@/components/editorial-service-page";
import { serviceEditorialByRoute } from "@/config/service-editorial";
import { portfoliosService } from "@/config/services";

const editorial = serviceEditorialByRoute[portfoliosService.route];
export const metadata = buildServiceMetadata(portfoliosService, editorial.seo);

export default function PortfoliosPage() {
  return (
    <EditorialServicePage service={portfoliosService} editorial={editorial} />
  );
}
