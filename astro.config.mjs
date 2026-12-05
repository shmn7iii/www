// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://www.shmn7iii.ink",
  output: "static",
  // Google Fonts をビルド時に取得してセルフホストする（外部リクエスト無し）
  fonts: [
    {
      provider: fontProviders.google(),
      name: "Cutive Mono",
      cssVariable: "--font-cutive",
      weights: [400],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["monospace"],
    },
    {
      provider: fontProviders.google(),
      name: "Josefin Sans",
      cssVariable: "--font-josefinsans",
      weights: [700],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["sans-serif"],
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
