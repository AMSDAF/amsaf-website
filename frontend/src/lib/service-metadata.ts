import type { Metadata } from "next";
import { siteSeo } from "@/config/seo";
import type { ServiceContent } from "@/config/services";

export function buildServiceMetadata(
  service: ServiceContent,
  seo?: { title?: string; description?: string },
): Metadata {
  return {
    title: seo?.title ?? `${service.label} | AMSAF`,
    description: seo?.description ?? service.summary,
    ...(siteSeo.siteUrl
      ? {
          alternates: {
            canonical: new URL(service.route, siteSeo.siteUrl).toString(),
          },
        }
      : {}),
  };
}
