import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ImagePlaceholder, Section } from "@/components/primitives";
import proj1 from "@/assets/projects/proj1.png.asset.json";
import proj2 from "@/assets/projects/proj2.png.asset.json";
import proj3 from "@/assets/projects/proj3.png.asset.json";
import proj4 from "@/assets/projects/proj4.png.asset.json";
import proj5 from "@/assets/projects/proj5.png.asset.json";
import proj6 from "@/assets/projects/proj6.png.asset.json";
import proj7 from "@/assets/projects/proj7.png.asset.json";
import proj8 from "@/assets/projects/proj8.jpg.asset.json";
import proj10 from "@/assets/projects/proj10.jpg.asset.json";
import proj11 from "@/assets/projects/proj11.jpg.asset.json";
import proj12 from "@/assets/projects/proj12.jpg.asset.json";
import tJavier from "@/assets/team/JAVIER_ARGUETA.png.asset.json";
import tFanny from "@/assets/team/FANNY_DEL_CID.png.asset.json";
import tValeria from "@/assets/team/VALERIA_GUERRERO.png.asset.json";
import tKarla from "@/assets/team/KARLA_CIERRA.png.asset.json";
import tNatalia from "@/assets/team/NATALIA_ESCOBAR.png.asset.json";
import tYeison from "@/assets/team/YEISON_MEJIA.png.asset.json";
import tRodrigo from "@/assets/team/RODRIGO_ARGUETA.png.asset.json";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "A UNO 7 Studio — Creamos espacios que evolucionan contigo" },
      { name: "description", content: "Arquitectura, interiorismo y visualización. Diseñamos escenarios para la vida, no solo casas." },
      { property: "og:title", content: "A UNO 7 Studio — Creamos espacios que evolucionan contigo" },
      { property: "og:description", content: "Arquitectura, interiorismo y visualización. Diseñamos escenarios para la vida, no solo casas." },
      { property: "og:url", content: "/" },
      { property: "og:image", content: proj2.url },
      { name: "twitter:image", content: proj2.url },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

const heroSlides = [
  { img: proj2.url, name: "Casa Mirador", loc: "San Salvador" },
  { img: proj4.url, name: "Casa Serena", loc: "San Benito" },
  { img: proj10.url, name: "Villa Ceibo", loc: "Antiguo Cuscatlán" },
  { img: proj3.url, name: "Proyecto Almendro", loc: "La Libertad" },
];

const carouselProjects = [
  { n: "01", t: "Casa Mirador", loc: "San Salvador", tag: "Crafted Dream", img: proj2.url },
  { n: "02", t: "Proyecto Almendro", loc: "La Libertad", tag: "Interiorismo", img: proj3.url },
  { n: "03", t: "Residencia Roble", loc: "Santa Tecla", tag: "Arquitectura", img: proj1.url },
  { n: "04", t: "Casa Serena", loc: "San Benito", tag: "Crafted Dream", img: proj4.url },
  { n: "05", t: "Estudio Ébano", loc: "Escalón", tag: "Interiorismo", img: proj5.url },
  { n: "06", t: "Villa Ceibo", loc: "Antiguo Cuscatlán", tag: "Arquitectura", img: proj10.url },
  { n: "07", t: "Casa Palma", loc: "Costa del Sol", tag: "Crafted Dream", img: proj11.url },
  { n: "08", t: "Proyecto Cedro", loc: "San Salvador", tag: "Interiorismo", img: proj12.url },
];

const team = [
  { title: "Arq.", name: "Javier Argueta", role: "Director", img: tJavier.url },
  { title: "Arq.", name: "Fanny Del Cid", role: "Arquitectura", img: tFanny.url },
  { title: "Arq.", name: "Valeria Guerrero", role: "Interiorismo", img: tValeria.url },
  { title: "Arq.", name: "Karla Cierra", role: "Visualización", img: tKarla.url },
  { title: "Arq.", name: "Natalia Escobar", role: "Diseño", img: tNatalia.url },
  { title: "Arq.", name: "Yeison Mejía", role: "Desarrollo Técnico", img: tYeison.url },
  { title: "Lic.", name: "Rodrigo Argueta", role: "Operaciones", img: tRodrigo.url },
];

