import { buildServiceMetadata } from "@/lib/service-metadata";
import { EditorialServicePage } from "@/components/editorial-service-page";
import { serviceEditorialByRoute } from "@/config/service-editorial";
import { commercialWebsitesService } from "@/config/services";

const editorial = serviceEditorialByRoute[commercialWebsitesService.route];
export const metadata = buildServiceMetadata(
  commercialWebsitesService,
  editorial.seo,
);

export default function CommercialWebsitesPage() {
  return (
    <EditorialServicePage
      service={commercialWebsitesService}
      editorial={editorial}
    />
  );
}
