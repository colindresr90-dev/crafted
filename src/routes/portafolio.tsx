import { createFileRoute, Link } from "@tanstack/react-router";
import { ImagePlaceholder, PageHero, Section } from "@/components/primitives";
import p1 from "@/assets/projects/proj1.png.asset.json";
import p2 from "@/assets/projects/proj2.png.asset.json";
import p3 from "@/assets/projects/proj3.png.asset.json";
import p4 from "@/assets/projects/proj4.png.asset.json";
import p5 from "@/assets/projects/proj5.png.asset.json";
import p6 from "@/assets/projects/proj6.png.asset.json";
import p7 from "@/assets/projects/proj7.png.asset.json";
import p8 from "@/assets/projects/proj8.jpg.asset.json";
import p9 from "@/assets/projects/proj9.jpg.asset.json";
import p10 from "@/assets/projects/proj10.jpg.asset.json";
import p11 from "@/assets/projects/proj11.jpg.asset.json";
import p12 from "@/assets/projects/proj12.jpg.asset.json";

export const Route = createFileRoute("/portafolio")({
  component: Portafolio,
  head: () => ({
    meta: [
      { title: "Portafolio — A UNO 7 Studio" },
      { name: "description", content: "Casos de estudio de arquitectura e interiorismo. Cada proyecto contado como una historia." },
      { property: "og:title", content: "Portafolio — A UNO 7 Studio" },
      { property: "og:description", content: "Cada espacio cuenta una historia distinta." },
      { property: "og:url", content: "/portafolio" },
      { property: "og:image", content: p4.url },
      { name: "twitter:image", content: p4.url },
    ],
    links: [{ rel: "canonical", href: "/portafolio" }],
  }),
});

const projects = [
  { n: "01", t: "Casa Mirador", loc: "San Salvador", y: "2025", tag: "Crafted Dream", img: p2.url, size: "wide" },
  { n: "02", t: "Proyecto Almendro", loc: "La Libertad", y: "2025", tag: "Interiorismo", img: p3.url, size: "tall" },
  { n: "03", t: "Residencia Roble", loc: "Santa Tecla", y: "2024", tag: "Arquitectura", img: p1.url, size: "tall" },
  { n: "04", t: "Casa Serena", loc: "San Benito", y: "2024", tag: "Crafted Dream", img: p4.url, size: "wide" },
  { n: "05", t: "Estudio Ébano", loc: "Escalón", y: "2024", tag: "Interiorismo", img: p5.url, size: "tall" },
  { n: "06", t: "Villa Ceibo", loc: "Antiguo Cuscatlán", y: "2023", tag: "Arquitectura", img: p10.url, size: "wide" },
  { n: "07", t: "Casa Palma", loc: "Costa del Sol", y: "2023", tag: "Crafted Dream", img: p11.url, size: "tall" },
  { n: "08", t: "Proyecto Cedro", loc: "San Salvador", y: "2023", tag: "Interiorismo", img: p12.url, size: "wide" },
  { n: "09", t: "Refugio Encino", loc: "Los Planes", y: "2022", tag: "Arquitectura", img: p6.url, size: "tall" },
  { n: "10", t: "Casa Nogal", loc: "Colonia San Benito", y: "2022", tag: "Crafted Dream", img: p7.url, size: "wide" },
  { n: "11", t: "Loft Basalto", loc: "Zona Rosa", y: "2022", tag: "Interiorismo", img: p8.url, size: "tall" },
  { n: "12", t: "Casa Ámbar", loc: "Merliot", y: "2021", tag: "Arquitectura", img: p9.url, size: "wide" },
];

function Portafolio() {
  return (
    <>
      <PageHero
        bgImage={p4.url}
        eyebrow="Portafolio · 12 proyectos"
        title={<>Cada espacio<br /><em className="not-italic text-accent">cuenta una historia.</em></>}
        intro="Desde remodelaciones interiores hasta residencias completamente nuevas, cada proyecto se documenta como un caso de estudio: historia, problema, solución, ejecución."
      />

      {/* Editorial index strip — dark */}
      <section className="border-y border-background/10 bg-graphite text-background/80">
        <div className="mx-auto max-w-[1600px] px-6 md:px-12 py-5 flex flex-wrap gap-x-8 gap-y-2 text-[11px] uppercase tracking-[0.24em]">
          <span className="text-background">Todos</span>
          <span className="opacity-60">Arquitectura</span>
          <span className="opacity-60">Interiorismo</span>
          <span className="opacity-60">Crafted Dream</span>
          <span className="ml-auto opacity-60">2021 — 2025</span>
        </div>
      </section>

      {/* Editorial grid — DARK background */}
      <section className="bg-graphite text-background">
        <div className="mx-auto max-w-[1600px] px-6 md:px-12 py-24 md:py-32">
          <div className="grid gap-x-8 gap-y-20 md:grid-cols-12">
            {projects.map((p, i) => {
              const wide = p.size === "wide";
              const positions = [
                "md:col-span-7 md:col-start-1",
                "md:col-span-4 md:col-start-9 md:mt-24",
                "md:col-span-5 md:col-start-2",
                "md:col-span-6 md:col-start-7 md:-mt-12",
                "md:col-span-4 md:col-start-1 md:mt-8",
                "md:col-span-7 md:col-start-6",
                "md:col-span-5 md:col-start-1 md:mt-12",
                "md:col-span-5 md:col-start-7",
                "md:col-span-4 md:col-start-2",
                "md:col-span-6 md:col-start-7 md:-mt-8",
                "md:col-span-4 md:col-start-1 md:mt-16",
                "md:col-span-7 md:col-start-6",
              ];
              return (
                <article key={p.n} className={`group ${positions[i % positions.length]}`}>
                  <Link to="/portafolio" className="block">
                    <ImagePlaceholder
                      ratio={wide ? "aspect-[4/3]" : "aspect-[3/4]"}
                      src={p.img}
                      alt={p.t}
                    />
                    <div className="mt-6 grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4">
                      <div className="min-w-0">
                        <p className="eyebrow mb-2" style={{ color: "#c4b59a" }}>{p.n} · {p.tag}</p>
                        <h2 className="font-display text-2xl md:text-3xl truncate text-background">{p.t}</h2>
                        <p className="text-sm text-background/55 mt-1 truncate">{p.loc} — {p.y}</p>
                      </div>
                      <span className="text-[11px] uppercase tracking-[0.24em] shrink-0 text-background/50 group-hover:text-background transition-colors">Ver caso →</span>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Anatomía — now on LIGHT background */}
      <section className="py-32 md:py-40 bg-paper">
        <Section>
          <div className="grid gap-16 lg:grid-cols-12">
            <p className="eyebrow lg:col-span-3 text-accent">Anatomía de un caso</p>
            <div className="lg:col-span-8 space-y-6 text-lg leading-relaxed text-muted-foreground">
              <p className="text-foreground font-display text-3xl md:text-4xl leading-[1.1]">Cada proyecto se cuenta con la misma estructura editorial.</p>
              <ul className="grid gap-3 md:grid-cols-2 pt-4">
                {["Historia", "Problema", "Solución", "Galería", "Planos", "Renders", "Antes y después", "Resultado"].map((x) => (
                  <li key={x} className="border-t border-hairline pt-3 flex items-baseline gap-3">
                    <span className="text-accent font-display italic">·</span> <span className="text-foreground">{x}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-6">
                <Link to="/contacto" className="text-[11px] uppercase tracking-[0.24em] border-b border-foreground pb-1">
                  Iniciar un proyecto →
                </Link>
              </div>
            </div>
          </div>
        </Section>
      </section>
    </>
  );
}
