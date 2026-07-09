import { createFileRoute, Link } from "@tanstack/react-router";
import { ImagePlaceholder, PageHero, Section } from "@/components/primitives";
import p1 from "@/assets/projects/proj1.png.asset.json";
import p2 from "@/assets/projects/proj2.png.asset.json";
import p3 from "@/assets/projects/proj3.png.asset.json";
import p5 from "@/assets/projects/proj5.png.asset.json";
import p10 from "@/assets/projects/proj10.jpg.asset.json";
import p11 from "@/assets/projects/proj11.jpg.asset.json";
const procesoImgs = [p2.url, p3.url, p10.url, p1.url, p5.url, p11.url];

export const Route = createFileRoute("/proceso")({
  component: Proceso,
  head: () => ({
    meta: [
      { title: "Proceso — A UNO 7 Studio" },
      { name: "description", content: "Seis etapas para transformar una idea en un espacio construido. Onboarding, alineación 2D y 3D, visualización, desarrollo técnico y ejecución." },
      { property: "og:title", content: "Proceso — A UNO 7 Studio" },
      { property: "og:description", content: "Un método claro. Seis etapas. Cero improvisación." },
      { property: "og:url", content: "/proceso" },
    ],
    links: [{ rel: "canonical", href: "/proceso" }],
  }),
});

const stages = [
  { n: "01", t: "Onboarding", d: "Escuchamos. Conocemos a las personas, el sitio, las restricciones y las aspiraciones. Definimos alcance, tiempos e inversión antes de dibujar una sola línea." },
  { n: "02", t: "Alineación Creativa 2D", d: "Traducimos la conversación en distribuciones, moodboards y referencias. Aquí se prueban las ideas antes de comprometerlas al espacio." },
  { n: "03", t: "Alineación Creativa 3D", d: "El proyecto toma volumen. Modelamos escenas para tomar decisiones sobre materialidad, escala y atmósfera con evidencia visual." },
  { n: "04", t: "Visualización", d: "Renders fotorrealistas y recorridos. El objetivo no es impresionar: es reducir incertidumbre y confirmar cada decisión." },
  { n: "05", t: "Desarrollo Técnico", d: "Convertimos el diseño aprobado en documentación de ejecución: planos, detalles constructivos, especificaciones y cronograma." },
  { n: "06", t: "Ejecución", d: "Acompañamos la obra junto a aliados estratégicos para garantizar que lo construido sea fiel al diseño y a los estándares acordados." },
];

function Proceso() {
  return (
    <>
      <PageHero
        eyebrow="Proceso"
        title={<>Seis etapas.<br /><em className="not-italic text-accent">Un solo método.</em></>}
        intro="Un proyecto de A UNO 7 avanza en un orden claro. Cada etapa entrega un resultado tangible y prepara la siguiente. Ninguna improvisación en la obra."
      />

      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        {stages.map((s, i) => {
          const alt = i % 2 === 1;
          return (
            <section key={s.n} className="border-t border-hairline py-24 md:py-40">
              <div className={`grid gap-12 lg:gap-8 lg:grid-cols-12 items-center ${alt ? "" : ""}`}>
                <div className={`lg:col-span-1 ${alt ? "lg:order-3" : ""}`}>
                  <p className="font-display text-6xl md:text-8xl text-accent leading-none">{s.n}</p>
                </div>
                <div className={`lg:col-span-5 ${alt ? "lg:order-1 lg:col-start-1" : "lg:col-start-3"}`}>
                  <p className="eyebrow mb-6">Etapa {s.n}</p>
                  <h2 className="font-display text-5xl md:text-6xl leading-[1] mb-8">{s.t}</h2>
                  <p className="text-lg text-muted-foreground leading-relaxed max-w-md">{s.d}</p>
                </div>
                <div className={`lg:col-span-5 ${alt ? "lg:order-2 lg:col-start-7" : "lg:col-start-9"}`}>
                  <ImagePlaceholder ratio={i % 3 === 0 ? "aspect-[4/5]" : "aspect-[4/3]"} label={`${s.t} · imagen pendiente`} />
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <Section className="py-32 md:py-40 border-t border-hairline">
        <div className="grid gap-8 lg:grid-cols-12 items-end">
          <h2 className="lg:col-span-8 font-display text-4xl md:text-6xl leading-[1.02]">
            Del primer boceto a la entrega de llaves — sin sorpresas.
          </h2>
          <div className="lg:col-span-3 lg:col-start-10">
            <Link to="/contacto" className="text-[11px] uppercase tracking-[0.24em] border-b border-foreground pb-1">
              Iniciar mi proyecto
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
