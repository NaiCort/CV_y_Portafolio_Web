import { useEffect, useRef } from "react"
import {
  MARGEN_TEXTO,
  MEDIDAS,
  avance,
  caja,
  cercanas,
  excluidas,
  marcasIniciales,
  rejilla,
} from "../lib/celdas"

// Libro mayor de la portada. V4.6.7: renglones que se iban palomeando, la idea de «cotejar».
// V4.10.20 (pedido de Ian, docs/investigacion-2026-12/21_Cotejo_portada_celdas.md): ahora es una hoja
// de cálculo con la cuadrícula que respondía al cursor en el inicio del sitio en V4.8.3. Al cargar,
// algunas celdas aparecen palomeadas, más alrededor del título; con un mouse, la cuadrícula se marca
// alrededor del cursor y las celdas cercanas se rellenan con una paloma que se borra a los 4 s. Una
// celda ámbar que el cursor toca se cuadra en verde y se queda así.
//
// El texto manda: las celdas que tocan los renglones del título, la bajada o los botones nunca llevan
// marca. Es decorativo; con movimiento reducido no hay trazos ni desvanecidos, y en el teléfono (sin
// cursor) solo se ven la cuadrícula y las palomas iniciales.
const LINEA = "#d3dbda"
const FOCO = "rgba(16, 35, 42, 0.24)"
const RADIO_FOCO = 170
const COLORES = {
  ok: { trazo: "#0f5c6e", fondo: "rgba(15, 92, 110, 0.07)" },
  ojo: { trazo: "#c98a0c", fondo: "rgba(201, 138, 12, 0.1)" },
  verde: { trazo: "#2f7d4f", fondo: "rgba(47, 125, 79, 0.13)" },
}
const PASO_ENTRADA = 12
const TRAZO = 240
const VIDA = 4000
const DESVANECE = 600

// Paloma con el trazo de un libro mayor; `p` de 0 a 1 la dibuja por partes.
function paloma(ctx, x, y, color, p = 1) {
  const a = [x - 4, y]
  const b = [x - 1, y + 3.5]
  const c = [x + 5, y - 4]
  const l1 = Math.hypot(b[0] - a[0], b[1] - a[1])
  const l2 = Math.hypot(c[0] - b[0], c[1] - b[1])
  const largo = (l1 + l2) * p
  ctx.strokeStyle = color
  ctx.lineWidth = 1.7
  ctx.lineCap = "round"
  ctx.lineJoin = "round"
  ctx.beginPath()
  ctx.moveTo(a[0], a[1])
  if (largo <= l1) {
    const t = largo / l1
    ctx.lineTo(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t)
  } else {
    const t = (largo - l1) / l2
    ctx.lineTo(b[0], b[1])
    ctx.lineTo(b[0] + (c[0] - b[0]) * t, b[1] + (c[1] - b[1]) * t)
  }
  ctx.stroke()
}

// Zonas del texto, relativas al lienzo: cada renglón del título y de la bajada, y cada botón.
function zonasDeTexto(portada, origen) {
  const zonas = []
  const agregar = (r) => {
    if (r.width > 0 && r.height > 0)
      zonas.push({ x: r.left - origen.left, y: r.top - origen.top, ancho: r.width, alto: r.height })
  }
  for (const nodo of portada.querySelectorAll("h1, .d-bajada")) {
    const rango = document.createRange()
    rango.selectNodeContents(nodo)
    for (const r of rango.getClientRects()) agregar(r)
  }
  for (const boton of portada.querySelectorAll(".d-acciones > *"))
    agregar(boton.getBoundingClientRect())
  return zonas
}

