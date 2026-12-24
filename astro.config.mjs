// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";
import cloudflare from "@astrojs/cloudflare";

export default defineConfig({
  site: "https://meishanpark.com",
  trailingSlash: "always",
  // 部署目標為 Cloudflare Workers，頁面在建置時預先渲染。
  adapter: cloudflare({ imageService: "passthrough" }),
  integrations: [sitemap()],
  build: {
    format: "directory",
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
