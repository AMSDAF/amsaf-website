import { describe, expect, it } from "vitest";
import robots from "../src/app/robots";
import sitemap from "../src/app/sitemap";
import { siteSeo } from "../src/config/seo";
import { services } from "../src/config/services";
import { buildServiceMetadata } from "../src/lib/service-metadata";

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
});
