import type { MetadataRoute } from "next";
import { projectDetailPath, projects } from "@/config/projects";
import { siteSeo } from "@/config/seo";
import { services } from "@/config/services";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteSeo.indexingEnabled || !siteSeo.siteUrl) {
    return [];
  }

  return [
    "/",
    ...services.map(({ route }) => route),
    ...projects.map(({ slug }) => projectDetailPath(slug)),
  ].map((route) => ({
    url: new URL(route, siteSeo.siteUrl).toString(),
  }));
}