const timeline = [
  { w: "Semana 1", t: "Onboarding", d: "Kick off, visita al lugar, definición de presupuesto y estilo, levantamiento o entrega de planos." },
  { w: "Semana 2 — 3", t: "Alineación Creativa 2D", d: "Propuesta, revisión, ajustes y aprobación de distribución 2D." },
  { w: "Semana 4 — 6", t: "Alineación Creativa 3D", d: "Modelado, revisión y ajustes de distribución espacial y diseño integral." },
  { w: "Semana 7 — 8", t: "Visualización de Proyecto", d: "Visualización arquitectónica, revisión integral y aprobación de materialidad." },
  { w: "Semana 9 — 10", t: "Entrega Final de Diseño", d: "Elaboración de planos, listado de compras y entrega final." },
];

function Home() {
  const [slide, setSlide] = useState(0);
  const [projSlide, setProjSlide] = useState(0);
  const projRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const id = setInterval(() => setSlide((s) => (s + 1) % heroSlides.length), 6500);
    return () => clearInterval(id);
  }, []);

  const scrollCarousel = (dir: 1 | -1) => {
    const el = projRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const step = card ? card.offsetWidth + 32 : 400;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
    setProjSlide((s) => Math.max(0, Math.min(carouselProjects.length - 1, s + dir)));
  };

  return (
    <>
      {/* HERO — Full-bleed carousel */}
      <section className="relative h-dvh min-h-[640px] w-full overflow-hidden bg-ink text-background">
        {heroSlides.map((s, i) => (
          <div
            key={s.img}
            className="absolute inset-0 transition-opacity duration-[1600ms] ease-out"
            style={{ opacity: i === slide ? 1 : 0 }}
            aria-hidden={i !== slide}
          >
            <img src={s.img} alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/50 to-ink/95" />
            <div className="absolute inset-0 bg-gradient-to-r from-ink/60 via-transparent to-transparent" />
          </div>
        ))}

        {/* Overlay content */}
        <div className="relative h-full flex flex-col">
          <div className="flex-1" />
          <div className="mx-auto max-w-[1600px] w-full px-6 md:px-12 pb-14 md:pb-16">
            <p className="eyebrow mb-6 text-background/80">A UNO 7 Studio · Est. Arquitectura & Interiorismo</p>
            <h1 className="font-display text-[13vw] md:text-[8vw] lg:text-[6.6vw] leading-[0.94] tracking-[-0.02em] max-w-[16ch]">
              Creamos espacios <em className="not-italic text-accent">que evolucionan</em> contigo.
            </h1>
            <div className="mt-10 flex flex-wrap items-center gap-8">
              <Link to="/contacto" className="text-[11px] uppercase tracking-[0.24em] border-b border-background pb-1">
                Agendar una asesoría
              </Link>
              <Link to="/portafolio" className="text-[11px] uppercase tracking-[0.24em] text-background/70 hover:text-background border-b border-transparent hover:border-background pb-1 transition-colors">
                Ver proyectos →
              </Link>
            </div>
          </div>

          {/* Bottom bar — like Sims Hilditch */}
          <div className="relative border-t border-background/20">
            <div className="mx-auto max-w-[1600px] w-full px-6 md:px-12 flex items-center justify-between h-14">
              <p className="text-[11px] uppercase tracking-[0.28em] text-background/85 truncate">
                {heroSlides[slide].name} · <span className="text-background/55">{heroSlides[slide].loc}</span>
              </p>
              <div className="flex items-center gap-6">
                <div className="hidden md:flex items-center gap-2">
                  {heroSlides.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setSlide(i)}
                      aria-label={`Slide ${i + 1}`}
                      className="h-[2px] transition-all"
                      style={{
                        width: i === slide ? 28 : 14,
                        background: i === slide ? "#f2efe8" : "rgba(242,239,232,0.4)",
                      }}
                    />
                  ))}
                </div>
                <Link to="/portafolio" className="text-[11px] uppercase tracking-[0.28em] text-background/85 hover:text-background">
                  Todos los proyectos
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Arrows */}
        <button
          onClick={() => setSlide((s) => (s - 1 + heroSlides.length) % heroSlides.length)}
          aria-label="Anterior"
          className="hidden md:grid absolute left-4 top-1/2 -translate-y-1/2 h-11 w-11 place-items-center text-background/80 hover:text-background border border-background/25 hover:border-background/60 backdrop-blur-sm"
        >
          ‹
        </button>
        <button
          onClick={() => setSlide((s) => (s + 1) % heroSlides.length)}
          aria-label="Siguiente"
          className="hidden md:grid absolute right-4 top-1/2 -translate-y-1/2 h-11 w-11 place-items-center text-background/80 hover:text-background border border-background/25 hover:border-background/60 backdrop-blur-sm"
        >
          ›
        </button>
      </section>

      {/* EVOLUCIONAR */}
      <Section className="pt-24 pb-16 md:pt-32 md:pb-20">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-8">01 — Manifiesto</p>
            <h2 className="font-display text-4xl md:text-6xl leading-[1.02]">
              Una casa debería evolucionar contigo.
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 space-y-6 text-lg leading-relaxed text-muted-foreground">
            <p>Ayudamos a familias que sienten que su espacio ya no refleja su estilo de vida, a habitar un hogar que los represente plenamente — a través de nuestro sistema A · UNO · 7.</p>
            <p className="text-foreground">En A UNO 7 creemos que la arquitectura debe adaptarse a las personas, no al contrario.</p>
            <p>Diseñamos espacios que acompañan tu forma de vivir hoy y que siguen teniendo sentido mañana.</p>
          </div>
        </div>
      </Section>

      {/* FILOSOFIA */}
      <Section className="pt-8 pb-24 md:pt-12 md:pb-32">
        <div className="mb-14 md:mb-18 grid gap-8 lg:grid-cols-12 items-end">
          <div className="lg:col-span-6">
            <p className="eyebrow mb-8">02 — Filosofía</p>
            <h2 className="font-display text-5xl md:text-7xl">Diseño con propósito.</h2>
          </div>
          <p className="lg:col-span-5 lg:col-start-8 text-muted-foreground text-lg">
            Tres pilares sostienen cada proyecto. Cada uno con la misma exigencia. Ninguno subordinado al otro.
          </p>
        </div>

        <div className="grid gap-16 md:gap-8 md:grid-cols-3">
          {[
            { n: "i.", t: "Funcionalidad", d: "Diseñamos espacios pensados para facilitar la vida diaria y mejorar la forma en que las personas habitan cada ambiente." },
            { n: "ii.", t: "Estética", d: "Buscamos una arquitectura contemporánea, limpia y atemporal, donde cada detalle tenga una razón de existir." },
            { n: "iii.", t: "Sostenibilidad", d: "Seleccionamos soluciones que aporten eficiencia, durabilidad y valor a largo plazo para cada proyecto." },
          ].map((p) => (
            <article key={p.t} className="border-t border-hairline pt-8">
              <p className="font-display italic text-2xl text-accent mb-6">{p.n}</p>
              <h3 className="font-display text-3xl mb-4">{p.t}</h3>
              <p className="text-muted-foreground leading-relaxed">{p.d}</p>
            </article>
          ))}
        </div>
      </Section>

      {/* DIFERENCIADOR */}
      <section className="py-32 md:py-48 bg-graphite text-background">
        <Section>
          <div className="grid gap-16 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <ImagePlaceholder ratio="aspect-[4/5]" src={proj3.url} alt="Interior con cocina de madera y luz cálida" />
            </div>
            <div className="lg:col-span-5 lg:col-start-8 order-1 lg:order-2">
              <p className="eyebrow mb-8" style={{ color: "#c4b59a" }}>03 — Diferenciador</p>
              <h2 className="font-display text-4xl md:text-6xl leading-[1.02]">
                No diseñamos casas.<br />
                <em className="not-italic text-accent">Diseñamos escenarios</em> para la vida.
              </h2>
              <div className="mt-10 space-y-5 text-background/70 text-lg leading-relaxed">
                <p>Mientras otros estudios entregan planos, nosotros construimos una experiencia completa donde cada decisión responde a un propósito.</p>
                <p>Nuestro proceso permite visualizar el proyecto antes de construirlo, reducir incertidumbre y asegurar que arquitectura, interiores y ejecución hablen el mismo lenguaje.</p>
              </div>
            </div>
          </div>
        </Section>
      </section>

      {/* A-1-7 METHOD */}
      <Section className="py-32 md:py-48">
        <div className="mb-20 grid gap-8 lg:grid-cols-12 items-end">
          <p className="eyebrow lg:col-span-3">04 — Metodología</p>
          <h2 className="lg:col-span-9 font-display text-5xl md:text-7xl">The A—1—7 Method.</h2>
        </div>

        <div className="space-y-24 md:space-y-32">
          {[
            { n: "Λ", t: "Design", d: "Aquí descubrimos cómo quieres vivir. Analizamos tus necesidades, definimos el estilo del proyecto y convertimos ideas en conceptos claros mediante distribución, materialidad y visualización. Ves tu hogar antes de construirlo." },
            { n: "1", t: "Development", d: "Convertimos el diseño en documentación técnica. Cada plano, detalle constructivo y especificación queda preparado para que la ejecución ocurra sin improvisaciones." },
            { n: "7", t: "Execution", d: "El proyecto cobra vida. Trabajamos junto a aliados estratégicos para garantizar que el resultado construido sea fiel al diseño aprobado. Hacemos que vivas en los renders." },
          ].map((s, i) => (
            <div key={s.t} className={`grid gap-8 lg:grid-cols-12 items-center ${i % 2 ? "lg:[direction:rtl]" : ""}`}>
              <div className="lg:col-span-4 lg:[direction:ltr]">
                <p className="font-display text-[22vw] md:text-[14vw] lg:text-[11vw] leading-none text-accent/80">{s.n}</p>
              </div>
              <div className="lg:col-span-5 lg:col-start-7 lg:[direction:ltr]">
                <p className="eyebrow mb-5">Etapa · 0{i + 1}</p>
                <h3 className="font-display text-4xl md:text-5xl mb-6">{s.t}</h3>
                <p className="text-muted-foreground text-lg leading-relaxed">{s.d}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* TIMELINE — from PDF */}
      <section className="py-32 md:py-48 bg-charcoal text-background">
        <Section>
          <div className="mb-16 grid gap-8 lg:grid-cols-12 items-end">
            <p className="eyebrow lg:col-span-3" style={{ color: "#c4b59a" }}>05 — Cronograma tipo</p>
            <h2 className="lg:col-span-9 font-display text-5xl md:text-7xl leading-[1.02]">
              Diez semanas de diseño.<br /><em className="not-italic text-accent">Cinco etapas claras.</em>
            </h2>
          </div>

          <div className="grid gap-px bg-background/10 md:grid-cols-5 border border-background/10">
            {timeline.map((t) => (
              <div key={t.t} className="bg-charcoal p-8 md:p-10">
                <p className="text-[10px] uppercase tracking-[0.28em] mb-6" style={{ color: "#c4b59a" }}>{t.w}</p>
                <h3 className="font-display text-2xl md:text-3xl mb-4 leading-[1.1]">{t.t}</h3>
                <p className="text-background/60 text-sm leading-relaxed">{t.d}</p>
              </div>
            ))}
          </div>

          <p className="mt-10 text-sm text-background/50 max-w-2xl">
            Cada fase inicia una vez aprobado el entregable de la etapa anterior. Los tiempos están sujetos al feedback del cliente y a los pagos correspondientes.
          </p>
        </Section>
      </section>

      {/* SERVICIOS */}
      <section className="py-32 md:py-48 border-t border-hairline">
        <Section>
          <div className="mb-20 grid gap-8 lg:grid-cols-12 items-end">
            <p className="eyebrow lg:col-span-3">06 — Design Collection</p>
            <h2 className="lg:col-span-9 font-display text-5xl md:text-7xl">Tres formas de trabajar juntos.</h2>
          </div>

          <div className="divide-y divide-hairline border-y border-hairline">
            {[
              { name: "Essentials", type: "Interiorismo", d: "Transformamos tu espacio actual en un lugar que sí refleja quién eres hoy." },
              { name: "Living", type: "Arquitectura", d: "Creamos espacios desde cero pensados para vivir mejor, no solo para habitar." },
              { name: "Crafted Dream", type: "Arquitectura + Interiores", d: "Creamos tu proyecto de principio a fin, alineando arquitectura e interiores en una sola visión." },
            ].map((s, i) => (
              <Link key={s.name} to="/servicios" className="group grid gap-6 md:grid-cols-12 py-10 md:py-14 items-baseline hover:bg-paper/60 transition-colors -mx-6 md:-mx-12 px-6 md:px-12">
                <p className="md:col-span-1 eyebrow">0{i + 1}</p>
                <h3 className="md:col-span-4 font-display text-3xl md:text-5xl">{s.name}</h3>
                <p className="md:col-span-2 eyebrow text-accent">{s.type}</p>
                <p className="md:col-span-4 text-muted-foreground leading-relaxed">{s.d}</p>
                <span className="md:col-span-1 text-right text-[11px] uppercase tracking-[0.24em] opacity-0 group-hover:opacity-100 transition-opacity">Ver →</span>
              </Link>
            ))}
          </div>
        </Section>
      </section>

      {/* VISUALIZACION */}
      <section className="py-32 md:py-48 bg-ink text-background">
        <Section>
          <div className="grid gap-16 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5">
              <p className="eyebrow mb-8" style={{ color: "#c4b59a" }}>07 — Visualización</p>
              <h2 className="font-display text-5xl md:text-7xl leading-[1.02]">
                Visualiza antes<br />de construir.
              </h2>
              <p className="mt-10 text-lg leading-relaxed opacity-70 max-w-md">
                Cada proyecto se desarrolla mediante modelado tridimensional y renders fotorrealistas. Toma decisiones con confianza antes de iniciar la construcción, reduciendo cambios inesperados y optimizando tiempos y recursos.
              </p>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <ImagePlaceholder ratio="aspect-[4/3]" src={proj1.url} alt="Render fotorrealista al atardecer" />
            </div>
          </div>
        </Section>
      </section>

      {/* PORTAFOLIO CARRUSEL */}
      <section className="py-32 md:py-48 bg-graphite text-background overflow-hidden">
        <Section>
          <div className="mb-16 grid gap-8 lg:grid-cols-12 items-end">
            <div className="lg:col-span-7">
              <p className="eyebrow mb-8" style={{ color: "#c4b59a" }}>08 — Portafolio</p>
              <h2 className="font-display text-5xl md:text-7xl leading-[1.02]">
                Cada espacio cuenta<br /><em className="not-italic text-accent">una historia distinta.</em>
              </h2>
            </div>
            <p className="lg:col-span-4 lg:col-start-9 text-background/60 text-lg">
              Desliza para explorar una selección de proyectos recientes.
            </p>
          </div>
        </Section>

        <div className="relative">
          <div
            ref={projRef}
            className="flex gap-8 overflow-x-auto snap-x snap-mandatory pl-6 md:pl-12 pr-6 md:pr-12 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {carouselProjects.map((p) => (
              <Link
                to="/portafolio"
                key={p.n}
                data-card
                className="group snap-start shrink-0 w-[82vw] sm:w-[52vw] lg:w-[38vw] xl:w-[32vw] block"
              >
                <figure className="figure-frame aspect-[4/5]">
                  <img src={p.img} alt={p.t} loading="lazy" />
                </figure>
                <div className="mt-5 grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4">
                  <div className="min-w-0">
                    <p className="eyebrow mb-2" style={{ color: "#c4b59a" }}>{p.n} · {p.tag}</p>
                    <h3 className="font-display text-2xl md:text-3xl truncate">{p.t}</h3>
                    <p className="text-sm text-background/55 mt-1 truncate">{p.loc}</p>
                  </div>
                  <span className="text-[11px] uppercase tracking-[0.24em] text-background/50 group-hover:text-background transition-colors shrink-0">Ver →</span>
                </div>
              </Link>
            ))}
          </div>

          <Section className="mt-12 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={() => scrollCarousel(-1)}
                aria-label="Anterior"
                className="h-11 w-11 grid place-items-center border border-background/30 hover:border-background/70 text-background/80 hover:text-background transition-colors"
              >
                ‹
              </button>
              <button
                onClick={() => scrollCarousel(1)}
                aria-label="Siguiente"
                className="h-11 w-11 grid place-items-center border border-background/30 hover:border-background/70 text-background/80 hover:text-background transition-colors"
              >
                ›
              </button>
              <span className="ml-4 text-[11px] uppercase tracking-[0.24em] text-background/55">
                {String(Math.min(projSlide + 1, carouselProjects.length)).padStart(2, "0")} / {String(carouselProjects.length).padStart(2, "0")}
              </span>
            </div>
            <Link to="/portafolio" className="text-[11px] uppercase tracking-[0.24em] border-b border-background pb-1">
              Ver portafolio completo →
            </Link>
          </Section>
        </div>
      </section>

      {/* TEAM */}
      <Section className="py-32 md:py-48">
        <div className="mb-16 grid gap-8 lg:grid-cols-12 items-end">
          <p className="eyebrow lg:col-span-3">09 — Meet the team</p>
          <h2 className="lg:col-span-9 font-display text-5xl md:text-7xl leading-[1.02]">
            Un estudio, siete voces.
          </h2>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {team.map((m, i) => (
            <article key={m.name} className={`border-t border-hairline pt-6 ${i === 0 ? "lg:col-span-2" : ""}`}>
              <ImagePlaceholder
                ratio={i === 0 ? "aspect-[4/5]" : "aspect-[3/4]"}
                src={m.img}
                alt={`Retrato · ${m.name}`}
              />
              <p className="eyebrow text-accent mt-6">{m.title}</p>
              <h3 className="font-display text-2xl md:text-3xl mt-1">{m.name}</h3>
              <p className="text-sm text-muted-foreground mt-1">{m.role}</p>
            </article>
          ))}
        </div>
      </Section>

      {/* ACUERDOS */}
      <section className="py-32 md:py-48 bg-paper border-y border-hairline">
        <Section>
          <div className="mb-16 grid gap-8 lg:grid-cols-12 items-end">
            <p className="eyebrow lg:col-span-3">10 — Nuestros acuerdos</p>
            <h2 className="lg:col-span-9 font-display text-4xl md:text-6xl leading-[1.02]">
              Transparencia desde el primer día.
            </h2>
          </div>
          <div className="grid gap-16 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-10">
              <div>
                <p className="eyebrow mb-4 text-accent">Para iniciar</p>
                <ul className="space-y-2 text-lg text-foreground">
                  <li>· Oferta de diseño firmada</li>
                  <li>· Pago de anticipo confirmado</li>
                </ul>
              </div>
              <div>
                <p className="eyebrow mb-4 text-accent">Formas de pago</p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="border-t border-hairline pt-4">
                    <p className="font-display text-3xl">Opción 1</p>
                    <p className="text-muted-foreground mt-2">100% inicial con 5% de descuento.</p>
                  </div>
                  <div className="border-t border-hairline pt-4">
                    <p className="font-display text-3xl">Opción 2</p>
                    <p className="text-muted-foreground mt-2">50% anticipo · 30% según avance · 20% contra entrega.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5 lg:col-start-8 space-y-6 text-muted-foreground leading-relaxed">
              <p className="eyebrow text-accent">Generalidades</p>
              <p>La aprobación por parte del cliente es fundamental para cumplir cada etapa. Nuestra comunicación es a través de llamadas, correos y WhatsApp.</p>
              <p>Horario de atención: lunes a viernes, 8:30 am — 6:30 pm. Las revisiones pueden ser presenciales o virtuales.</p>
              <p>Incluye hasta <span className="text-foreground">3 rondas de ajustes</span> en la etapa de diseño. Ajustes adicionales se cotizan por separado.</p>
              <p className="text-sm">Lo que no está incluido en la etapa de diseño se puede ofertar por separado: ingenierías, estudios especializados, levantamientos topográficos, trámites, ejecución y presupuesto de obra.</p>
            </div>
          </div>
        </Section>
      </section>

      {/* SIGNATURE ADDS — dark background (swapped) */}
      <section className="py-32 md:py-48 bg-ink text-background">
        <Section>
          <div className="mb-16 grid gap-8 lg:grid-cols-12 items-end">
            <p className="eyebrow lg:col-span-3" style={{ color: "#c4b59a" }}>11 — Signature Adds</p>
            <h2 className="lg:col-span-9 font-display text-4xl md:text-6xl leading-[1.02]">
              Extras a la medida.
            </h2>
          </div>
          <div className="grid gap-px bg-background/10 sm:grid-cols-2 lg:grid-cols-5 border border-background/10">
            {[
              { t: "Arch Viz", d: "Visualización arquitectónica adicional o extendida." },
              { t: "Signature Branding", d: "Identidad visual y sensorial de la vivienda." },
              { t: "Personal Shopper", d: "Curaduría y compra directa de mobiliario y piezas." },
              { t: "Post Styling", d: "Puesta en escena final del espacio construido." },
              { t: "Design Consulting", d: "Consultoría independiente de diseño y espacialidad." },
            ].map((s) => (
              <div key={s.t} className="bg-ink p-8">
                <h3 className="font-display text-2xl mb-3">{s.t}</h3>
                <p className="text-sm text-background/60 leading-relaxed">{s.d}</p>
              </div>
            ))}
          </div>
        </Section>
      </section>

      {/* CTA — light background (swapped) */}
      <section className="border-t border-hairline py-32 md:py-48 bg-paper">
        <Section>
          <div className="max-w-4xl">
            <p className="eyebrow mb-8 text-accent">¿Empezamos?</p>
            <h2 className="font-display text-5xl md:text-7xl leading-[1.02]">
              Tu proyecto merece algo más que un plano.
            </h2>
            <p className="mt-10 text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
              Agenda una reunión con nuestro equipo y descubre cómo podemos transformar la manera en que vivirás tu espacio.
            </p>
            <div className="mt-12 flex flex-wrap items-center gap-8">
              <Link to="/contacto" className="text-[11px] uppercase tracking-[0.24em] border-b border-foreground pb-1">
                Agendar una asesoría
              </Link>
              <a href="tel:+50376967100" className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground hover:text-foreground border-b border-transparent hover:border-foreground pb-1 transition-colors">
                +503 7696 7100
              </a>
            </div>
          </div>
        </Section>
      </section>
    </>
  );
}
