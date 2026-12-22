export type Lang = "es" | "en";

export const SITE_URL = "https://www.avantrik.com";

/** Páginas públicas con su slug en cada idioma. */
export const PAGES = {
  home: { es: "/", en: "/en" },
  about: { es: "/about", en: "/en/about" },
  contact: { es: "/contact", en: "/en/contact" },
  calculator: { es: "/calculadora-ahorro", en: "/en/savings-calculator" },
  audits: { es: "/auditoria-energetica", en: "/en/energy-audits" },
  hvac: { es: "/hvac-industrial", en: "/en/industrial-hvac" },
  electrical: { es: "/ingenieria-electrica", en: "/en/electrical-engineering" },
  geothermal: { es: "/geotermia", en: "/en/geothermal-systems" },
  products: { es: "/productos", en: "/en/products" },
  privacy: { es: "/aviso-de-privacidad", en: "/en/privacy-policy" },
} as const;

export type PageKey = keyof typeof PAGES;

/** Ruta de la ficha de un producto: /productos/codo-90 · /en/products/codo-90 */
export function productPath(slug: string, lang: Lang): string {
  return `${PAGES.products[lang]}/${slug}`;
}
