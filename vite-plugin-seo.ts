import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import type { Plugin } from "vite";
import { PAGES, SITE_URL, type PageKey } from "./client/src/lib/routes";
import { PRODUCTOS, imagenDe } from "./client/src/lib/productos";
import { publicHead } from "./client/src/lib/publicHead";

const escape = (s: string) => s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

// Reuse the compiled SPA unchanged. Only the initial document head varies.
export function seoPages(): Plugin {
  return {
    name: "avantrik-seo",
    apply: "build",
    writeBundle({ dir }) {
      if (!dir) return;
      const read = (file: string) => readFileSync(join(dir, file), "utf8");
      const write = (file: string, data: string) => {
        mkdirSync(dirname(join(dir, file)), { recursive: true });
        writeFileSync(join(dir, file), data);
      };
      const template = read("index.html")
        .replace(/<title>.*?<\/title>/, "<!--head-->")
        .replace(/\s*<meta (?:name="(?:description|twitter:(?:title|description|image))"|property="og:(?:title|description|url|locale|image)") [^>]*>/g, "");
      if (!template.includes("<!--head-->")) this.error("Missing SEO insertion point");
      const redirects = read("_redirects").trimEnd();
      const fallback = "/*  /index.html  200";
      if (!redirects.endsWith(fallback)) this.error("Missing development SPA fallback");
      const rules = [redirects.slice(0, -fallback.length), ""];
      const sitemap: string[] = [];
      const seen = new Set<string>();
      for (const product of PRODUCTOS) {
        if (!/^[a-z0-9-]+$/.test(product.slug) || !existsSync(join(dir, imagenDe(product.slug)))) {
          this.error("Invalid product or missing image: " + product.slug);
        }
      }
      for (const lang of ["es", "en"] as const) {
        const entries = [
          ...Object.keys(PAGES).map(key => publicHead(key as PageKey, lang)),
          ...PRODUCTOS.map(p => publicHead("products", lang, p)),
        ];
        for (const h of entries) {
          const path = h.canonical.slice(SITE_URL.length);
          if (seen.has(path)) this.error("Duplicate URL: " + path);
          seen.add(path);
          const file = path === "/" ? "index.html" : path.slice(1) + ".html";
          const links = h.alternates.map(a => 'rel="alternate" hreflang="' + a.hreflang + '" href="' + escape(a.href) + '"');
          const head = [
            `<title>${escape(h.title)}</title>`,
            `<meta name="description" content="${escape(h.description)}">`,
            `<link data-seo rel="canonical" href="${escape(h.canonical)}">`,
            ...(path === "/" || path === "/en" ? [
              '<link rel="preload" as="image" media="(max-width: 767px)" href="/inicio/azotea-movil.webp">',
              '<link rel="preload" as="image" media="(min-width: 768px)" href="/inicio/01-azotea-chimeneas-extraccion.webp">',
            ] : []),
            ...links.map(link => `<link data-seo ${link}>`),
            ...Object.entries(h.openGraph).map(([k,v]) => `<meta property="${k}" content="${escape(v)}">`),
            ...Object.entries(h.twitter).map(([k,v]) => `<meta name="${k}" content="${escape(v)}">`),
            `<script data-seo type="application/ld+json">${JSON.stringify(h.schema).replaceAll("<", "\\u003c")}</script>`,
          ].join("\n    ");
          write(file, template.replace(/<html lang="[^"]+">/, `<html lang="${h.lang}">`).replace("<!--head-->", () => head));
          if (path !== "/") rules.push(`${path}  /${file}  200`);
          sitemap.push(`  <url><loc>${escape(h.canonical)}</loc>${links.map(l => `<xhtml:link ${l}/>`).join("")}</url>`);
        }
      }
      write("sitemap.xml", [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
        ...sitemap, "</urlset>", "",
      ].join("\n"));
      const excluded = (title: string) => template.replace("<!--head-->",
        `<title>${title} | Avantrik</title><meta data-seo name="robots" content="noindex, nofollow">`);
      write("portal.html", excluded("Portal"));
      write("404.html", excluded("404"));
      // Netlify serves 404.html with HTTP 404 for unmatched URLs.
      rules.push("/portal  /portal.html  200", "/portal/compras  /portal.html  200", "");
      write("_redirects", rules.join("\n"));
    },
  };
}
