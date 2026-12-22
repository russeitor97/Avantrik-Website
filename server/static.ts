import express, { type Express } from "express";
import fs from "fs";
import path from "path";

export function serveStatic(app: Express) {
  const distPath = path.resolve(__dirname, "public");
  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`,
    );
  }

  app.get(["/portal", "/portal/compras"], (_req, res) => {
    res.sendFile(path.resolve(distPath, "portal.html"));
  });
  // Algunas rutas también son directorios con fichas, p. ej. /productos.
  const sitemap = fs.readFileSync(path.join(distPath, "sitemap.xml"), "utf8");
  for (const [, url] of Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g))) {
    const route = new URL(url).pathname;
    if (route !== "/") {
      app.get(route, (_req, res) => res.sendFile(route.slice(1) + ".html", { root: distPath }));
    }
  }
  app.use(express.static(distPath));
  app.use("*", (_req, res) => {
    res.status(404).sendFile(path.resolve(distPath, "404.html"));
  });
}
