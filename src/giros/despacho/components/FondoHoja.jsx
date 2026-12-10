import { useEffect, useRef } from "react"

// Fondo de cuadrícula de hoja de cálculo (V4.10.19, D1): líneas con CSS, letras de columna y números de
// renglón muy tenues en la orilla. Decorativo. Va detrás del cuerpo de Calculadoras y Precios.
//
// Con `seguir` (A5, solo en Calculadoras), la celda bajo el cursor se marca con el borde de selección
// de una hoja de cálculo, y su letra y su número se resaltan. Solo con un puntero fino que pasa por
// encima (escritorio): en el teléfono no hay cursor. Se mueve con transform en requestAnimationFrame,
// sin volver a pintar React.
const COLUMNA = 112
const RENGLON = 30
const CABEZA = 24
const NUMEROS = 40
const LETRAS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("")
const RENGLONES = 140

export default function FondoHoja({ seguir = false }) {
  const fondo = useRef(null)

  useEffect(() => {
    const nodo = fondo.current
    const zona = nodo?.parentElement
    const fino = window.matchMedia?.("(hover: hover) and (pointer: fine)")
    if (!seguir || !zona || !fino?.matches) return undefined
    const celda = nodo.querySelector(".d-fondo-celda")
    const letras = nodo.querySelector(".d-fondo-cols").children
    const numeros = nodo.querySelector(".d-fondo-filas").children
    let pendiente = 0
    let x = 0
    let y = 0
    let marcadas = []
    const limpiar = () => {
      for (const m of marcadas) m.removeAttribute("data-activa")
      marcadas = []
    }
    const pintar = () => {
      pendiente = 0
      const caja = nodo.getBoundingClientRect()
      const col = Math.floor((x - caja.left - NUMEROS) / COLUMNA)
      const fila = Math.floor((y - caja.top - CABEZA) / RENGLON)
      limpiar()
      if (col < 0 || fila < 0 || col >= LETRAS.length || fila >= RENGLONES) {
        nodo.removeAttribute("data-celda")
        return
      }
      celda.style.transform = `translate(${col * COLUMNA}px, ${fila * RENGLON}px)`
      marcadas = [letras[col], numeros[fila]].filter(Boolean)
      for (const m of marcadas) m.setAttribute("data-activa", "")
      nodo.setAttribute("data-celda", "")
    }
    const mover = (e) => {
      x = e.clientX
      y = e.clientY
      if (!pendiente) pendiente = requestAnimationFrame(pintar)
    }
    const salir = () => {
      limpiar()
      nodo.removeAttribute("data-celda")
    }
    zona.addEventListener("pointermove", mover, { passive: true })
    zona.addEventListener("pointerleave", salir)
    return () => {
      zona.removeEventListener("pointermove", mover)
      zona.removeEventListener("pointerleave", salir)
      if (pendiente) cancelAnimationFrame(pendiente)
    }
  }, [seguir])

  return (
    <div ref={fondo} className="d-fondo-hoja" aria-hidden="true">
      <div className="d-fondo-cols">
        {LETRAS.map((l) => (
          <i key={l}>{l}</i>
        ))}
      </div>
      <div className="d-fondo-filas">
        {Array.from({ length: RENGLONES }, (_, i) => (
          <i key={i}>{i + 1}</i>
        ))}
      </div>
      {seguir && <b className="d-fondo-celda" />}
    </div>
  )
}
