import type { Metadata } from "next";
import type { ServiceContent } from "@/config/services";
import { buildPageMetadata } from "./site-metadata";

export function buildServiceMetadata(
  service: ServiceContent,
  seo?: { title?: string; description?: string },
): Metadata {
  return buildPageMetadata({
    path: service.route,
    title: seo?.title ?? `${service.label} | AMSAF`,
    description: seo?.description ?? service.summary,
    sharingImage: {
      src: `/sharing${service.route.replace("/servicos", "")}.jpg`,
      alt: `${service.label} da AMSAF`,
    },
  });
}
