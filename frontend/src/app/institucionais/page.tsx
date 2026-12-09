import type { Metadata } from "next";
import { EditorialServicePage } from "@/components/editorial-service-page";
import { institutionalServiceEditorial } from "@/config/service-editorial";
import { institutionalWebsitesService } from "@/config/services";

export const metadata: Metadata = {
  title: `${institutionalWebsitesService.label} | AMSAF`,
  description: institutionalWebsitesService.summary,
};

export default function InstitutionalWebsitesPage() {
  return (
    <EditorialServicePage
      service={institutionalWebsitesService}
      editorial={institutionalServiceEditorial}
    />
  );
}
