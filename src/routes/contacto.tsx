import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { PageHero, Section } from "@/components/primitives";
import contactBg from "@/assets/projects/proj5.png.asset.json";

export const Route = createFileRoute("/contacto")({
  component: Contacto,
  head: () => ({
    meta: [
      { title: "Contacto — A UNO 7 Studio" },
      { name: "description", content: "Cada gran proyecto comienza con una conversación. Cuéntanos qué estás imaginando." },
      { property: "og:title", content: "Contacto — A UNO 7 Studio" },
      { property: "og:description", content: "Agenda una asesoría con nuestro equipo." },
      { property: "og:url", content: "/contacto" },
    ],
    links: [{ rel: "canonical", href: "/contacto" }],
  }),
});

const projectTypes = ["Interiorismo (Essentials)", "Arquitectura (Living)", "Arquitectura + Interiorismo (Crafted Dream)", "Visualización (Archviz)", "Consultoría (Signature Adds)"];
const budgets = ["A definir", "USD 5k — 20k", "USD 20k — 60k", "USD 60k — 150k", "USD 150k +"];

function Contacto() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const msg =
      `Hola A UNO 7, mi nombre es ${data.get("nombre")}.\n` +
      `Correo: ${data.get("correo")}\n` +
      `Tipo de proyecto: ${data.get("tipo")}\n` +
      `Área aprox: ${data.get("area")} m²\n` +
      `Presupuesto: ${data.get("presupuesto")}\n` +
      `Ciudad: ${data.get("ciudad")}\n` +
      `Fecha estimada: ${data.get("fecha")}\n\n` +
      `${data.get("descripcion")}`;
    const phone = (data.get("whatsapp") as string)?.replace(/\D/g, "") || "50300000000";
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, "_blank");
    setSent(true);
  };

  return (
    <>
      <PageHero
        bgImage={contactBg.url}
        eyebrow="Contacto"
        title={<>Cada gran proyecto<br /><em className="not-italic text-accent">comienza con una conversación.</em></>}
        intro="Cuéntanos qué estás imaginando. Nosotros nos encargaremos de convertirlo en un espacio que puedas vivir."
      />

      <Section className="pb-32 md:pb-40">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4 order-2 lg:order-1">
            <div className="space-y-10">
              <div>
                <p className="eyebrow mb-4">Estudio</p>
                <p className="font-display text-2xl leading-tight">
                  San Salvador,<br />El Salvador.
                </p>
              </div>
              <div>
                <p className="eyebrow mb-4">Escríbenos</p>
                <p className="text-lg">hola@auno7.studio</p>
                <p className="text-lg">+503 0000 0000</p>
              </div>
              <div>
                <p className="eyebrow mb-4">Horario</p>
                <p className="text-muted-foreground">Lun — Vie · 9:00 a 18:00</p>
              </div>
              <div>
                <p className="eyebrow mb-4">Redes</p>
                <div className="flex gap-6 text-sm">
                  <a href="#" className="border-b border-hairline hover:border-foreground pb-1">Instagram</a>
                  <a href="#" className="border-b border-hairline hover:border-foreground pb-1">Behance</a>
                  <a href="#" className="border-b border-hairline hover:border-foreground pb-1">LinkedIn</a>
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={onSubmit} className="lg:col-span-8 lg:col-start-5 order-1 lg:order-2 space-y-10">
            <p className="eyebrow">Formulario de contacto</p>

            <div className="grid gap-x-8 gap-y-10 md:grid-cols-2">
              <Field label="Nombre" name="nombre" required />
              <Field label="Correo" name="correo" type="email" required />
              <Field label="WhatsApp" name="whatsapp" placeholder="+503" />
              <Field label="Ciudad" name="ciudad" />
              <Select label="Tipo de proyecto" name="tipo" options={projectTypes} />
              <Field label="Área aproximada (m²)" name="area" type="number" />
              <Select label="Presupuesto estimado" name="presupuesto" options={budgets} />
              <Field label="Fecha estimada de inicio" name="fecha" type="month" />
            </div>

            <div>
              <label htmlFor="descripcion" className="eyebrow block mb-3">Describe tu proyecto</label>
              <textarea
                id="descripcion" name="descripcion" rows={5}
                className="w-full bg-transparent border-b border-hairline focus:border-foreground outline-none py-3 text-lg resize-none transition-colors"
                placeholder="Contexto, aspiraciones, referencias..."
              />
            </div>

            <div className="pt-6 flex flex-wrap items-center gap-8">
              <button type="submit" className="text-[11px] uppercase tracking-[0.24em] border-b border-foreground pb-1 hover:text-accent hover:border-accent transition-colors">
                Enviar por WhatsApp
              </button>
              {sent && <span className="eyebrow text-accent">Abriendo conversación…</span>}
              <p className="text-xs text-muted-foreground max-w-sm">
                Al enviar aceptas ser contactado por nuestro equipo. Tus datos se usan únicamente para responder tu consulta.
              </p>
            </div>
          </form>
        </div>
      </Section>

      <section className="relative overflow-hidden bg-ink text-background">
        <div className="absolute inset-0">
          <img src={contactBg.url} alt="" className="w-full h-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/60 to-ink" />
        </div>
        <div className="relative mx-auto max-w-[1600px] px-6 md:px-12 py-28 md:py-40">
          <div className="max-w-3xl">
            <p className="eyebrow mb-8" style={{ color: "#c4b59a" }}>Estudio · San Salvador</p>
            <p className="font-display text-4xl md:text-6xl leading-[1.05]">
              Diseñamos desde El Salvador para clientes dentro y fuera del país.
            </p>
            <p className="mt-8 text-lg text-background/70 max-w-xl leading-relaxed">
              Nuestro proceso opera de forma remota en etapas de diseño y coordina visitas puntuales cuando el proyecto lo requiere.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

function Field({ label, name, type = "text", required, placeholder }: {
  label: string; name: string; type?: string; required?: boolean; placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="eyebrow block mb-3">{label}{required && <span className="text-accent"> *</span>}</label>
      <input
        id={name} name={name} type={type} required={required} placeholder={placeholder}
        className="w-full bg-transparent border-b border-hairline focus:border-foreground outline-none py-3 text-lg placeholder:text-muted-foreground/60 transition-colors"
      />
    </div>
  );
}

function Select({ label, name, options }: { label: string; name: string; options: string[] }) {
  return (
    <div>
      <label htmlFor={name} className="eyebrow block mb-3">{label}</label>
      <select
        id={name} name={name}
        className="w-full bg-transparent border-b border-hairline focus:border-foreground outline-none py-3 text-lg appearance-none cursor-pointer transition-colors"
        style={{ backgroundImage: "linear-gradient(45deg, transparent 50%, currentColor 50%), linear-gradient(135deg, currentColor 50%, transparent 50%)", backgroundPosition: "calc(100% - 14px) 22px, calc(100% - 8px) 22px", backgroundSize: "6px 6px, 6px 6px", backgroundRepeat: "no-repeat" }}
      >
        <option value="">Seleccionar…</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );
}
