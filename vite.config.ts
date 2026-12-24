// The imported config preset already includes TanStack Start, React, Tailwind,
// path aliases and nitro. Do not add those plugins again.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Set by the GitHub Pages workflow. Local development is unaffected.
const pages = process.env["GITHUB_PAGES"] === "true";

export default defineConfig({
  // GitHub Pages serves static files only, so prerender and skip the server build.
  ...(pages ? { nitro: false as const, vite: { base: "/portfolio/" } } : {}),
  tanstackStart: {
    server: { entry: "server" },
    ...(pages ? { prerender: { enabled: true, crawlLinks: false }, pages: [{ path: "/" }] } : {}),
  },
});
