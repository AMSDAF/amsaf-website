import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:3130";

export default defineConfig({
  testDir: "./tests/browser",
  testMatch: "**/*.e2e.ts",
  outputDir: ".next/playwright",
  use: { baseURL },
  webServer: {
    command: "npm run dev -- --hostname 127.0.0.1 --port 3130",
    url: `${baseURL}/experimentos/hero`,
    timeout: 120_000,
    env: { NODE_ENV: "development", AMSAF_BROWSER_TEST: "1" },
  },
});
