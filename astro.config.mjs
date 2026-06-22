// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://alessandroperbellini.it",
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
  image: {
    // sharp è il servizio default; esplicitimo per chiarezza
    service: { entrypoint: "astro/assets/services/sharp" },
  },
  prefetch: {
    prefetchAll: true,
    defaultStrategy: "viewport",
  },
});
