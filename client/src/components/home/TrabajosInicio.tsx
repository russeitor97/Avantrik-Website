import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import { useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { SectionHeading } from "@/components/ui/section-heading";
import "./trabajos-inicio.css";

const photos = [
  ["27-ventilacion-sp", 405, 540, "Equipo de ventilación S&P sobre bases de concreto", "S&P ventilation unit on concrete supports"],
  ["26-bomba-manometro", 405, 540, "Bomba en línea con manómetro", "Inline pump with pressure gauge"],
  ["21-traslado-equipo", 900, 506, "Traslado de equipo en plataforma", "Equipment on a flatbed truck"],
  ["22-izaje-grua", 406, 540, "Izaje con grúa en planta industrial", "Crane lift at an industrial plant"],
  ["23-unidad-paquete-ductos", 720, 540, "Unidad paquete con ductos aislados", "Packaged HVAC unit with insulated ducts"],
  ["24-valvula-tuberia-azotea", 320, 540, "Válvula en la tubería de una instalación en azotea", "Valve on a rooftop piping system"],
  ["08-tecnico-manejadora-azotea", 432, 540, "Técnico junto a una manejadora de aire", "Technician by an air handling unit"],
  ["10-lavado-serpentin-azotea", 432, 540, "Lavado de serpentín en azotea", "Rooftop coil cleaning"],
  ["18-maniobra-unidad-paquete", 808, 540, "Maniobra de una unidad paquete", "Moving a packaged HVAC unit"],
  ["16-bomba-agua-helada", 434, 540, "Bomba de agua helada", "Chilled water pump"],
  ["25-valvulas-tuberias-aisladas", 306, 540, "Válvulas de volante rojo en tuberías con aislamiento térmico", "Valves with red handwheels on insulated pipes"],
  ["05-tecnico-tuberia-serpentin", 432, 540, "Técnico revisando la tubería del serpentín", "Technician inspecting coil piping"],
  ["11-cabezales-serpentin", 744, 540, "Cabezales del serpentín", "Coil headers"],
  ["07-condensadora-azotea", 432, 540, "Condensadora en azotea", "Rooftop condenser"],
  ["04-equipo-avantrik-muro", 432, 540, "Equipo de climatización en muro", "Wall-mounted HVAC unit"],
  ["19-motobomba-nueva", 723, 540, "Motobomba nueva", "New motor pump"],
  ["09-tuberia-aislada-manejadora", 434, 540, "Tubería aislada de manejadora", "Insulated air handler piping"],
  ["17-valvula-y-bomba", 563, 540, "Válvula y bomba", "Valve and pump"],
  ["12-conexion-serpentin", 400, 540, "Conexiones del serpentín", "Coil connections"],
  ["06-motor-bomba-embalaje", 680, 540, "Motor de bomba en su embalaje", "Crated pump motor"],
  ["13-serpentin-limpio", 480, 540, "Serpentín limpio", "Clean coil"],
  ["15-bomba-en-linea", 475, 540, "Bomba en línea", "In-line pump"],
] as const;

export function TrabajosInicio() {
  const es = useLang() === "es";
  const [paused, setPaused] = useState(false);
  const title = es ? "Trabajos en planta" : "Industrial Projects";
  const reduceMotion = useReducedMotion();
  const [viewport, carousel] = useEmblaCarousel(
    { loop: true, dragFree: true, align: "center", duration: 22 },
    [AutoScroll({ playOnInit: false, speed: 0.8 })],
  );
  const autoplay = !paused && !reduceMotion;

  useEffect(() => {
    if (!carousel) return;
    const scroll = carousel.plugins().autoScroll;
    const start = () => scroll.play(400);
    const resume = () => scroll.play(3500);
    if (autoplay) {
      start();
      carousel.on("reInit", start).on("pointerUp", resume);
    }
    return () => {
      carousel.off("reInit", start).off("pointerUp", resume);
      scroll.stop();
    };
  }, [carousel, autoplay]);

  function move(direction: "prev" | "next") {
    if (!carousel) return;
    const scroll = carousel.plugins().autoScroll;
    scroll.stop();
    if (direction === "prev") carousel.scrollPrev(!!reduceMotion);
    else carousel.scrollNext(!!reduceMotion);
    if (autoplay) scroll.play(3500);
  }

  return (
    <section className="bg-ink pt-10 md:pt-14" aria-label={title}>
      <SectionHeading
        light
        align="center"
        title={title}
        className="mb-6 px-[4.75rem] text-balance sm:px-4 md:mb-8 max-sm:[&>h2]:text-[clamp(1.125rem,6vw,1.875rem)]"
      />
      <div className="relative">
        <div ref={viewport} className="relative overflow-hidden touch-pan-y">
          <div className="flex">
            {photos.map(([name, width, height, altEs, altEn]) => (
              <img
                key={name}
                src={`/inicio/${name}.webp`}
                alt={es ? altEs : altEn}
                width={width}
                height={height}
                loading="lazy"
                decoding="async"
                className="mr-3 h-[clamp(11rem,20vw,17rem)] w-auto max-w-none shrink-0 rounded-sm"
              />
            ))}
          </div>
          <button
            type="button"
            className="absolute inset-0 cursor-grab active:cursor-grabbing focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent motion-reduce:hidden"
            aria-label={es ? "Pausar la hilera de fotos" : "Pause photo strip"}
            aria-pressed={paused}
            onClick={() => setPaused(value => !value)}
          />
        </div>
        <button
          type="button"
          className="work-strip-arrow left-3 md:left-6"
          aria-label={es ? "Foto anterior" : "Previous photo"}
          onClick={() => move("prev")}
        >
          <ChevronLeft aria-hidden="true" />
        </button>
        <button
          type="button"
          className="work-strip-arrow right-3 md:right-6"
          aria-label={es ? "Foto siguiente" : "Next photo"}
          onClick={() => move("next")}
        >
          <ChevronRight aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
