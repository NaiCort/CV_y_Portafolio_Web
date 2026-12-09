import { useCallback } from "react"
import { useLocation } from "react-router-dom"

// Volver arriba en la misma página (V4.10.15 en Ladera, hook común desde V4.10.16 en Brío). El enlace
// del encabezado de la página en la que ya estás la lleva a su inicio, como en cualquier sitio. React
// Router no avisa de un clic en la ruta actual, así que aquí se sube a mano: suave, o instantáneo con
// movimiento reducido, y el foco vuelve al título de la página.
//
// `destino` puede llevar ancla (`/gimnasio#sucursales`): si ya estás en esa misma ancla, se vuelve a
// ella; si no, el cambio de ancla lo atiende el efecto de cada demo, y aquí no se hace nada.
export default function useAlInicio() {
  const { pathname, hash } = useLocation()
  return useCallback(
    (destino) => {
      const [ruta, ancla] = destino.split("#")
      if (pathname.replace(/\/$/, "") !== ruta.replace(/\/$/, "")) return
      const reducido = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
      const behavior = reducido ? "instant" : "smooth"
      if (ancla) {
        if (decodeURIComponent(hash.slice(1)) !== ancla) return
        const objetivo = document.getElementById(ancla)
        if (!objetivo) return
        objetivo.scrollIntoView({ block: "start", behavior })
        const titulo = objetivo.querySelector("h2, h3")
        titulo?.setAttribute("tabindex", "-1")
        titulo?.focus({ preventScroll: true })
        return
      }
      window.scrollTo({ top: 0, left: 0, behavior })
      document.querySelector("#contenido h1")?.focus({ preventScroll: true })
    },
    [pathname, hash],
  )
}
