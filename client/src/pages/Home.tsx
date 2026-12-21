import { Layout } from "@/components/layout/Layout";
import { Seo } from "@/components/Seo";
import { HeroSection } from "@/components/ui/hero-section";
import { ServiceCard } from "@/components/ui/service-card";
import { CalculatorHero } from "@/components/home/CalculatorHero";
import { CatalogoInicio } from "@/components/home/CatalogoInicio";
import { TrabajosInicio } from "@/components/home/TrabajosInicio";
import { SectionHeading } from "@/components/ui/section-heading";
import { StatCounter } from "@/components/ui/stat-counter";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useHref, useLang, type PageKey } from "@/lib/i18n";
import { Zap, Wind, Cpu, Activity, ArrowRight, Clock, Globe2, MapPin, DraftingCompass, Wrench, ClipboardCheck } from "lucide-react";

const SERVICE_ICONS = { audits: Activity, hvac: Wind, electrical: Zap, geothermal: Cpu };
const INTRO_ICONS = [DraftingCompass, Wrench, ClipboardCheck];

const T = {
  es: {
    title: "Ingeniería, HVAC y Eficiencia Energética en Querétaro | Avantrik",
    description:
      "Empresa de ingeniería en Querétaro especializada en HVAC industrial, auditorías energéticas, BMS e ingeniería eléctrica para plantas y edificios. Servicio en Querétaro y el Bajío.",
    heroTitle: "HVAC industrial en Querétaro y el Bajío",
    heroSubtitle:
      "Diseñamos, instalamos y mantenemos sistemas de climatización, ventilación y bombeo para su planta.",
    heroCta: "Solicitar Auditoría",
    heroSecondaryCta: "Contáctanos",
    services: {
      audits: {
        title: "Auditorías Energéticas",
        description:
          "Análisis exhaustivo del consumo energético de su instalación con estrategias de optimización basadas en datos.",
      },
      hvac: {
        title: "HVAC Industrial",
        description:
          "Sistemas de control climático de alto rendimiento diseñados para entornos industriales complejos y plantas de fabricación.",
      },
      electrical: {
        title: "Ingeniería Eléctrica",
        description:
          "Planeación, instalación y modernización de infraestructura eléctrica avanzada de baja y media tensión.",
      },
      geothermal: {
        title: "Sistemas Geotérmicos",
        description:
          "Soluciones de calefacción y refrigeración sostenibles que aprovechan la energía térmica subterránea para una eficiencia a largo plazo.",
      },
    },
    introEyebrow: "Querétaro y el Bajío",
    introTitle: "Ingeniería HVAC y eficiencia energética",
    introBody:
      "En AVANTRIK evaluamos en planta cómo operan sus sistemas de climatización, ventilación y bombeo para identificar pérdidas de energía y reducir costos.",
    introBullets: ["Diseño", "Instalación", "Mantenimiento"],
    introAlt: "Unidad paquete con ductos aislados sobre una base metálica",
    aboutCta: "Más sobre nosotros",
    servicesEyebrow: "Nuestra Experiencia",
    servicesTitle: "Soluciones Especializadas de Ingeniería",
    servicesSubtitle:
      "Brindamos servicios integrales para entornos residenciales, comerciales e industriales, entregando soluciones a medida que impulsan el rendimiento.",
    whyEyebrow: "Por qué Avantrik",
    whyTitle: "Ingeniería con respaldo y resultados medibles",
    metrics: {
      years: "Años de experiencia",
      savings: "Ahorro energético promedio",
      binational: "Operación binacional",
      binationalValue: "MX · EE.UU.",
    },
    sectors: "Industrias · Hospitales · Comercios · Desarrollos habitacionales",
    ctaTitle: "¿Listo para Optimizar su Infraestructura?",
    ctaBody:
      "Programe una consulta con nuestro equipo de ingeniería para identificar brechas de eficiencia y oportunidades de modernización.",
    ctaButton: "Iniciar un Proyecto",
  },
  en: {
    title: "Engineering, Industrial HVAC & Energy Efficiency in Querétaro | Avantrik",
    description:
      "Engineering firm in Querétaro, Mexico specializing in industrial HVAC, energy audits, BMS and electrical engineering for plants and buildings. Serving Querétaro and the Bajío region.",
    heroTitle: "Industrial HVAC in Querétaro and the Bajío",
    heroSubtitle:
      "We design, install and maintain air conditioning, ventilation and pumping systems for your plant.",
    heroCta: "Request an Audit",
    heroSecondaryCta: "Contact Us",
    services: {
      audits: {
        title: "Energy Audits",
        description:
          "In-depth analysis of your facility's energy consumption, with data-driven optimization strategies.",
      },
      hvac: {
        title: "Industrial HVAC",
        description:
          "High-performance climate control systems engineered for complex industrial environments and manufacturing plants.",
      },
      electrical: {
        title: "Electrical Engineering",
        description:
          "Planning, installation and modernization of advanced low- and medium-voltage electrical infrastructure.",
      },
      geothermal: {
        title: "Geothermal Systems",
        description:
          "Sustainable heating and cooling solutions that tap underground thermal energy for long-term efficiency.",
      },
    },
    introEyebrow: "Querétaro and the Bajío",
    introTitle: "HVAC engineering and energy efficiency",
    introBody:
      "At AVANTRIK, we assess how your air conditioning, ventilation and pumping systems perform on site to pinpoint energy losses and reduce operating costs.",
    introBullets: ["Design", "Installation", "Maintenance"],
    introAlt: "Packaged HVAC unit with insulated ducts on a metal frame",
    aboutCta: "More About Us",
    servicesEyebrow: "Our Expertise",
    servicesTitle: "Specialized Engineering Solutions",
    servicesSubtitle:
      "We provide end-to-end services for residential, commercial and industrial environments, delivering tailored solutions that drive performance.",
    whyEyebrow: "Why Avantrik",
    whyTitle: "Engineering backed by credentials and measurable results",
    metrics: {
      years: "Years of experience",
      savings: "Average energy savings",
      binational: "Binational operation",
      binationalValue: "MX · USA",
    },
    sectors: "Industry · Hospitals · Retail · Residential developments",
    ctaTitle: "Ready to Optimize Your Facility?",
    ctaBody:
      "Schedule a consultation with our engineering team to identify efficiency gaps and modernization opportunities.",
    ctaButton: "Start a Project",
  },
};

