import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, MapPin, Clock } from "lucide-react";
import { useHref, useLang } from "@/lib/i18n";

interface HeroSectionProps {
  image?: string;
  mobileImage?: string;
  title: string;
  subtitle: string;
  ctaText?: string;
  ctaLink?: string;
  secondaryCtaText?: string;
  secondaryCtaLink?: string;
  /** Degradado inferior hacia el fondo claro. Se apaga si lo que sigue es oscuro. */
  fade?: boolean;
}

const T = {
  es: {
    eyebrow: "Excelencia en Ingeniería Industrial",
    years: "+15 años",
    region: "Querétaro · México",
    cta: "Nuestros Servicios",
    secondaryCta: "Contáctanos",
  },
  en: {
    eyebrow: "Industrial Engineering Excellence",
    years: "15+ years",
    region: "Querétaro · Mexico",
    cta: "Our Services",
    secondaryCta: "Contact Us",
  },
};

export function HeroSection({
  image,
  mobileImage,
  title,
  subtitle,
  ctaText,
  ctaLink,
  secondaryCtaText,
  secondaryCtaLink,
  fade = true,
}: HeroSectionProps) {
  const reduce = useReducedMotion();
  const lang = useLang();
  const href = useHref();
  const t = T[lang];

  const trust = [
    { icon: Clock, label: t.years },
    { icon: MapPin, label: t.region },
  ];

  const primaryHref = ctaLink ?? href("contact");
  const secondaryHref = secondaryCtaLink ?? href("contact");

  return (
    <section className="relative flex min-h-[88vh] items-center overflow-hidden bg-ink-gradient text-white">
      {image && (
        <picture className="pointer-events-none absolute inset-0">
          {mobileImage && <source media="(max-width: 767px)" srcSet={mobileImage} />}
          <img
            src={image}
            alt=""
            fetchPriority="high"
            className="h-full w-full object-cover object-[60%_78%] opacity-30 md:opacity-50"
          />
          <span className="absolute inset-0 bg-gradient-to-r from-ink/60 via-ink/30 to-transparent" />
          <span className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40" />
        </picture>
      )}

      <div className="container relative z-10 mx-auto px-4 pt-20">
        <motion.div
          className="max-w-3xl"
          initial={reduce ? false : { opacity: 0, y: 28 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-6 inline-flex items-center gap-3 border-l-4 border-accent bg-white/5 px-4 py-2 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-accent" />
            <p className="text-accent font-bold tracking-widest uppercase text-xs">
              {t.eyebrow}
            </p>
          </div>

          <h1 className="font-heading font-bold text-white mb-6 text-balance leading-[1.05] text-[clamp(2.5rem,6vw,4.75rem)]">
            {title}
          </h1>

          <p className="mb-10 max-w-xl text-lg md:text-xl text-gray-300 leading-relaxed">
            {subtitle}
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              asChild
              size="lg"
              className="group bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-base h-14 px-8 rounded-sm uppercase tracking-wide"
            >
              <Link href={primaryHref}>
                {ctaText ?? t.cta}
                <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>

            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white font-bold text-base h-14 px-8 rounded-sm uppercase tracking-wide"
            >
              <Link href={secondaryHref}>{secondaryCtaText ?? t.secondaryCta}</Link>
            </Button>
          </div>

          {/* Trust strip */}
          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/10 pt-6">
            {trust.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-2 text-sm font-medium text-gray-300"
              >
                <Icon className="h-4 w-4 text-accent" />
                {label}
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom fade into page */}
      {fade && <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent" />}
    </section>
  );
}
