import { PAGES, SITE_URL, productPath, type PageKey, type Lang } from "./routes";
import { PRODUCTOS, imagenDe, ESPECIFICACION, type Producto } from "./productos";
import { metadata } from "./metadata";

const services = new Set<PageKey>(["audits", "hvac", "electrical", "geothermal"]);
const business = { "@id": SITE_URL + "/#business" };

export function publicHead(page: PageKey, language: Lang, product?: Producto) {
  const en = language === "en";
  const lang = en ? "en" : "es-MX";
  const url = (l: Lang) => SITE_URL + (product ? productPath(product.slug, l) : PAGES[page][l]);
  const canonical = url(language);
  const image = SITE_URL + (product ? imagenDe(product.slug) : "/opengraph.jpg");
  const d = product?.[language];
  const { title, description } = d ? {
    title: d.nombre + (en ? " — Custom galvanized duct | Avantrik" : " — Ducto galvanizado a la medida | Avantrik"),
    description: d.resumen + " " + ESPECIFICACION[language].material + (en ? ", 18 to 26 gauge." : ", calibres 18 a 26."),
  } : metadata[page][language];
  const name = d?.nombre ?? title.split(" | ")[0];
  const catalog = en ? "Products" : "Productos";
  const mainEntity = services.has(page) ? {
    "@type": "Service", name, description, url: canonical, provider: business,
    areaServed: ["Querétaro", "Bajío"],
  } : d ? {
    "@type": "Product", name, description: d.descripcion, image, url: canonical,
    manufacturer: business, material: ESPECIFICACION[language].material,
  } : page === "products" ? {
    "@type": "ItemList", name: catalog,
    itemListElement: PRODUCTOS.map((p, i) => ({
      "@type": "ListItem", position: i + 1, name: p[language].nombre,
      url: SITE_URL + productPath(p.slug, language),
    })),
  } : page === "about" ? business : undefined;
  const ancestors = [{ name: en ? "Home" : "Inicio", item: SITE_URL + PAGES.home[language] }];
  if (d) ancestors.push({ name: catalog, item: SITE_URL + PAGES.products[language] });
  const schema = {
    "@context": "https://schema.org",
    "@type": page === "about" ? "AboutPage" : page === "contact" ? "ContactPage"
      : page === "products" && !d ? "CollectionPage" : "WebPage",
    "@id": canonical + "#page", url: canonical, name: title, description, inLanguage: lang,
    image, publisher: business, mainEntity,
    breadcrumb: page === "home" ? undefined : {
      "@type": "BreadcrumbList",
      itemListElement: [...ancestors, { name, item: canonical }].map((entry, i) => ({
        "@type": "ListItem", position: i + 1, ...entry,
      })),
    },
  };
  return {
    lang, title, description, canonical, schema,
    alternates: [
      { hreflang: "es-MX", href: url("es") },
      { hreflang: "en", href: url("en") },
      { hreflang: "x-default", href: url("es") },
    ],
    openGraph: {
      "og:title": title, "og:description": description, "og:url": canonical,
      "og:image": image, "og:locale": en ? "en_US" : "es_MX",
    },
    twitter: { "twitter:title": title, "twitter:description": description, "twitter:image": image },
  };
}
