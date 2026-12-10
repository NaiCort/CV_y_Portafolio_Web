import { useEffect, useRef } from "react"

// Disco de freno que gira con el desplazamiento (V4.10.18, A4). Son 60 cuadros renderizados en
// Blender (scripts/disco-freno-taller.blend.py). El disco se repite cada 72°, así que el índice da la
// vuelta sin salto. En el teléfono, con movimiento reducido o con ahorro de datos se queda la imagen
// fija del cuadro 0. Los otros 59 (unos 390 KB) bajan solo en pantallas anchas y al acercarse a la
// sección. Es decorativo: no tiene texto alternativo.
const CUADROS = 60
const VUELTAS = 3 // periodos de 72° mientras la sección cruza la pantalla
const cuadro = (i) => `/taller/disco/${String(i).padStart(2, "0")}.webp`

export default function DiscoFreno() {
  const ref = useRef(null)
  useEffect(() => {
    const img = ref.current
    const quieto = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    const ancho = window.matchMedia?.("(min-width: 900px)").matches
    const ahorro = navigator.connection?.saveData
    if (!img || quieto || !ancho || ahorro || typeof IntersectionObserver === "undefined")
      return undefined
    const listos = new Array(CUADROS).fill(false)
    listos[0] = true
    const cargas = []
    let actual = 0
    let pendiente = 0
    const pintar = () => {
      pendiente = 0
      const caja = img.getBoundingClientRect()
      const alto = window.innerHeight
      const avance = Math.min(1, Math.max(0, (alto - caja.top) / (alto + caja.height)))
      let i = Math.floor(avance * CUADROS * VUELTAS) % CUADROS
      // Si ese cuadro aún no baja, se queda el último que sí está.
      if (!listos[i]) i = actual
      if (i !== actual) {
        actual = i
        img.src = cuadro(i)
      }
    }
    const alDesplazar = () => {
      if (!pendiente) pendiente = requestAnimationFrame(pintar)
    }
    const observador = new IntersectionObserver(
      (entradas) => {
        if (!entradas.some((e) => e.isIntersecting)) return
        observador.disconnect()
        for (let i = 1; i < CUADROS; i += 1) {
          const previo = new Image()
          previo.decoding = "async"
          previo.onload = () => {
            listos[i] = true
          }
          previo.src = cuadro(i)
          cargas.push(previo)
        }
        window.addEventListener("scroll", alDesplazar, { passive: true })
        pintar()
      },
      { rootMargin: "400px 0px" },
    )
    observador.observe(img)
    return () => {
      observador.disconnect()
      window.removeEventListener("scroll", alDesplazar)
      cancelAnimationFrame(pendiente)
      cargas.forEach((c) => {
        c.onload = null
      })
    }
  }, [])
  return (
    <img
      ref={ref}
      className="t-disco"
      src={cuadro(0)}
      width={389}
      height={318}
      alt=""
      loading="lazy"
      decoding="async"
    />
  )
}
