import type { Metadata } from "next";
import { siteSeo } from "@/config/seo";
import { siteContent } from "@/config/site";

// Undefined until the official domain is configured in `config/seo.ts`.
export function absoluteUrl(path: string): string | undefined {
  return siteSeo.siteUrl
    ? new URL(path, siteSeo.siteUrl).toString()
    : undefined;
}

// Next.js merges metadata shallowly, so a page that sets `openGraph` must
// repeat these site-wide fields. Titles and descriptions come from the page.
export const siteOpenGraph = {
  type: "website",
  siteName: siteContent.name,
  locale: "pt_BR",
} as const;

export function buildPageMetadata({
  path,
  title,
  description,
  sharingImage,
}: {
  path: string;
  title: string;
  description: string;
  sharingImage: { src: string; alt: string };
}): Metadata {
  const canonical = absoluteUrl(path);

  return {
    title,
    description,
    openGraph: {
      ...siteOpenGraph,
      ...(canonical ? { url: canonical } : {}),
      images: [
        {
          url: sharingImage.src,
          alt: sharingImage.alt,
          width: 1200,
          height: 630,
          type: "image/jpeg",
        },
      ],
    },
    ...(canonical ? { alternates: { canonical } } : {}),
  };
}
