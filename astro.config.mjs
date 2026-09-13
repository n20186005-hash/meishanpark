// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";
import cloudflare from "@astrojs/cloudflare";

export default defineConfig({
  site: "https://meishanpark.com",
  trailingSlash: "always",
  /**
   * 部署目標：Cloudflare Workers。
   * 絕大多數頁面仍在建置時預渲染為靜態檔（速度快、成本低）；
   * 只有即時天氣模組以 Server Island 形式在 Worker 上按需渲染，
   * 並使用邊緣快取，細節見 src/lib/weather.ts。
   */
  adapter: cloudflare({ imageService: "passthrough" }),
  integrations: [sitemap()],
  build: {
    format: "directory",
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
