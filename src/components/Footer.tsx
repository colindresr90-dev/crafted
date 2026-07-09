import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="border-t border-hairline mt-32">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12 py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-3xl md:text-4xl leading-[1.05] max-w-md">
              A UNO 7 Studio.
              <br />
              <span className="text-muted-foreground">Arquitectura que evoluciona contigo.</span>
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow mb-5">Navegar</p>
            <ul className="space-y-2 text-sm">
              {[
                ["/nosotros", "Nosotros"],
                ["/servicios", "Servicios"],
                ["/proceso", "Proceso"],
                ["/portafolio", "Portafolio"],
                ["/faq", "FAQ"],
                ["/contacto", "Contacto"],
              ].map(([to, l]) => (
                <li key={to}>
                  <Link to={to} className="hover:text-accent transition-colors">{l}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="eyebrow mb-5">Contacto</p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>hola@auno7.studio</li>
              <li>+000 000 0000</li>
              <li>San Salvador</li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="eyebrow mb-5">Redes</p>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-accent">Instagram</a></li>
              <li><a href="#" className="hover:text-accent">Behance</a></li>
              <li><a href="#" className="hover:text-accent">LinkedIn</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-hairline flex flex-col md:flex-row justify-between gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} A UNO 7 Studio. Todos los derechos reservados.</p>
          <p className="tracking-[0.2em] uppercase">Creating spaces · Shaping experiences</p>
        </div>
      </div>
    </footer>
  );
}
