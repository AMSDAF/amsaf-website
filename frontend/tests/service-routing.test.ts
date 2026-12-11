import { describe, expect, it, vi } from "vitest";
import nextConfig from "../next.config";
import { servicesShowcaseContent } from "../src/app/(home)/_components/services-showcase-content";
import { legacyServiceRedirects } from "../src/config/service-routes";
import { services } from "../src/config/services";
import { buildServiceMetadata } from "../src/lib/service-metadata";
import sitemap from "../src/app/sitemap";

vi.mock("@/config/seo", () => ({
  siteSeo: { indexingEnabled: true, siteUrl: "https://amsaf.example" },
}));

describe("Service route migration", () => {
  it("uses permanent legacy redirects and keeps the overview reserved", async () => {
    const redirects = await nextConfig("phase-production-build").redirects?.();
    expect(redirects).toEqual(legacyServiceRedirects);
    expect(redirects).toEqual([
      {
        source: "/landing-pages",
        destination: "/servicos/landing-pages",
        permanent: true,
      },
      {
        source: "/portfolios",
        destination: "/servicos/portfolios",
        permanent: true,
      },
      {
        source: "/comerciais",
        destination: "/servicos/sites-comerciais",
        permanent: true,
      },
      {
        source: "/institucionais",
        destination: "/servicos/sites-institucionais",
        permanent: true,
      },
    ]);
  });

  it("links each homepage solution directly to its new catalog route", () => {
    const routes = services.map(({ route }) => route);
    expect(servicesShowcaseContent.services).toHaveLength(4);
    for (const { href } of servicesShowcaseContent.services) {
      expect(routes).toContain(href);
    }
  });

  it("uses new canonical URLs once the official domain is configured", () => {
    for (const service of services) {
      const url = `https://amsaf.example${service.route}`;
      expect(buildServiceMetadata(service)).toMatchObject({
        title: `${service.label} | AMSAF`,
        description: service.summary,
        alternates: { canonical: url },
        openGraph: { url, siteName: "AMSAF" },
      });
    }
  });

  it("includes new service URLs in the authorized sitemap without legacy or reserved URLs", () => {
    expect(sitemap().map(({ url }) => url)).toEqual([
      "https://amsaf.example/",
      ...services.map(({ route }) => `https://amsaf.example${route}`),
    ]);
  });
});
