import { useEffect, useState } from "react"

// Sección en pantalla (scroll spy) con IntersectionObserver: devuelve el id de la primera sección
// que cruza la franja de lectura (del 30 % al 40 % de la altura de la ventana). Lo usa el índice
// de la carta de Ladera (V4.10.15); es el mismo método del encabezado de Psicólogo (V4.10.11).
export default function useSeccionVisible(ids) {
  const [visible, setVisible] = useState(null)
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return undefined
    const dentro = new Set()
    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) =>
          e.isIntersecting ? dentro.add(e.target.id) : dentro.delete(e.target.id),
        )
        setVisible(ids.find((id) => dentro.has(id)) ?? null)
      },
      { rootMargin: "-30% 0px -60% 0px" },
    )
    ids.forEach((id) => {
      const nodo = document.getElementById(id)
      if (nodo) observador.observe(nodo)
    })
    return () => observador.disconnect()
  }, [ids])
  return visible
}
