import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { copyFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";

/** The site's pages. Plain hosting has no rewrites, so each gets its own index.html. */
const PAGES = ["sluzby", "vyzkousejte", "o-nas", "dotazy", "kontakt"];

function pageFolders() {
  return {
    name: "page-folders",
    apply: "build" as const,
    closeBundle() {
      const out = resolve(__dirname, "dist");
      for (const p of PAGES) {
        mkdirSync(resolve(out, p), { recursive: true });
        copyFileSync(resolve(out, "index.html"), resolve(out, p, "index.html"));
      }
      // GitHub Pages shows 404.html for an unknown address; the app then opens the home page.
      copyFileSync(resolve(out, "index.html"), resolve(out, "404.html"));
    },
  };
}

export default defineConfig({
  plugins: [react(), pageFolders()],
  server: { port: 5174 },
  build: {
    rollupOptions: {
      output: {
        manualChunks: (id) =>
          id.includes("three") || id.includes("@react-three") ? "scene" : undefined,
      },
    },
  },
});
