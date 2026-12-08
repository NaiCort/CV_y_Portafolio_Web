import { StrictMode } from "react"
import { createRoot, hydrateRoot } from "react-dom/client"
import "./index.css"
import App from "./App.jsx"
import { precargarPortada } from "./rutasDemo"

// La portada llega prerenderizada (scripts/prerender.mjs): React reutiliza ese HTML en lugar de
// volver a dibujarlo. Las demás rutas llegan vacías (dist/app.html) y se dibujan desde cero.
precargarPortada(window.location.pathname)
const raiz = document.getElementById("root")
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)
if (raiz.hasChildNodes()) hydrateRoot(raiz, app)
else createRoot(raiz).render(app)

// Vercel Speed Insights (V4.12.3): solo en las compilaciones de Vercel (vite.config.js define
// __SPEED_INSIGHTS__). En local, en las pruebas y en la vista previa el bloque desaparece al
// compilar. Se carga después de la página, cuando el navegador está libre, para no competir con
// la carga que mide. Lo que se envía y la ruta con nombre (V4.12.6) están en src/lib/medicionReal.js.
// Desde V4.12.5 tampoco se carga en navegadores automatizados (Playwright, Lighthouse,
// Unlighthouse): sus visitas no son de personas y ensuciaban las cifras de campo.
if (
  __SPEED_INSIGHTS__ &&
  !navigator.webdriver &&
  !/Lighthouse|HeadlessChrome|PageSpeed/i.test(navigator.userAgent)
) {
  const iniciarMediciones = () =>
    import("./lib/medicionReal.js").then((m) => m.iniciarMediciones(__SPEED_INSIGHTS_CONFIG__))
  const alQuedarLibre = () =>
    "requestIdleCallback" in window
      ? window.requestIdleCallback(iniciarMediciones, { timeout: 4000 })
      : setTimeout(iniciarMediciones, 1)
  if (document.readyState === "complete") alQuedarLibre()
  else window.addEventListener("load", alQuedarLibre, { once: true })
}