export default function Home() {
  const lang = useLang();
  const href = useHref();
  const t = T[lang];

  const services = (["audits", "hvac", "electrical", "geothermal"] as const).map((key) => ({
    title: t.services[key].title,
    description: t.services[key].description,
    icon: SERVICE_ICONS[key],
    href: href(key as PageKey),
  }));

  return (
    <Layout>
      <Seo page="home" title={t.title} description={t.description} />

      <HeroSection
        image="/inicio/01-azotea-chimeneas-extraccion.webp"
        mobileImage="/inicio/azotea-movil.webp"
        title={t.heroTitle}
        subtitle={t.heroSubtitle}
        ctaText={t.heroCta}
        ctaLink={href("contact")}
        secondaryCtaText={t.heroSecondaryCta}
        fade={false}
      />

      <TrabajosInicio />
      <CatalogoInicio />

      {/* Ingeniería en planta */}
      <section className="relative overflow-hidden border-y border-white/10 bg-linear-to-br from-[#1d4062] via-primary to-ink text-white">
        <div className="container mx-auto px-5 md:px-4">
          <Reveal className="max-w-xl py-12 md:w-1/2 md:py-16 md:pr-5 xl:max-w-2xl xl:py-20">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-accent">
              <MapPin className="size-4" aria-hidden="true" />
              {t.introEyebrow}
            </p>
            <h2 className="mt-4 text-balance font-heading text-3xl font-bold leading-[1.04] sm:text-4xl lg:text-5xl xl:text-6xl">
              {t.introTitle}
            </h2>
            <p className="mt-5 max-w-lg leading-relaxed text-slate-200 xl:text-lg">
              {t.introBody}
            </p>
            <ul className="my-8 flex max-w-lg justify-between divide-x divide-white/20">
              {t.introBullets.map((label, i) => {
                const Icon = INTRO_ICONS[i];
                return (
                  <li key={label} className="flex grow flex-col items-center gap-2 px-1 text-xs font-medium sm:text-sm lg:text-base">
                    <Icon className="size-7 text-accent lg:size-8" strokeWidth={1.6} aria-hidden="true" />
                    {label}
                  </li>
                );
              })}
            </ul>
            <Button asChild size="lg" className="group h-12 rounded-sm bg-accent px-7 font-bold uppercase tracking-wide text-accent-foreground hover:bg-accent/90">
              <Link href={href("about")}>
                {t.aboutCta}
                <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </Button>
          </Reveal>
        </div>
        <div className="relative aspect-[16/10] md:absolute md:inset-y-0 md:right-0 md:aspect-auto md:w-1/2 md:[clip-path:polygon(16%_0,100%_0,100%_100%,0_100%)]">
          <img
            src="/inicio/23-unidad-paquete-ductos.webp"
            srcSet="/inicio/23-unidad-paquete-ductos.webp 720w, /inicio/unidad-paquete-ductos.webp 1600w"
            sizes="(min-width: 768px) 50vw, 100vw"
            alt={t.introAlt}
            width={1600}
            height={1200}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 size-full object-cover object-[54%_60%]"
          />
          <div className="absolute inset-0 bg-linear-to-t from-ink/40 via-transparent to-primary/20 md:bg-linear-to-r md:from-primary/45 md:to-ink/10" />
        </div>
      </section>

      {/* Calculator — protagonist */}
      <CalculatorHero />

      {/* Services Section */}
      <section className="py-20 bg-secondary/50 border-y border-border">
        <div className="container mx-auto px-4">
          <SectionHeading
            align="center"
            eyebrow={t.servicesEyebrow}
            title={t.servicesTitle}
            subtitle={t.servicesSubtitle}
            className="mb-16"
          />

          <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => (
              <StaggerItem key={service.href} className="h-full">
                <ServiceCard {...service} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Why Avantrik — credentials */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <SectionHeading
            align="center"
            eyebrow={t.whyEyebrow}
            title={t.whyTitle}
            className="mb-14"
          />
          <Stagger className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
            {[
              { value: <StatCounter to={15} suffix="+" />, label: t.metrics.years, icon: Clock },
              { value: <StatCounter to={35} suffix="%" />, label: t.metrics.savings, icon: Activity },
              { value: t.metrics.binationalValue, label: t.metrics.binational, icon: Globe2 },
            ].map((m, i) => (
              <StaggerItem key={i}>
                <div className="h-full rounded-sm border border-border bg-card p-6 text-center transition-colors hover:border-accent/40">
                  <m.icon className="mx-auto mb-3 h-7 w-7 text-accent" />
                  <div className="font-heading text-3xl font-bold text-foreground">{m.value}</div>
                  <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{m.label}</div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal className="text-center">
            <p className="text-sm uppercase tracking-widest text-muted-foreground">
              {t.sectors}
            </p>
          </Reveal>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-tech-grid opacity-40 pointer-events-none" />
        <div className="absolute inset-0 bg-brand-glow pointer-events-none" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <Reveal>
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">{t.ctaTitle}</h2>
            <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto mb-10">
              {t.ctaBody}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="group bg-accent text-accent-foreground hover:bg-accent/90 font-bold h-14 px-8 uppercase tracking-wide rounded-sm">
                <Link href={href("contact")}>
                  {t.ctaButton}
                  <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </Layout>
  );
}
