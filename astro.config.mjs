import { defineConfig } from "astro/config";
import { satteri } from "@astrojs/markdown-satteri";
import { drawingTextPlugin } from "./src/drawingText.ts";

export default defineConfig({
  site: "https://uwonu606.com",
  trailingSlash: "always",
  build: { inlineStylesheets: "never" },
  markdown: {
    shikiConfig: { themes: { light: "github-light", dark: "github-dark" } },
    processor: satteri({ mdastPlugins: [drawingTextPlugin] }),
  },
});
