import { buildServiceMetadata } from "@/lib/service-metadata";
import { EditorialServicePage } from "@/components/editorial-service-page";
import { serviceEditorialByRoute } from "@/config/service-editorial";
import { landingPagesService } from "@/config/services";

const editorial = serviceEditorialByRoute[landingPagesService.route];
export const metadata = buildServiceMetadata(
  landingPagesService,
  editorial.seo,
);

export default function LandingPagesPage() {
  return (
    <EditorialServicePage service={landingPagesService} editorial={editorial} />
  );
}
