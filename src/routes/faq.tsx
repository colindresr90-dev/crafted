import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero, Section } from "@/components/primitives";
import faqBg from "@/assets/projects/proj6.png.asset.json";

const faqs = [
  { q: "¿En qué tipo de proyectos se especializa A UNO 7?", a: "Arquitectura residencial, interiorismo y visualización arquitectónica. Trabajamos remodelaciones, viviendas nuevas y proyectos integrales bajo un mismo lenguaje de diseño." },
  { q: "¿Cuánto tiempo toma un proyecto?", a: "Depende del alcance. Un interiorismo Essentials puede tomar entre 6 y 12 semanas de diseño; un Living completo, entre 3 y 6 meses de diseño más el tiempo de ejecución. Definimos cronograma en la etapa de Onboarding." },
  { q: "¿Trabajan en obra o solo entregan planos?", a: "Ambas modalidades. En Crafted Dream acompañamos la ejecución con aliados estratégicos. En Living entregamos documentación técnica lista para construir con tu equipo." },
  { q: "¿Cómo funcionan los honorarios?", a: "Cotizamos por proyecto en función del alcance, el área y el nivel de acompañamiento. Ofrecemos dos formas de pago: 100% con 5% de descuento, o 50% de anticipo + 30% según avance + 20% contra entrega. Compartimos una propuesta clara después de la conversación de Onboarding." },
  { q: "¿Cuántas rondas de ajustes están incluidas?", a: "Hasta 3 rondas de ajustes en la etapa de diseño. Ajustes adicionales se cotizan por separado y se acuerdan previamente contigo." },
  { q: "¿Es necesario tener el terreno o el inmueble antes de contactarlos?", a: "No siempre. Podemos acompañarte desde la búsqueda del sitio si lo requieres, especialmente en Crafted Dream." },
  { q: "¿Los renders son fotorrealistas?", a: "Sí. Trabajamos con estándares de visualización arquitectónica premium para reducir la incertidumbre antes de construir. Verás tu hogar antes de construirlo." },
  { q: "¿Atienden proyectos fuera de la ciudad o del país?", a: "Sí. El proceso está diseñado para operar de forma remota en etapas de diseño y coordinar visitas puntuales cuando es necesario." },
  { q: "¿Puedo contratar solo interiorismo aunque la casa ya esté construida?", a: "Sí. Ese es exactamente el escenario del servicio Essentials." },
  { q: "¿Cuál es el horario de atención?", a: "De lunes a viernes, de 8:30 am a 6:30 pm. La comunicación es a través de llamadas, correos y WhatsApp; las revisiones pueden ser presenciales o virtuales." },
];

export const Route = createFileRoute("/faq")({
  component: Faq,
  head: () => ({
    meta: [
      { title: "FAQ — A UNO 7 Studio" },
      { name: "description", content: "Respuestas a las preguntas más frecuentes sobre arquitectura, interiorismo, tiempos, honorarios y proceso." },
      { property: "og:title", content: "FAQ — A UNO 7 Studio" },
      { property: "og:description", content: "Preguntas frecuentes sobre nuestro proceso de diseño." },
      { property: "og:url", content: "/faq" },
    ],
    links: [{ rel: "canonical", href: "/faq" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }),
    }],
  }),
});

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <>
      <PageHero
        bgImage={faqBg.url}
        eyebrow="FAQ · Antes de conversar"
        title={<>Preguntas antes<br /><em className="not-italic text-accent">de la conversación.</em></>}
        intro="Resolvemos aquí las dudas más comunes para que tu primera reunión con nosotros sea sobre lo que realmente importa: tu proyecto."
      />

      <Section className="pt-24 md:pt-32 pb-32 md:pb-40">
        <div className="border-t border-hairline">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="border-b border-hairline">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="w-full text-left py-8 md:py-10 grid grid-cols-[auto_minmax(0,1fr)_auto] items-baseline gap-6 md:gap-10 hover:text-accent transition-colors"
                >
                  <span className="eyebrow text-accent">0{i + 1}</span>
                  <span className="font-display text-2xl md:text-4xl leading-[1.1]">{f.q}</span>
                  <span className={`font-display text-2xl md:text-3xl transition-transform duration-500 ${isOpen ? "rotate-45" : ""}`}>+</span>
                </button>
                <div
                  className="grid transition-[grid-template-rows] duration-500 ease-out"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] gap-6 md:gap-10 pb-10">
                      <span />
                      <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl">{f.a}</p>
                      <span />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-24">
          <p className="font-display text-3xl md:text-4xl max-w-2xl">
            ¿No encontraste tu respuesta? <Link to="/contacto" className="text-accent italic hover:underline">Conversemos.</Link>
          </p>
        </div>
      </Section>
    </>
  );
}
