import { Link } from "@tanstack/react-router";
import logo from "@/assets/logo-auno7.png.asset.json";

export function Footer() {
  return (
    <footer className="mt-32 bg-ink text-background/85">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12 py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-12 md:items-start">
          {/* Brand block */}
          <div className="md:col-span-5">
            <span
              className="inline-block"
              aria-label="A UNO 7 Studio"
              style={{
                WebkitMaskImage: `url(${logo.url})`,
                maskImage: `url(${logo.url})`,
                WebkitMaskRepeat: "no-repeat",
                maskRepeat: "no-repeat",
                WebkitMaskSize: "contain",
                WebkitMaskPosition: "left center",
                maskSize: "contain",
                maskPosition: "left center",
                backgroundColor: "#f2efe8",
                width: "160px",
                height: "46px",
              }}
            />
            <p className="mt-6 text-sm text-background/55 max-w-xs leading-relaxed">
              Arquitectura que evoluciona contigo.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow mb-5 text-background/45">Navegar</p>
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
                  <Link to={to} className="text-background/75 hover:text-accent transition-colors">
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="eyebrow mb-5 text-background/45">Contacto</p>
            <ul className="space-y-2 text-sm text-background/60">
              <li>hola@auno7.studio</li>
              <li>+000 000 0000</li>
              <li>San Salvador</li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="eyebrow mb-5 text-background/45">Redes</p>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-background/75 hover:text-accent">Instagram</a></li>
              <li><a href="#" className="text-background/75 hover:text-accent">Behance</a></li>
              <li><a href="#" className="text-background/75 hover:text-accent">LinkedIn</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-background/10 flex flex-col md:flex-row justify-between gap-3 text-[11px] text-background/45">
          <p>© {new Date().getFullYear()} A UNO 7 Studio. Todos los derechos reservados.</p>
          <p className="tracking-[0.24em] uppercase">Creating spaces · Shaping experiences</p>
        </div>
      </div>
    </footer>
  );
}
