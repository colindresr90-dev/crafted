import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import logo from "@/assets/logo-auno7.png.asset.json";

const links = [
  { to: "/", label: "Inicio" },
  { to: "/nosotros", label: "Nosotros" },
  { to: "/servicios", label: "Servicios" },
  { to: "/proceso", label: "Proceso" },
  { to: "/portafolio", label: "Portafolio" },
  { to: "/faq", label: "FAQ" },
  { to: "/contacto", label: "Contacto" },
] as const;

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/90 backdrop-blur-md border-b border-hairline"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-[68px] md:h-[76px] max-w-[1600px] items-center justify-between px-6 md:px-12">
        <Link to="/" aria-label="A UNO 7 Studio — Inicio" className="flex items-center shrink-0">
          <span
            className="inline-block"
            style={{
              WebkitMaskImage: `url(${logo.url})`,
              maskImage: `url(${logo.url})`,
              WebkitMaskRepeat: "no-repeat",
              maskRepeat: "no-repeat",
              WebkitMaskSize: "contain",
              WebkitMaskPosition: "left center",
              maskSize: "contain",
              maskPosition: "left center",
              backgroundColor: "var(--foreground)",
              width: "144px",
              height: "42px",
            }}
          />
        </Link>

        <ul className="hidden lg:flex items-center gap-9">
          {links.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                className="nav-link text-[11px] uppercase tracking-[0.24em] text-foreground/60 hover:text-foreground transition-colors"
                activeProps={{ className: "nav-link is-active text-[11px] uppercase tracking-[0.24em]" }}
                activeOptions={{ exact: l.to === "/" }}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          to="/contacto"
          className="hidden lg:inline-block text-[11px] uppercase tracking-[0.24em] border-b border-foreground pb-1"
        >
          Agendar
        </Link>

        <button
          className="lg:hidden text-[11px] uppercase tracking-[0.24em]"
          onClick={() => setOpen(!open)}
          aria-label="Abrir menú"
          aria-expanded={open}
        >
          {open ? "Cerrar" : "Menú"}
        </button>
      </nav>

      {open && (
        <div className="lg:hidden border-t border-hairline bg-background">
          <ul className="flex flex-col px-6 py-8 gap-6">
            {links.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="text-lg font-display"
                  activeProps={{ className: "text-lg font-display text-accent" }}
                  activeOptions={{ exact: l.to === "/" }}
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
