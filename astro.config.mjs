// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: "https://mjs124.github.io",
  base: "/psychsTheory",
  vite: {
    plugins: [tailwindcss()],
  },
});