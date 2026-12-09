import { useCallback, useLayoutEffect, useRef } from "react"

// V4.10.14: reacomodo FLIP (First, Last, Invert, Play) de la carta, con la Web Animations API como el
// vuelo al carrito (components/vuelo.js). Antes de aplicar un filtro se mide dónde está cada plato
// (First); después del cambio, dónde quedó (Last); se le devuelve a su lugar anterior con un
// transform (Invert) y se suelta (Play).
//
// Solo se desliza el plato que se veía antes y se ve después, a menos de una pantalla de distancia;
// el que llega de lejos (otra categoría, el fondo de la carta) aparece con un fundido. Así nada cruza
// la pantalla entera. Solo transform y opacity. Con movimiento reducido no se mueve nada.
const SELECTOR = ".r-carta-content .r-menu-item"
const ACOMODO = { duration: 280, easing: "cubic-bezier(0.25, 1, 0.5, 1)" }

const enPantalla = (top, bottom) => bottom > 0 && top < window.innerHeight

export default function useReacomodo(cambio) {
  const antes = useRef(null)

  // First: se llama justo antes de cambiar los filtros.
  const medir = useCallback(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    antes.current = new Map(
      [...document.querySelectorAll(SELECTOR)].map((plato) => {
        const caja = plato.getBoundingClientRect()
        return [
          plato.dataset.product,
          {
            x: caja.left + window.scrollX,
            y: caja.top + window.scrollY,
            visible: enPantalla(caja.top, caja.bottom),
          },
        ]
      }),
    )
  }, [])

  useLayoutEffect(() => {
    const previas = antes.current
    antes.current = null
    if (!previas) return
    for (const plato of document.querySelectorAll(SELECTOR)) {
      const caja = plato.getBoundingClientRect()
      if (!enPantalla(caja.top, caja.bottom)) continue
      const previa = previas.get(plato.dataset.product)
      const dx = previa ? previa.x - (caja.left + window.scrollX) : 0
      const dy = previa ? previa.y - (caja.top + window.scrollY) : 0
      if (previa?.visible && Math.abs(dy) < window.innerHeight) {
        if (dx || dy)
          plato.animate(
            [{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "none" }],
            ACOMODO,
          )
      } else plato.animate([{ opacity: 0 }, { opacity: 1 }], ACOMODO)
    }
  }, [cambio])

  return medir
}
