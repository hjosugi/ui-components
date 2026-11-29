import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import mdx from "@astrojs/mdx";

export default defineConfig({
  site: "https://hjosugi.github.io",
  base: "/ui-components/astro",
  integrations: [react(), mdx()],
  markdown: {
    shikiConfig: { theme: "css-variables" },
  },
});
