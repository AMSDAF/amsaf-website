import { networkInterfaces } from "node:os";
import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";
import { legacyProjectRedirects } from "./src/config/projects";
import { legacyServiceRedirects } from "./src/config/service-routes";

// Hypervisor and container adapters (WSL, Hyper-V, Docker, VirtualBox,
// VMware) never carry a physical device's requests.
const virtualInterface =
  /^(vEthernet|docker|br-|veth|virbr|vboxnet|vmnet)|WSL|Hyper-V|VirtualBox|VMware/i;

/* The workstation's current LAN addresses, so a phone on the same network
   can load dev resources without a hand-maintained IP. */
function lanDevOrigins() {
  return Object.entries(networkInterfaces()).flatMap(([name, addresses]) =>
    virtualInterface.test(name)
      ? []
      : (addresses ?? [])
          .filter(
            ({ family, internal, address }) =>
              family === "IPv4" && !internal && !address.startsWith("169.254."),
          )
          .map(({ address }) => address),
  );
}

const nextConfig = (phase: string): NextConfig => ({
  // 90 is reserved for portraits, where faces show compression first.
  images: { qualities: [75, 90] },
  redirects: () => [...legacyServiceRedirects, ...legacyProjectRedirects],
  ...(phase === PHASE_DEVELOPMENT_SERVER && {
    allowedDevOrigins: lanDevOrigins(),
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
