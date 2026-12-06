import { defineConfig } from "vite";
import UnoCSS from "unocss/vite";

export default defineConfig(({ command }) => ({
  base: command === "build" ? "/ui-components/unocss/" : "/",
  plugins: [UnoCSS({ configFile: "uno.config.ts" })],
}));
