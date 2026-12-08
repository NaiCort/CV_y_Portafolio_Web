import { useSyncExternalStore } from "react"

// Si la persona pidió menos movimiento en su sistema (V4.10.10). Hace lo mismo que
// useReducedMotion de framer-motion, sin cargar esa biblioteca en las demos que no la necesitan.
const CONSULTA = "(prefers-reduced-motion: reduce)"
const lista = () =>
  typeof window !== "undefined" && window.matchMedia ? window.matchMedia(CONSULTA) : null

function suscribir(avisar) {
  const media = lista()
  media?.addEventListener?.("change", avisar)
  return () => media?.removeEventListener?.("change", avisar)
}

export default function useMovimientoReducido() {
  return useSyncExternalStore(
    suscribir,
    () => Boolean(lista()?.matches),
    () => false,
  )
}
