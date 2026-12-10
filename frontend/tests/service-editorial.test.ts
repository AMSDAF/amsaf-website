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

  it("keeps unfinished demos on existing artwork without inheriting image-overlay URLs", () => {
    for (const { route } of services.filter(
      ({ route }) =>
        route !== servicePaths.institutionalWebsites &&
        route !== servicePaths.landingPages,
    )) {
      const editorial = serviceEditorialByRoute[route];
      const showcase = servicesShowcaseContent.services.find(
        ({ href }) => href === route,
      )!;
      expect(editorial.demonstration.url).toBeUndefined();
      expect(editorial.demonstration.options).toHaveLength(1);
      expect(editorial.demonstration.options[0].preview).toEqual(
        showcase.preview,
      );
      expect(editorial.contentGaps?.length).toBeGreaterThan(0);
      // Commercial Websites still awaits its service-specific FAQ review.
      if (route === servicePaths.commercialWebsites) {
        expect(
          editorial.questions.some(
            ({ title }) =>
              title.includes("Google") ||
              title === "Como funciona a contratação?",
          ),
        ).toBe(false);
      }
    }
    expect(institutionalServiceEditorial.demonstration.url).toBe(
      "https://altera.amsaf.com.br/",
    );
    expect(institutionalServiceEditorial.demonstration.options).toHaveLength(4);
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
