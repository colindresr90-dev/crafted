import { createFileRoute, Link } from "@tanstack/react-router";
import { ImagePlaceholder, PageHero, Section } from "@/components/primitives";

export const Route = createFileRoute("/portafolio")({
  component: Portafolio,
  head: () => ({
    meta: [
      { title: "Portafolio — A UNO 7 Studio" },
      { name: "description", content: "Casos de estudio de arquitectura e interiorismo. Cada proyecto contado como una historia." },
      { property: "og:title", content: "Portafolio — A UNO 7 Studio" },
      { property: "og:description", content: "Cada espacio cuenta una historia distinta." },
      { property: "og:url", content: "/portafolio" },
    ],
    links: [{ rel: "canonical", href: "/portafolio" }],
  }),
});

const projects = [
  { n: "01", t: "Proyecto en preparación", loc: "Ubicación · pendiente", y: "20—", tag: "Residencial", ratio: "aspect-[4/5]" },
  { n: "02", t: "Proyecto en preparación", loc: "Ubicación · pendiente", y: "20—", tag: "Interiorismo", ratio: "aspect-[3/4]" },
  { n: "03", t: "Proyecto en preparación", loc: "Ubicación · pendiente", y: "20—", tag: "Arquitectura", ratio: "aspect-[4/5]" },
  { n: "04", t: "Proyecto en preparación", loc: "Ubicación · pendiente", y: "20—", tag: "Crafted Dream", ratio: "aspect-[3/4]" },
];

function Portafolio() {
  return (
    <>
      <PageHero
        eyebrow="Portafolio"
        title={<>Cada espacio<br /><em className="not-italic text-accent">cuenta una historia.</em></>}
        intro="Desde remodelaciones interiores hasta residencias completamente nuevas, cada proyecto se documenta como un caso de estudio: historia, problema, solución, ejecución."
      />

      <div className="mx-auto max-w-[1600px] px-6 md:px-12 pb-16">
        <div className="grid gap-x-8 gap-y-24 md:grid-cols-12">
          {projects.map((p, i) => (
            <article
              key={p.n}
              className={`group ${
                i % 4 === 0 ? "md:col-span-7 md:col-start-1" :
                i % 4 === 1 ? "md:col-span-4 md:col-start-9 md:mt-32" :
                i % 4 === 2 ? "md:col-span-5 md:col-start-2" :
                "md:col-span-6 md:col-start-7 md:-mt-16"
              }`}
            >
              <Link to="/portafolio" className="block">
                <ImagePlaceholder ratio={p.ratio} label={`${p.t}`} />
                <div className="mt-6 flex items-baseline justify-between gap-4">
                  <div className="min-w-0">
                    <p className="eyebrow text-accent mb-2">{p.n} · {p.tag}</p>
                    <h2 className="font-display text-2xl md:text-3xl truncate">{p.t}</h2>
                    <p className="text-sm text-muted-foreground mt-1">{p.loc} — {p.y}</p>
                  </div>
                  <span className="text-[11px] uppercase tracking-[0.24em] shrink-0 opacity-60 group-hover:opacity-100 transition-opacity">Ver caso →</span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>

      <Section className="py-32 md:py-40 border-t border-hairline mt-16">
        <div className="grid gap-16 lg:grid-cols-12">
          <p className="eyebrow lg:col-span-3">Anatomía de un caso</p>
          <div className="lg:col-span-8 space-y-6 text-lg leading-relaxed text-muted-foreground">
            <p className="text-foreground font-display text-3xl md:text-4xl leading-[1.1]">Cada proyecto se cuenta con la misma estructura editorial.</p>
            <ul className="grid gap-3 md:grid-cols-2 pt-4">
              {["Historia", "Problema", "Solución", "Galería", "Planos", "Renders", "Antes y después", "Resultado"].map((x) => (
                <li key={x} className="border-t border-hairline pt-3 flex items-baseline gap-3">
                  <span className="text-accent font-display italic">·</span> <span className="text-foreground">{x}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
    </>
  );
}
