import { defineConfig } from "unocss";
import presetWind3 from "unocss/preset-wind3";

export default defineConfig({
  content: {
    filesystem: ["index.html", "src/**/*.{ts,tsx}"],
  },
  presets: [presetWind3({ dark: "class" })],
});
