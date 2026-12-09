import type { ReactNode } from "react";
import { ScrollHeaderSurface } from "@/components/scroll-header-surface";
import { CommercialHeader, ServiceLayout } from "../../public-layouts";

export default function EditorialServiceLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="service-editorial-layout">
      <ServiceLayout
        headerContent={
          <ScrollHeaderSurface>
            <CommercialHeader />
          </ScrollHeaderSurface>
        }
      >
        {children}
      </ServiceLayout>
    </div>
  );
}
