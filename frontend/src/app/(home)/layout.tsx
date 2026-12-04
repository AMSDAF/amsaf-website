import type { ReactNode } from "react";
import { CommercialHeader, CommercialLayout } from "../public-layouts";
import { HeroHeaderSurface } from "./_components/hero/hero-header-surface";
import "./_components/hero/hero.css";
export default function HomeLayout({ children }: { children: ReactNode }) {
  return (
    <div className="hero-experiment-page" data-intro="pending">
      <CommercialLayout
        headerContent={
          <HeroHeaderSurface>
            <CommercialHeader />
          </HeroHeaderSurface>
        }
      >
        {children}
      </CommercialLayout>
    </div>
  );
}
