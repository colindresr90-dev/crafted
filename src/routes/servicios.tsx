import { createFileRoute, Link } from "@tanstack/react-router";
import { ImagePlaceholder, PageHero, Section } from "@/components/primitives";
import svcEssentials from "@/assets/services/svc-essentials.jpg.asset.json";
import svcLiving from "@/assets/services/svc-living.jpg.asset.json";
import svcCrafted from "@/assets/services/svc-crafted.jpg.asset.json";
import svcArchviz from "@/assets/services/svc-archviz.jpg.asset.json";
import svcSignature from "@/assets/services/svc-signature.jpg.asset.json";

export const Route = createFileRoute("/servicios")({
  component: Servicios,
  head: () => ({
    meta: [
      { title: "Servicios — A UNO 7 Studio" },
      { name: "description", content: "Essentials, Living, Crafted Dream, Archviz y Signature Adds. Un lenguaje de diseño, cinco formas de trabajar juntos." },
      { property: "og:title", content: "Servicios — A UNO 7 Studio" },
      { property: "og:description", content: "Interiorismo, arquitectura, visualización y consultoría." },
      { property: "og:url", content: "/servicios" },
    ],
    links: [{ rel: "canonical", href: "/servicios" }],
  }),
});

const services = [
  {
    id: "essentials",
    tag: "Interiorismo",
    name: "Essentials",
    lede: "Transformamos espacios existentes mediante diseño interior personalizado. Ideal para quienes desean renovar su hogar sin comenzar desde cero.",
    items: ["Moodboard", "Style Board", "Layout", "Diseño de mobiliario", "Selección de materiales", "Planos técnicos", "Listado de compras", "Fichas técnicas"],
    img: svcEssentials.url,
  },
  {
    id: "living",
    tag: "Arquitectura",
    name: "Living",
    lede: "Diseñamos viviendas completamente nuevas desde la conceptualización hasta la documentación técnica.",
    items: ["Conceptualización", "Diseño arquitectónico", "Visualización 3D", "Modelado BIM", "Planos arquitectónicos", "Documentación técnica"],
    img: svcLiving.url,
  },
  {
    id: "crafted-dream",
    tag: "Arquitectura + Interiorismo",
    name: "Crafted Dream",
    lede: "Arquitectura + interiorismo completamente integrados. Una sola visión. Un solo equipo. Un solo lenguaje de diseño.",
    items: ["Dirección creativa integral", "Arquitectura completa", "Interiorismo completo", "Visualización premium", "Acompañamiento en obra", "Curaduría de materiales y mobiliario"],
    img: svcCrafted.url,
  },
  {
    id: "archviz",
    tag: "Visualización",
    name: "Archviz",
    lede: "Comunicación visual de proyectos con estándares fotorrealistas para presentación, preventa y difusión.",
    items: ["Renders", "Recorridos virtuales", "Animaciones", "Presentaciones comerciales", "Preventa inmobiliaria"],
    img: svcArchviz.url,
  },
  {
    id: "signature-adds",
    tag: "Consultoría & Estilo",
    name: "Signature Adds",
    lede: "Servicios complementarios que elevan la experiencia y prolongan la vida útil de cada proyecto.",
    items: ["Design Consulting", "Personal Shopper", "Branding Espacial", "Post Styling", "Diseño de mobiliario"],
    img: svcSignature.url,
  },
];

function Servicios() {
  return (
    <>
      <PageHero
        eyebrow="Servicios"
        title={<>Un lenguaje.<br /><em className="not-italic text-accent">Cinco formas</em> de trabajar juntos.</>}
        intro="Cada servicio de A UNO 7 responde a un momento distinto del proyecto. Elige el punto de entrada que corresponde a tu visión — el rigor y el detalle son los mismos."
      />

      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        {services.map((s, i) => (
          <article key={s.id} id={s.id} className="border-t border-hairline py-24 md:py-32">
            <div className="grid gap-12 lg:gap-16 lg:grid-cols-12 items-start">
              <div className={`lg:col-span-5 ${i % 2 ? "lg:order-2 lg:col-start-8" : ""}`}>
                <ImagePlaceholder ratio="aspect-[4/5]" src={s.img} alt={`${s.name} — ${s.tag}`} label={`${s.name} · fotografía pendiente`} />
              </div>
              <div className={`lg:col-span-6 ${i % 2 ? "lg:order-1 lg:col-start-1 lg:row-start-1" : "lg:col-start-7"}`}>
                <div className="flex items-baseline justify-between mb-8">
                  <p className="eyebrow">0{i + 1} / 0{services.length}</p>
                  <p className="eyebrow text-accent">{s.tag}</p>
                </div>
                <h2 className="font-display text-5xl md:text-7xl leading-[0.98]">{s.name}</h2>
                <p className="mt-8 text-lg text-muted-foreground leading-relaxed max-w-lg">{s.lede}</p>

                <div className="mt-12">
                  <p className="eyebrow mb-6">Incluye</p>
                  <ul className="divide-y divide-hairline border-y border-hairline">
                    {s.items.map((it) => (
                      <li key={it} className="py-3 flex items-baseline gap-4 text-sm">
                        <span className="text-accent font-display italic text-lg leading-none">·</span>
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-12">
                  <Link to="/contacto" className="text-[11px] uppercase tracking-[0.24em] border-b border-foreground pb-1">
                    Consultar {s.name}
                  </Link>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <Section className="py-32 md:py-40 border-t border-hairline">
        <div className="max-w-3xl">
          <h2 className="font-display text-4xl md:text-6xl leading-[1.02]">
            ¿No sabes por dónde comenzar?
          </h2>
          <p className="mt-8 text-lg text-muted-foreground max-w-xl leading-relaxed">
            Una conversación inicial nos permite entender tu contexto y recomendarte el punto de entrada correcto.
          </p>
          <Link to="/contacto" className="mt-10 inline-block text-[11px] uppercase tracking-[0.24em] border-b border-foreground pb-1">
            Agendar una asesoría
          </Link>
        </div>
      </Section>
    </>
  );
}
