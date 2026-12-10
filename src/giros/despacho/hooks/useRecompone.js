import { useCallback, useLayoutEffect, useRef } from "react"

// El recibo se recompone con FLIP (V4.10.19, A1), con la Web Animations API como el reacomodo de la
// carta de Patio 12 (restaurante/hooks/useReacomodo.js): antes del cambio se mide cada pieza
// marcada con data-flip (First); después, dónde quedó (Last); se le devuelve a su lugar anterior con
// un transform (Invert) y se suelta (Play). Lo que se queda se desliza; lo nuevo entra con un fundido.
// Solo transform y opacity, 240 ms. Con movimiento reducido no se mueve nada.
const ACOMODO = { duration: 240, easing: "cubic-bezier(0.23, 1, 0.32, 1)" }

export default function useRecompone(cambio) {
  const contenedor = useRef(null)
  const antes = useRef(null)

  const medir = useCallback(() => {
    if (!contenedor.current || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)
      return
    antes.current = new Map(
      [...contenedor.current.querySelectorAll("[data-flip]")].map((pieza) => {
        const caja = pieza.getBoundingClientRect()
        return [pieza.dataset.flip, { x: caja.left, y: caja.top }]
      }),
    )
  }, [])

  useLayoutEffect(() => {
    const previas = antes.current
    antes.current = null
    if (!previas || !contenedor.current) return
    for (const pieza of contenedor.current.querySelectorAll("[data-flip]")) {
      if (!pieza.animate) continue
      const previa = previas.get(pieza.dataset.flip)
      if (!previa) {
        pieza.animate([{ opacity: 0 }, { opacity: 1 }], ACOMODO)
        continue
      }
      const caja = pieza.getBoundingClientRect()
      const dx = previa.x - caja.left
      const dy = previa.y - caja.top
      if (dx || dy)
        pieza.animate(
          [{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "none" }],
          ACOMODO,
        )
    }
  }, [cambio])

  return [contenedor, medir]
}
