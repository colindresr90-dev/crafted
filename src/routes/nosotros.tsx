import { createFileRoute } from "@tanstack/react-router";
import { ImagePlaceholder, PageHero, Section } from "@/components/primitives";
import tJavier from "@/assets/team/JAVIER_ARGUETA.png.asset.json";
import tFanny from "@/assets/team/FANNY_DEL_CID.png.asset.json";
import tValeria from "@/assets/team/VALERIA_GUERRERO.png.asset.json";
import tKarla from "@/assets/team/KARLA_CIERRA.png.asset.json";
import tNatalia from "@/assets/team/NATALIA_ESCOBAR.png.asset.json";
import tYeison from "@/assets/team/YEISON_MEJIA.png.asset.json";
import tRodrigo from "@/assets/team/RODRIGO_ARGUETA.png.asset.json";

export const Route = createFileRoute("/nosotros")({
  component: Nosotros,
  head: () => ({
    meta: [
      { title: "Nosotros — A UNO 7 Studio" },
      { name: "description", content: "Creating spaces. Shaping experiences. Historia, visión, misión y equipo de A UNO 7 Studio." },
      { property: "og:title", content: "Nosotros — A UNO 7 Studio" },
      { property: "og:description", content: "Creating spaces. Shaping experiences." },
      { property: "og:url", content: "/nosotros" },
    ],
    links: [{ rel: "canonical", href: "/nosotros" }],
  }),
});

const team = [
  { title: "Arq.", name: "Javier Argueta", role: "Director", img: tJavier.url },
  { title: "Arq.", name: "Fanny Del Cid", role: "Arquitectura", img: tFanny.url },
  { title: "Arq.", name: "Valeria Guerrero", role: "Interiorismo", img: tValeria.url },
  { title: "Arq.", name: "Karla Cierra", role: "Visualización", img: tKarla.url },
  { title: "Arq.", name: "Natalia Escobar", role: "Diseño", img: tNatalia.url },
  { title: "Arq.", name: "Yeison Mejía", role: "Desarrollo Técnico", img: tYeison.url },
  { title: "Lic.", name: "Rodrigo Argueta", role: "Operaciones", img: tRodrigo.url },
];

function Nosotros() {
  return (
    <>
      <PageHero
        eyebrow="Nosotros"
        title={<>Creating spaces.<br /><em className="not-italic text-accent">Shaping experiences.</em></>}
      />

      <Section className="pb-24">
        <ImagePlaceholder ratio="aspect-[16/8]" label="Retrato del estudio · pendiente" />
      </Section>

      <Section className="py-24 md:py-32">
        <div className="grid gap-16 lg:grid-cols-12">
          <p className="eyebrow lg:col-span-3">Historia</p>
          <div className="lg:col-span-8 space-y-6 text-xl md:text-2xl font-display leading-[1.35]">
            <p>A UNO 7 Studio nace con una idea sencilla:</p>
            <p className="text-accent italic">La arquitectura no debería crear espacios genéricos.</p>
            <p>Cada proyecto debe responder a las personas que lo vivirán.</p>
            <p className="text-lg font-sans text-muted-foreground leading-relaxed pt-6">
              Bajo la dirección del arquitecto <span className="text-foreground">Javier Argueta</span>, el estudio desarrolla proyectos donde arquitectura, interiorismo y visualización trabajan como un solo sistema para crear experiencias coherentes de principio a fin.
            </p>
          </div>
        </div>
      </Section>

      <section className="py-24 md:py-32 bg-paper">
        <Section>
          <div className="grid gap-16 md:grid-cols-2">
            <div>
              <p className="eyebrow mb-8">Visión</p>
              <p className="font-display text-3xl md:text-4xl leading-[1.15]">
                Un buen diseño trasciende la estética. Un espacio bien pensado mejora la forma en que trabajamos, descansamos, convivimos y vivimos cada día.
              </p>
            </div>
            <div>
              <p className="eyebrow mb-8">Misión</p>
              <p className="font-display text-3xl md:text-4xl leading-[1.15]">
                Diseñar espacios funcionales, estéticos y sostenibles que evolucionen junto con quienes los habitan.
              </p>
            </div>
          </div>
        </Section>
      </section>

      {/* MANIFIESTO — compact editorial grid */}
      <section className="bg-ink text-background py-24 md:py-32">
        <Section>
          <div className="grid gap-12 lg:grid-cols-12 items-start">
            <div className="lg:col-span-4">
              <p className="eyebrow mb-6" style={{ color: "#c4b59a" }}>Manifiesto</p>
              <h2 className="font-display text-4xl md:text-5xl leading-[1.05]">
                En qué <em className="not-italic text-accent">creemos</em>,<br />y en qué no.
              </h2>
            </div>
            <div className="lg:col-span-8 grid gap-px bg-background/10 sm:grid-cols-2 border border-background/10">
              {[
                { k: "No", v: "No creemos en tendencias pasajeras." },
                { k: "Sí", v: "Creemos en comprender primero a las personas." },
                { k: "No", v: "No creemos en proyectos repetidos." },
                { k: "Sí", v: "Creemos en diseñar para el futuro." },
                { k: "No", v: "No creemos que un render sea suficiente." },
                { k: "Sí", v: "Creemos que la arquitectura debe emocionar antes de construirse." },
              ].map((m, i) => (
                <div key={i} className="bg-ink p-6 md:p-8">
                  <p className="font-display italic text-lg mb-3" style={{ color: m.k === "Sí" ? "var(--accent)" : "rgba(242,239,232,0.35)" }}>
                    — {m.k}
                  </p>
                  <p className="font-display text-xl md:text-2xl leading-[1.2] text-background/90">{m.v}</p>
                </div>
              ))}
            </div>
          </div>
        </Section>
      </section>

      {/* EQUIPO — moved from Home */}
      <Section className="py-24 md:py-32">
        <div className="mb-16 grid gap-8 lg:grid-cols-12 items-end">
          <p className="eyebrow lg:col-span-3">Meet the team</p>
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
    </>
  );
}

