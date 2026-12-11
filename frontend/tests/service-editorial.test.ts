import { describe, expect, it } from "vitest";
import {
  institutionalServiceEditorial,
  serviceEditorialByRoute,
} from "../src/config/service-editorial";
import { servicePaths } from "../src/config/service-routes";
import { services } from "../src/config/services";
import { servicesShowcaseContent } from "../src/config/service-showcase";
import { buildServiceMetadata } from "../src/lib/service-metadata";

describe("Shared service Editorial configuration", () => {
  it("covers exactly the four service routes and preserves the institutional reference", () => {
    expect(Object.keys(serviceEditorialByRoute).sort()).toEqual(
      services.map(({ route }) => route).sort(),
    );
    expect(serviceEditorialByRoute[servicePaths.institutionalWebsites]).toBe(
      institutionalServiceEditorial,
    );
    expect(
      services.map(({ startingPriceInCentavos }) => startingPriceInCentavos),
    ).toEqual([75000, 109000, 159000, 199000]);
  });

  it("preserves the full approved homepage headline, including a middle highlight", () => {
    for (const service of services.filter(
      ({ route }) => route !== servicePaths.institutionalWebsites,
    )) {
      const editorial = serviceEditorialByRoute[service.route];
      const showcase = servicesShowcaseContent.services.find(
        ({ href }) => href === service.route,
      )!;
      expect(
        [editorial.headline, editorial.headlineAccent, editorial.headlineSuffix]
          .filter(Boolean)
          .join(" "),
      ).toBe(showcase.headline);
    }
  });

  it("uses four distinct published previews and the same home asset across each service", () => {
    for (const { route } of services) {
      const editorial = serviceEditorialByRoute[route];
      const showcase = servicesShowcaseContent.services.find(
        ({ href }) => href === route,
      )!;
      expect(editorial.demonstration.options).toHaveLength(4);
      expect(
        new Set(
          editorial.demonstration.options.map(({ preview }) => preview.src),
        ).size,
      ).toBe(4);
      expect(editorial.demonstration.options[0].preview).toMatchObject({
        src: showcase.preview.src,
        width: showcase.preview.width,
        height: showcase.preview.height,
      });
      expect(editorial.demonstration.url).toBe(showcase.demoUrl);
      expect(editorial.demonstration.url).toMatch(
        /^https:\/\/(altera|sonora|helena|grao)\.amsaf\.com\.br\/?$/,
      );
      expect(editorial.demonstration.pendingOptions ?? []).toHaveLength(0);
      expect(editorial.contentGaps ?? []).toHaveLength(0);
    }
  });

  it("allows SEO overrides while preserving the existing default metadata", () => {
    const service = services[0];
    expect(buildServiceMetadata(service).title).toBe(
      `${service.label} | AMSAF`,
    );
    expect(
      buildServiceMetadata(service, {
        title: "Independent title",
        description: "Independent description",
      }),
    ).toMatchObject({
      title: "Independent title",
      description: "Independent description",
    });
  });
});