export default function LibroMayor() {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext?.("2d")
    const portada = canvas?.parentElement
    if (!ctx || !portada) return undefined
    const quieto = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    const fino = window.matchMedia?.("(hover: hover) and (pointer: fine)").matches

    let ancho = 0
    let alto = 0
    let hoja = null
    let zonas = []
    let fuera = new Set()
    let iniciales = []
    let porClave = new Map()
    let inicio = 0
    let cuadro = 0
    let puntero = null
    const rellenas = new Map()
    const cuadradas = new Map()
    const datos = { palomas: -1, rellenas: -1 }
    let activo = true

    const centro = (c, r) => {
      const k = caja(hoja, c, r)
      return { x: k.x + 14, y: k.y + k.alto / 2, k }
    }
    const lineas = () => {
      const { desfase, celda } = hoja
      ctx.beginPath()
      for (let r = 0; r <= hoja.renglones; r++) {
        const y = Math.round(r * celda.alto) + 0.5
        ctx.moveTo(0, y)
        ctx.lineTo(ancho, y)
      }
      for (let c = 0; c < hoja.columnas; c++) {
        const x = Math.round(desfase + c * celda.ancho) + 0.5
        ctx.moveTo(x, 0)
        ctx.lineTo(x, alto)
      }
      ctx.stroke()
    }
    // Recorta el texto: lo que se dibuje después no cae sobre las letras ni los botones.
    const sinTexto = () => {
      ctx.beginPath()
      ctx.rect(0, 0, ancho, alto)
      for (const z of zonas)
        ctx.rect(
          z.x - MARGEN_TEXTO,
          z.y - MARGEN_TEXTO,
          z.ancho + 2 * MARGEN_TEXTO,
          z.alto + 2 * MARGEN_TEXTO,
        )
      ctx.clip("evenodd")
    }
    const avisar = (clave, valor) => {
      if (datos[clave] === valor) return
      datos[clave] = valor
      canvas.dataset[clave] = String(valor)
    }

    const dibujar = () => {
      cuadro = 0
      const t = performance.now()
      ctx.clearRect(0, 0, ancho, alto)
      ctx.lineWidth = 1
      ctx.strokeStyle = LINEA
      lineas()

      ctx.save()
      sinTexto()
      if (puntero) {
        const foco = ctx.createRadialGradient(
          puntero.x,
          puntero.y,
          0,
          puntero.x,
          puntero.y,
          RADIO_FOCO,
        )
        foco.addColorStop(0, FOCO)
        foco.addColorStop(1, "rgba(16, 35, 42, 0)")
        ctx.strokeStyle = foco
        lineas()
      }

      const n = quieto ? iniciales.length : Math.floor((t - inicio) / PASO_ENTRADA)
      let sigue = n < iniciales.length
      for (const m of iniciales.slice(0, n)) {
        const { x, y, k } = centro(m.c, m.r)
        if (m.tipo === "linea") {
          ctx.fillStyle = "#bcc7c5"
          ctx.fillRect(k.x + 8, y - 1, 14 + m.largo * (k.ancho - 26), 2)
          continue
        }
        const cuadrada = cuadradas.get(`${m.c},${m.r}`)
        if (cuadrada !== undefined) continue
        ctx.fillStyle = COLORES[m.tipo].fondo
        ctx.fillRect(k.x + 1, k.y + 1, k.ancho - 1, k.alto - 1)
        paloma(ctx, x, y, COLORES[m.tipo].trazo)
      }
      for (const [clave, desde] of cuadradas) {
        const [c, r] = clave.split(",").map(Number)
        const { x, y, k } = centro(c, r)
        const p = quieto ? 1 : avance(t, desde, TRAZO)
        if (p < 1) sigue = true
        ctx.fillStyle = COLORES.verde.fondo
        ctx.fillRect(k.x + 1, k.y + 1, k.ancho - 1, k.alto - 1)
        paloma(ctx, x, y, COLORES.verde.trazo, p)
      }
      for (const [clave, celda] of rellenas) {
        const vivo = quieto ? (t < celda.hasta ? 1 : 0) : 1 - avance(t, celda.hasta, DESVANECE)
        if (vivo <= 0) {
          rellenas.delete(clave)
          continue
        }
        sigue = true
        const [c, r] = clave.split(",").map(Number)
        const { x, y, k } = centro(c, r)
        ctx.globalAlpha = vivo
        ctx.fillStyle = COLORES.verde.fondo
        ctx.fillRect(k.x + 1, k.y + 1, k.ancho - 1, k.alto - 1)
        paloma(ctx, x, y, COLORES.verde.trazo, quieto ? 1 : avance(t, celda.desde, TRAZO))
        ctx.globalAlpha = 1
      }
      ctx.restore()

      avisar("palomas", Math.min(n, iniciales.length))
      avisar("rellenas", rellenas.size)
      if (sigue) cuadro = requestAnimationFrame(dibujar)
    }
    const pedir = () => {
      if (!cuadro) cuadro = requestAnimationFrame(dibujar)
    }

    const medir = (forzar = false) => {
      const origen = canvas.getBoundingClientRect()
      if (!forzar && inicio && origen.width === ancho && origen.height === alto) return
      const cambioTamano = origen.width !== ancho || origen.height !== alto
      ancho = origen.width
      alto = origen.height
      const ppp = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(ancho * ppp)
      canvas.height = Math.round(alto * ppp)
      ctx.setTransform(ppp, 0, 0, ppp, 0, 0)
      const titulo = portada.querySelector("h1")?.getBoundingClientRect()
      const celda = ancho < 640 ? MEDIDAS.telefono : MEDIDAS.escritorio
      hoja = rejilla(ancho, alto, celda, titulo ? titulo.left - origen.left : 0)
      zonas = zonasDeTexto(portada, origen)
      fuera = excluidas(hoja, zonas)
      const cercaDe = titulo && {
        x: titulo.left - origen.left,
        y: titulo.top - origen.top,
        ancho: titulo.width,
        alto: titulo.height,
      }
      iniciales = marcasIniciales(hoja, fuera, cercaDe)
      porClave = new Map(iniciales.map((m) => [`${m.c},${m.r}`, m]))
      if (cambioTamano) {
        rellenas.clear()
        cuadradas.clear()
      }
      if (!inicio) inicio = performance.now()
      pedir()
    }

    const mover = (e) => {
      if (e.pointerType === "touch" || !hoja) return
      const origen = canvas.getBoundingClientRect()
      puntero = { x: e.clientX - origen.left, y: e.clientY - origen.top }
      const t = performance.now()
      for (const { c, r } of cercanas(hoja, puntero.x, puntero.y)) {
        const clave = `${c},${r}`
        if (fuera.has(clave) || cuadradas.has(clave)) continue
        const inicial = porClave.get(clave)
        if (inicial?.tipo === "ojo") cuadradas.set(clave, t)
        else if (inicial?.tipo === "ok") continue
        else {
          const ya = rellenas.get(clave)
          rellenas.set(clave, { desde: ya ? ya.desde : t, hasta: t + VIDA })
        }
      }
      pedir()
    }
    const salir = () => {
      puntero = null
      pedir()
    }

    medir()
    const obs = typeof ResizeObserver === "function" ? new ResizeObserver(() => medir()) : null
    obs?.observe(canvas)
    // Literata cambia el tamaño de los renglones del título: se vuelven a medir al cargar.
    document.fonts?.ready?.then(() => activo && medir(true))
    if (fino) {
      portada.addEventListener("pointermove", mover, { passive: true })
      portada.addEventListener("pointerleave", salir)
    }
    return () => {
      activo = false
      cancelAnimationFrame(cuadro)
      obs?.disconnect()
      portada.removeEventListener("pointermove", mover)
      portada.removeEventListener("pointerleave", salir)
    }
  }, [])
  return <canvas ref={ref} className="d-libro" aria-hidden="true" />
}
