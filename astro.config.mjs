// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://meishanpark.com",
  trailingSlash: "always",
  integrations: [sitemap()],
  build: {
    format: "directory",
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
