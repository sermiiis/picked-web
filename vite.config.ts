import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { CONTACT, COPY, LANGS, type PageId } from "./src/i18n";
import { PATHS } from "./src/router";
import { PIN_HASH } from "./src/pin";

const SITE = "https://picked.cz";
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const address = (p: PageId, lang: string) => `${SITE}${PATHS[p]}${lang === "cs" ? "" : `?lang=${lang}`}`;

/** What search engines and link previews read about a page. */
function head(p: PageId) {
  const title = esc(COPY.cs.pageTitle[p]), text = esc(COPY.cs.pageText[p]);
  if (p === "missing") return `<title>${title}</title>\n    <meta name="robots" content="noindex" />`;
  const tags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${text}" />`,
    ...LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${address(p, l)}" />`),
    `<link rel="alternate" hreflang="x-default" href="${address(p, "cs")}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Picked Studio" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${text}" />`,
    `<meta property="og:url" content="${address(p, "cs")}" />`,
    `<meta property="og:image" content="${SITE}/og.png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ];
  return tags.join("\n    ");
}

/**
 * The site's pages. Plain hosting has no rewrites, so each gets its own index.html.
 * While the PIN gate is on (src/pin.ts) every page keeps the closed head of index.html and
 * robots.txt turns search engines away. With the gate off, each page gets its own title,
 * description and link preview, and a sitemap is written: `npm run pin -- off` is the launch.
 */
function pages() {
  return {
    name: "pages",
    apply: "build" as const,
    closeBundle() {
      const out = resolve(__dirname, "dist");
      const shell = readFileSync(resolve(out, "index.html"), "utf8");
      const all = Object.keys(PATHS) as PageId[];
      const listed = all.filter((p) => p !== "missing");
      for (const p of all) {
        const html = PIN_HASH
          ? shell
          : shell
              .replace(/<!-- closed -->[\s\S]*<!-- \/closed -->/, () => head(p))
              .replace(
                "<p>Web se připravuje.</p>",
                () =>
                  `<h1>Picked Studio</h1><p>${esc(COPY.cs.pageText[p])}</p><p><a href="mailto:${CONTACT.email}">${CONTACT.email}</a>, ${CONTACT.phone}</p><p>${CONTACT.name}, IČO ${CONTACT.ico}</p>`,
              );
        const file = p === "missing" ? "404.html" : `${PATHS[p].slice(1)}index.html`;
        mkdirSync(resolve(out, file, ".."), { recursive: true });
        writeFileSync(resolve(out, file), html);
      }
      writeFileSync(
        resolve(out, "robots.txt"),
        PIN_HASH ? "User-agent: *\nDisallow: /\n" : `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`,
      );
      if (PIN_HASH) return;
      const urls = listed.flatMap((p) => LANGS.map((l) => `  <url><loc>${address(p, l)}</loc></url>`));
      writeFileSync(
        resolve(out, "sitemap.xml"),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
      );
    },
  };
}

export default defineConfig({
  plugins: [react(), pages()],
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
