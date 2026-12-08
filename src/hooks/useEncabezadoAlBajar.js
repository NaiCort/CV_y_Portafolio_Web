import { useEffect, useRef } from "react"

// Encabezado que acompaña al bajar (V4.10.11, docs/DECISIONES.md DEC-044). El encabezado de la demo es
// `position: sticky` bajo la barra de demo; este gancho solo decide cuándo se esconde:
// - en el teléfono (640 px o menos) se oculta al bajar más de su propia altura y vuelve en cuanto
//   la persona sube 8 px, cerca del inicio, con el menú abierto o con el foco dentro de él;
// - en pantallas más anchas siempre se ve.
// Marca `data-oculto` en el elemento (el CSS de cada demo hace el movimiento) y `data-despegado`
// cuando la página ya no está en su inicio. Escucha el desplazamiento de forma pasiva, con
// requestAnimationFrame, y no agrega dependencias. Sirve para cualquier demo: Psicólogo es la primera.
const TELEFONO = "(max-width: 640px)"
const SUBIDA = 8

export default function useEncabezadoAlBajar({ menuAbierto = false } = {}) {
  const ref = useRef(null)
  const menu = useRef(menuAbierto)

  useEffect(() => {
    const nodo = ref.current
    if (!nodo || typeof window === "undefined" || !window.matchMedia) return undefined
    const telefono = window.matchMedia(TELEFONO)
    let ultimo = window.scrollY
    let pendiente = 0

    const mostrar = () => nodo.removeAttribute("data-oculto")
    const revisar = () => {
      pendiente = 0
      const y = window.scrollY
      nodo.toggleAttribute("data-despegado", y > 4)
      const alto = nodo.offsetHeight
      // Solo el foco del teclado lo retiene: tras tocar un enlace del menú, el encabezado se va.
      let conFoco
      try {
        conFoco = Boolean(nodo.querySelector(":focus-visible"))
      } catch {
        conFoco = nodo.contains(document.activeElement)
      }
      if (!telefono.matches || menu.current || conFoco || y <= alto) {
        mostrar()
        ultimo = y
        return
      }
      if (y > ultimo) nodo.setAttribute("data-oculto", "")
      else if (ultimo - y >= SUBIDA) mostrar()
      else return
      ultimo = y
    }
    const alDesplazar = () => {
      if (!pendiente) pendiente = requestAnimationFrame(revisar)
    }

    window.addEventListener("scroll", alDesplazar, { passive: true })
    nodo.addEventListener("focusin", mostrar)
    telefono.addEventListener?.("change", revisar)
    revisar()
    return () => {
      window.removeEventListener("scroll", alDesplazar)
      nodo.removeEventListener("focusin", mostrar)
      telefono.removeEventListener?.("change", revisar)
      if (pendiente) cancelAnimationFrame(pendiente)
    }
  }, [])

  useEffect(() => {
    menu.current = menuAbierto
    if (menuAbierto) ref.current?.removeAttribute("data-oculto")
  }, [menuAbierto])

  return ref
}
