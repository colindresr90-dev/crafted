import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Nav } from "../components/Nav";
import { Footer } from "../components/Footer";
import { WhatsAppFab } from "../components/WhatsAppFab";

function NotFoundComponent() {
  return (
    <div className="flex min-h-dvh items-center justify-center px-6">
      <div className="max-w-md text-center">
        <p className="eyebrow mb-6">404</p>
        <h1 className="font-display text-5xl md:text-6xl">Página no encontrada.</h1>
        <p className="mt-4 text-muted-foreground">La ruta que buscas no existe o fue movida.</p>
        <Link to="/" className="mt-8 inline-block text-[11px] uppercase tracking-[0.24em] border-b border-foreground pb-1">
          Volver al inicio
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return (
    <div className="flex min-h-dvh items-center justify-center px-6">
      <div className="max-w-md text-center">
        <h1 className="font-display text-4xl">Algo interrumpió esta página.</h1>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="text-[11px] uppercase tracking-[0.24em] border-b border-foreground pb-1"
          >
            Reintentar
          </button>
          <a href="/" className="text-[11px] uppercase tracking-[0.24em] border-b border-hairline pb-1">
            Ir al inicio
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "A UNO 7 Studio — Creamos espacios que evolucionan contigo" },
      {
        name: "description",
        content:
          "Arquitectura, interiorismo y visualización. Diseñamos escenarios para la vida, no solo casas.",
      },
      { name: "author", content: "A UNO 7 Studio" },
      { property: "og:site_name", content: "A UNO 7 Studio" },
      { property: "og:title", content: "A UNO 7 Studio — Creamos espacios que evolucionan contigo" },
      { property: "og:description", content: "Arquitectura, interiorismo y visualización. Diseñamos escenarios para la vida, no solo casas." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "A UNO 7 Studio — Creamos espacios que evolucionan contigo" },
      { name: "twitter:description", content: "Arquitectura, interiorismo y visualización. Diseñamos escenarios para la vida, no solo casas." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/8eb7d5a5-f183-4504-be24-894b82f8138d/id-preview-eb943a83--766f9803-43af-481c-b8f0-9f46a11a5625.lovable.app-1783627128589.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/8eb7d5a5-f183-4504-be24-894b82f8138d/id-preview-eb943a83--766f9803-43af-481c-b8f0-9f46a11a5625.lovable.app-1783627128589.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300&family=Jost:wght@300;400;500&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <head><HeadContent /></head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <Nav />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFab />
    </QueryClientProvider>
  );
}
