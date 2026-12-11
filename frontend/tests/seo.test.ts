import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import robots from "../src/app/robots";
import sitemap from "../src/app/sitemap";
import { projects } from "../src/config/projects";
import { siteSeo } from "../src/config/seo";
import { serviceEditorialByRoute } from "../src/config/service-editorial";
import { services } from "../src/config/services";
import { buildServiceMetadata } from "../src/lib/service-metadata";
import {
  buildHomeStructuredData,
  buildProjectStructuredData,
  buildServiceStructuredData,
} from "../src/lib/structured-data";
import { generateMetadata } from "../src/app/projetos/[slug]/page";

describe("SEO foundation", () => {
  it("keeps indexing disabled until a real domain is configured", () => {
    expect(siteSeo.indexingEnabled).toBe(false);
    expect(siteSeo.siteUrl).toBeUndefined();
  });

  it("blocks crawlers while indexing is disabled", () => {
    expect(robots()).toEqual({
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    });
  });

  it("does not publish sitemap URLs without indexing authorization", () => {
    expect(sitemap()).toEqual([]);
  });

  it("does not invent service canonicals before the official domain is configured", () => {
    for (const service of services) {
      expect(buildServiceMetadata(service).alternates).toBeUndefined();
    }
  });

  it("gives every service its own sharing image", () => {
    for (const service of services) {
      const images = buildServiceMetadata(service).openGraph?.images as {
        url: string;
      }[];
      expect(existsSync(`public${images[0].url}`)).toBe(true);
    }
  });

  it("gives every project its own metadata, sharing image and screenshots", async () => {
    for (const project of projects) {
      const metadata = await generateMetadata({
        params: Promise.resolve({ slug: project.slug }),
      } as Parameters<typeof generateMetadata>[0]);
      expect(metadata).toMatchObject({
        title: `${project.title} | Projetos AMSAF`,
        description: project.description,
      });
      expect(metadata.alternates).toBeUndefined();
      const images = metadata.openGraph?.images as { url: string }[];
      const files = [
        images[0].url,
        project.image.src,
        project.gallery.desktop.src,
        ...project.gallery.mobile.map(({ src }) => src),
      ];
      for (const file of files) expect(existsSync(`public${file}`)).toBe(true);
    }
  });

  it("publishes structured data without unverified business claims", () => {
    const published = JSON.stringify([
      buildHomeStructuredData(),
      ...services.map((service) =>
        buildServiceStructuredData(
          service,
          serviceEditorialByRoute[service.route],
        ),
      ),
      ...projects.map(buildProjectStructuredData),
    ]);

    expect(published).toContain("Recife");
    expect(published).toContain("Atendimento online em todo o Brasil");
    expect(published).not.toMatch(
      /LocalBusiness|ProfessionalService|"address"|openingHours|taxID|[rR]eview|[rR]ating|localhost|amsaf\.com\.br/,
    );
  });
});
