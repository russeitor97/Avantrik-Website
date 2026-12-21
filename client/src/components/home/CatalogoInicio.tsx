import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { productPath, useHref, useLang } from "@/lib/i18n";
import { productoPorSlug } from "@/lib/productos";
import "./catalogo-inicio.css";

const T = {
  es: {
    eyebrow: "Fabricación a medida",
    h2: "Ductos de lámina galvanizada",
    sub: "Tramos rectangulares y conexiones en calibres del 18 al 26.",
    ver: "Ver productos",
    cotizar: "Cotizar",
    alt: "Catálogo de ductos y conexiones de lámina galvanizada: ducto recto, codos, tee, cruz, yee, desviación, reducciones, plenum, tapa, cuellos y perfiles de unión",
  },
  en: {
    eyebrow: "Custom fabrication",
    h2: "Galvanized sheet metal ducts",
    sub: "Rectangular duct sections and fittings in 18 to 26 gauge.",
    ver: "View products",
    cotizar: "Get a quote",
    alt: "Galvanized sheet metal duct and fittings catalog: straight duct, elbows, tee, cross, wye, offset, transitions, plenum, end cap, connectors and cleats",
  },
};

// Coordenadas sobre catalogo.webp (2400 × 1100), desde el rótulo hasta la pieza.
const guias = [
  { slug: "ducto-recto", x: 400, finX: 490, finY: 236 },
  { slug: "codo-90", x: 800, finX: 942, finY: 253, soloEscritorio: true },
  { slug: "tee", x: 1180, finX: 1310, finY: 268 },
  { slug: "desviacion", x: 1530, finX: 1730, finY: 311, soloEscritorio: true },
  { slug: "cuello-ganso", x: 1960, finX: 2120, finY: 218 },
];

export function CatalogoInicio() {
  const lang = useLang();
  const t = T[lang];
  const href = useHref();
  return (
    <section className="catalogo-inicio bg-ink text-center text-white" aria-labelledby="titulo-ductos">
      <div className="relative px-5">
        <p className="flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-accent">
          <span aria-hidden="true" className="h-px w-8 bg-accent/75" />
          {t.eyebrow}
          <span aria-hidden="true" className="h-px w-8 bg-accent/75" />
        </p>
        <h2 id="titulo-ductos" className="mt-3 text-balance text-[clamp(2rem,5.2vw,3.75rem)] leading-[1.05]">
          {t.h2}
        </h2>
        <p className="mt-3 text-balance text-base text-slate-300 md:text-lg">{t.sub}</p>
      </div>

      <div className="ductos-plano">
        <Link href={href("products")} className="block focus-visible:outline-accent">
          <img
            src="/ductos/catalogo.webp"
            alt={t.alt}
            width={2400}
            height={1100}
            loading="lazy"
            decoding="async"
            className="h-auto w-full"
          />
        </Link>
        {guias.map(({ slug, x, finX, finY, soloEscritorio }) => (
          <div key={slug} className={soloEscritorio ? "max-md:hidden" : undefined}>
            <Link
              href={productPath(slug, lang)}
              className="ductos-guia"
              style={{ left: `${(100 * x) / 2400}%` }}
            >
              {productoPorSlug(slug)?.[lang].nombre}
              <ArrowUpRight aria-hidden="true" className="size-3 text-accent sm:size-3.5" />
            </Link>
            <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full text-slate-400" viewBox="0 0 2400 1100">
              <path
                d={`M${x} 121 V156 L${finX} ${finY}`}
                fill="none" stroke="currentColor" vectorEffect="non-scaling-stroke"
              />
              <path d={`M${finX - 11} ${finY} h22`} stroke="hsl(var(--accent))" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            </svg>
          </div>
        ))}
      </div>

      <div className="relative flex flex-wrap justify-center gap-3 px-4">
        <Button asChild size="lg" className="group h-12 rounded-sm bg-accent px-4 text-xs font-bold uppercase tracking-wide text-accent-foreground hover:bg-accent/90 focus-visible:ring-white max-[360px]:px-3 sm:px-7 sm:text-sm">
          <Link href={href("products")}>
            {t.ver}
            <ArrowRight className="motion-safe:transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </Button>
        <Button asChild size="lg" variant="outline" className="h-12 rounded-sm border-white/40 bg-transparent px-5 text-xs font-bold uppercase tracking-wide text-white hover:bg-white/10 hover:text-white focus-visible:ring-white max-[360px]:px-3 sm:px-7 sm:text-sm">
          <Link href={`${href("products")}#cotizar`}>{t.cotizar}</Link>
        </Button>
      </div>
    </section>
  );
}
