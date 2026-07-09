import { createFileRoute } from "@tanstack/react-router";
import { ImagePlaceholder, PageHero, Section } from "@/components/primitives";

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

function Nosotros() {
  return (
    <>
      <PageHero
        eyebrow="Nosotros"
        title={<>Creating spaces.<br /><em className="not-italic text-accent">Shaping experiences.</em></>}
      />

      <Section className="pb-32">
        <ImagePlaceholder ratio="aspect-[16/8]" label="Retrato del estudio · pendiente" />
      </Section>

      <Section className="py-32 md:py-40">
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

      <section className="py-32 md:py-40 bg-paper">
        <Section>
          <div className="grid gap-24 md:gap-16 md:grid-cols-2">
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

      <Section className="py-32 md:py-48">
        <p className="eyebrow mb-12">Manifiesto</p>
        <div className="grid gap-2 md:gap-4 font-display text-3xl md:text-5xl leading-[1.15]">
          <p className="text-muted-foreground">No creemos en tendencias pasajeras.</p>
          <p className="text-muted-foreground">No creemos en proyectos repetidos.</p>
          <p className="text-muted-foreground mb-8">No creemos que un render sea suficiente.</p>
          <p>Creemos en comprender primero a las personas.</p>
          <p>Creemos en diseñar para el futuro.</p>
          <p className="italic text-accent">Creemos que la arquitectura debe emocionar incluso antes de construirse.</p>
        </div>
      </Section>

      <Section className="py-32 md:py-40 border-t border-hairline">
        <div className="mb-16 grid gap-8 lg:grid-cols-12 items-end">
          <p className="eyebrow lg:col-span-3">Equipo</p>
          <h2 className="lg:col-span-9 font-display text-4xl md:text-6xl">Las personas detrás del estudio.</h2>
        </div>

        <div className="grid gap-16 md:grid-cols-2">
          {[
            { n: "Javier Argueta", r: "Founder & Head Architect", d: "Especialista en arquitectura residencial y dirección creativa. Su visión consiste en desarrollar proyectos que respondan a la evolución natural de las personas y sus familias." },
            { n: "Próximamente", r: "Interior Design Lead", d: "Espacio reservado para la incorporación de nuevos integrantes del estudio." },
          ].map((m) => (
            <article key={m.n}>
              <ImagePlaceholder ratio="aspect-[4/5]" label={`Retrato — ${m.n}`} />
              <div className="mt-6">
                <p className="eyebrow text-accent mb-3">{m.r}</p>
                <h3 className="font-display text-3xl mb-4">{m.n}</h3>
                <p className="text-muted-foreground leading-relaxed max-w-md">{m.d}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
