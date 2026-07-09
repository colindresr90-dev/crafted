import { createFileRoute, Link } from "@tanstack/react-router";
import { ImagePlaceholder, Section } from "@/components/primitives";
import proj1 from "@/assets/projects/proj1.png.asset.json";
import proj2 from "@/assets/projects/proj2.png.asset.json";
import proj3 from "@/assets/projects/proj3.png.asset.json";
import proj4 from "@/assets/projects/proj4.png.asset.json";
import proj5 from "@/assets/projects/proj5.png.asset.json";
import proj8 from "@/assets/projects/proj8.jpg.asset.json";
import proj10 from "@/assets/projects/proj10.jpg.asset.json";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "A UNO 7 Studio — Creamos espacios que evolucionan contigo" },
      { name: "description", content: "Arquitectura, interiorismo y visualización. Diseñamos escenarios para la vida, no solo casas." },
      { property: "og:title", content: "A UNO 7 Studio" },
      { property: "og:description", content: "Creamos espacios que evolucionan contigo." },
      { property: "og:url", content: "/" },
      { property: "og:image", content: proj2.url },
      { name: "twitter:image", content: proj2.url },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-dvh flex flex-col">
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 pt-32 md:pt-40 pb-12 mx-auto max-w-[1600px] w-full px-6 md:px-12">
          <div className="lg:col-span-7 flex flex-col justify-end">
            <p className="eyebrow mb-8">A UNO 7 Studio — Est. Arquitectura & Interiorismo</p>
            <h1 className="font-display text-[12vw] md:text-[7.5vw] lg:text-[6vw] leading-[0.94] tracking-[-0.02em]">
              Creamos espacios<br />
              <em className="not-italic text-accent">que evolucionan</em><br />
              contigo.
            </h1>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 flex flex-col justify-end">
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-md">
              Diseñamos arquitectura e interiorismo para personas que buscan mucho más que una casa bonita: un espacio que refleje quiénes son hoy y quiénes quieren llegar a ser.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-8">
              <Link to="/contacto" className="text-[11px] uppercase tracking-[0.24em] border-b border-foreground pb-1">
                Agendar una asesoría
              </Link>
              <Link to="/portafolio" className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground hover:text-foreground border-b border-transparent hover:border-foreground pb-1 transition-colors">
                Ver proyectos →
              </Link>
            </div>
          </div>
        </div>
        <div className="mx-auto max-w-[1600px] w-full px-6 md:px-12 pb-12">
          <ImagePlaceholder ratio="aspect-[16/7]" src={proj2.url} alt="Residencia contemporánea al atardecer" />
        </div>
      </section>

      {/* EVOLUCIONAR */}
      <Section className="py-32 md:py-48">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-8">01 — Manifiesto</p>
            <h2 className="font-display text-4xl md:text-6xl leading-[1.02]">
              Una casa debería evolucionar contigo.
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 space-y-6 text-lg leading-relaxed text-muted-foreground">
            <p>Muchas viviendas dejan de responder a las nuevas etapas de vida de quienes las habitan. Los espacios cambian de tamaño, la familia crece, aparecen nuevas necesidades y, con el tiempo, el hogar deja de sentirse propio.</p>
            <p className="text-foreground">En A UNO 7 creemos que la arquitectura debe adaptarse a las personas, no al contrario.</p>
            <p>Diseñamos espacios que acompañan tu forma de vivir hoy y que siguen teniendo sentido mañana.</p>
          </div>
        </div>
      </Section>

      {/* FILOSOFIA */}
      <Section className="py-32 md:py-48">
        <div className="mb-20 md:mb-28 grid gap-8 lg:grid-cols-12 items-end">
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

      {/* DIFERENCIADOR con imagen full bleed */}
      <section className="py-32 md:py-48 bg-graphite text-background">
        <Section>
          <div className="grid gap-16 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <ImagePlaceholder ratio="aspect-[4/5]" src={proj3.url} alt="Interior con cocina de madera y luz cálida" />
            </div>
            <div className="lg:col-span-5 lg:col-start-8 order-1 lg:order-2">
              <p className="eyebrow mb-8" style={{ color: "#8a7b66" }}>03 — Diferenciador</p>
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
            { n: "A", t: "Design", d: "Aquí descubrimos cómo quieres vivir. Analizamos tus necesidades, definimos el estilo del proyecto y convertimos ideas en conceptos claros mediante distribución, materialidad y visualización." },
            { n: "1", t: "Development", d: "Convertimos el diseño en documentación técnica. Cada plano, detalle constructivo y especificación queda preparado para que la ejecución ocurra sin improvisaciones." },
            { n: "7", t: "Execution", d: "El proyecto cobra vida. Trabajamos junto a aliados estratégicos para garantizar que el resultado construido sea fiel al diseño aprobado." },
          ].map((s, i) => (
            <div key={s.n} className={`grid gap-8 lg:grid-cols-12 items-center ${i % 2 ? "lg:[direction:rtl]" : ""}`}>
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

      {/* SERVICIOS */}
      <section className="py-32 md:py-48 border-t border-hairline">
        <Section>
          <div className="mb-20 grid gap-8 lg:grid-cols-12 items-end">
            <p className="eyebrow lg:col-span-3">05 — Servicios</p>
            <h2 className="lg:col-span-9 font-display text-5xl md:text-7xl">Tres formas de trabajar juntos.</h2>
          </div>

          <div className="divide-y divide-hairline border-y border-hairline">
            {[
              { name: "Essentials", type: "Interiorismo", d: "Transformamos espacios existentes mediante diseño interior personalizado. Ideal para quienes desean renovar su hogar sin comenzar desde cero." },
              { name: "Living", type: "Arquitectura", d: "Diseñamos viviendas completamente nuevas desde la conceptualización hasta la documentación técnica." },
              { name: "Crafted Dream", type: "Arquitectura + Interiorismo", d: "La experiencia más completa de A UNO 7. Arquitectura, interiores, visualización y acompañamiento integrados bajo una sola visión creativa." },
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
              <p className="eyebrow mb-8" style={{ color: "#8a7b66" }}>06 — Visualización</p>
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

      {/* PORTAFOLIO TEASER — nuevo diseño editorial */}
      <section className="py-32 md:py-48 bg-charcoal text-background">
        <Section>
          <div className="mb-20 grid gap-8 lg:grid-cols-12 items-end">
            <div className="lg:col-span-7">
              <p className="eyebrow mb-8" style={{ color: "#8a7b66" }}>07 — Portafolio</p>
              <h2 className="font-display text-5xl md:text-7xl leading-[1.02]">
                Cada espacio cuenta<br /><em className="not-italic text-accent">una historia distinta.</em>
              </h2>
            </div>
            <p className="lg:col-span-4 lg:col-start-9 text-background/60 text-lg">
              Desde remodelaciones interiores hasta residencias completamente nuevas, cada proyecto refleja la personalidad de quienes lo habitan.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-12">
            <Link to="/portafolio" className="group md:col-span-7 block">
              <figure className="figure-frame aspect-[16/11]">
                <img src={proj4.url} alt="Residencia principal" loading="lazy" />
              </figure>
              <div className="mt-6 flex items-baseline justify-between gap-6">
                <div className="min-w-0">
                  <p className="eyebrow mb-2" style={{ color: "#8a7b66" }}>01 · Crafted Dream</p>
                  <h3 className="font-display text-3xl md:text-4xl truncate">Casa Mirador</h3>
                </div>
                <span className="text-[11px] uppercase tracking-[0.24em] text-background/50 shrink-0">San Salvador · 20—</span>
              </div>
            </Link>

            <Link to="/portafolio" className="group md:col-span-5 md:mt-24 block">
              <figure className="figure-frame aspect-[4/5]">
                <img src={proj5.url} alt="Interior residencial" loading="lazy" />
              </figure>
              <div className="mt-6 flex items-baseline justify-between gap-6">
                <div className="min-w-0">
                  <p className="eyebrow mb-2" style={{ color: "#8a7b66" }}>02 · Interiorismo</p>
                  <h3 className="font-display text-3xl md:text-4xl truncate">Proyecto Almendro</h3>
                </div>
                <span className="text-[11px] uppercase tracking-[0.24em] text-background/50 shrink-0">20—</span>
              </div>
            </Link>

            <Link to="/portafolio" className="group md:col-span-5 md:col-start-2 block">
              <figure className="figure-frame aspect-[4/5]">
                <img src={proj8.url} alt="Detalle arquitectónico" loading="lazy" />
              </figure>
              <div className="mt-6 flex items-baseline justify-between gap-6">
                <div className="min-w-0">
                  <p className="eyebrow mb-2" style={{ color: "#8a7b66" }}>03 · Arquitectura</p>
                  <h3 className="font-display text-3xl md:text-4xl truncate">Residencia Roble</h3>
                </div>
                <span className="text-[11px] uppercase tracking-[0.24em] text-background/50 shrink-0">20—</span>
              </div>
            </Link>

            <Link to="/portafolio" className="group md:col-span-6 md:col-start-7 md:-mt-16 block">
              <figure className="figure-frame aspect-[16/11]">
                <img src={proj10.url} alt="Espacio interior" loading="lazy" />
              </figure>
              <div className="mt-6 flex items-baseline justify-between gap-6">
                <div className="min-w-0">
                  <p className="eyebrow mb-2" style={{ color: "#8a7b66" }}>04 · Interiorismo</p>
                  <h3 className="font-display text-3xl md:text-4xl truncate">Casa Serena</h3>
                </div>
                <span className="text-[11px] uppercase tracking-[0.24em] text-background/50 shrink-0">20—</span>
              </div>
            </Link>
          </div>

          <div className="mt-20">
            <Link to="/portafolio" className="text-[11px] uppercase tracking-[0.24em] border-b border-background pb-1">
              Ver portafolio completo →
            </Link>
          </div>
        </Section>
      </section>

      {/* CTA */}
      <section className="border-t border-hairline py-32 md:py-48">
        <Section>
          <div className="max-w-4xl">
            <p className="eyebrow mb-8">Agenda</p>
            <h2 className="font-display text-5xl md:text-7xl leading-[1.02]">
              Tu proyecto merece algo más que un plano.
            </h2>
            <p className="mt-10 text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
              Agenda una reunión con nuestro equipo y descubre cómo podemos transformar la manera en que vivirás tu espacio.
            </p>
            <div className="mt-12">
              <Link to="/contacto" className="text-[11px] uppercase tracking-[0.24em] border-b border-foreground pb-1">
                Agendar una asesoría
              </Link>
            </div>
          </div>
        </Section>
      </section>
    </>
  );
}
