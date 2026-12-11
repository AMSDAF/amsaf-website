import type { ReactNode } from "react";
import { ScrollHeaderSurface } from "@/components/scroll-header-surface";
import { CommercialHeader, CommercialLayout } from "../public-layouts";

export default function ProjectLayout({ children }: { children: ReactNode }) {
  return (
    <CommercialLayout
      headerContent={
        <ScrollHeaderSurface>
          <CommercialHeader />
        </ScrollHeaderSurface>
      }
    >
      {children}
    </CommercialLayout>
  );
}
