import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";
import { legacyProjectRedirects } from "./src/config/projects";
import { legacyServiceRedirects } from "./src/config/service-routes";

const nextConfig = (phase: string): NextConfig => ({
  // 90 is reserved for portraits, where faces show compression first.
  images: { qualities: [75, 90] },
  redirects: () => [...legacyServiceRedirects, ...legacyProjectRedirects],
  ...(phase === PHASE_DEVELOPMENT_SERVER && {
    allowedDevOrigins: ["192.168.0.193"],
    ...(process.env.AMSAF_BROWSER_TEST === "1" && { distDir: ".next/browser" }),
  }),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
});

export default nextConfig;
