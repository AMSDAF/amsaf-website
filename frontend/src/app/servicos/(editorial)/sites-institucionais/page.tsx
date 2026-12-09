import { buildServiceMetadata } from "@/lib/service-metadata";
import { EditorialServicePage } from "@/components/editorial-service-page";
import { serviceEditorialByRoute } from "@/config/service-editorial";
import { institutionalWebsitesService } from "@/config/services";

const editorial = serviceEditorialByRoute[institutionalWebsitesService.route];
export const metadata = buildServiceMetadata(
  institutionalWebsitesService,
  editorial.seo,
);

export default function InstitutionalWebsitesPage() {
  return (
    <EditorialServicePage
      service={institutionalWebsitesService}
      editorial={editorial}
    />
  );
}
