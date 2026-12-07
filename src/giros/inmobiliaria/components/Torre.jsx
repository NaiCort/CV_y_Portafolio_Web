import { useCallback, useEffect, useRef, useState } from "react"
import { RotateCcw, RotateCw } from "lucide-react"
import SILUETAS from "../data/siluetas.json"
import { PISOS } from "../data/torre"

// Torre que gira al arrastrar (docs/FICHA_INMOBILIARIA.md, «Movimiento»): 24 vistas renderizadas
// con Blender, una cada 15°, y por cada vista la silueta de cada piso proyectada desde la cámara
// (data/siluetas.json), para señalar y tocar el piso sobre la imagen. Nunca gira sola. El teclado
// usa el control deslizante y los botones; los pisos también se eligen desde la lista de Inicio.

const VISTAS = SILUETAS.vistas.length
// Cada silueta es la envolvente de la caja del piso, así que se encima con las vecinas por la cara
// de arriba o la de abajo, que en realidad tapa el piso de al lado. La cámara del render está a la
// altura del piso 6: se dibujan primero los pisos más lejanos a esa altura y al final los más
// cercanos, para que al tocar gane siempre la fachada que se ve.
const PISO_CAMARA = 6
const ORDEN = [...PISOS].sort((a, b) => Math.abs(b - PISO_CAMARA) - Math.abs(a - PISO_CAMARA))
const PASO_PX = 16
const vistaSrc = (i) => `/inmobiliaria/torre/vista-${String(i).padStart(2, "0")}.webp`
const mod = (n) => ((n % VISTAS) + VISTAS) % VISTAS
const grados = (i) => Math.round((i * 360) / VISTAS)

let precargadas = false
function precargarVistas() {
  if (precargadas || typeof Image === "undefined") return
  precargadas = true
  for (let i = 1; i < VISTAS; i++) {
    const img = new Image()
    img.decoding = "async"
    img.src = vistaSrc(i)
  }
}

export default function Torre({ piso, onPiso }) {
  const [vista, setVista] = useState(0)
  const [sobre, setSobre] = useState(null)
  const arrastre = useRef(null)

  // Las demás vistas bajan después de pintar la primera (la imagen principal), salvo con ahorro de
  // datos: entonces esperan al primer giro.
  useEffect(() => {
    if (navigator.connection?.saveData) return undefined
    const t = setTimeout(precargarVistas, 1200)
    return () => clearTimeout(t)
  }, [])

  const girar = useCallback((paso) => {
    precargarVistas()
    setVista((v) => mod(v + paso))
  }, [])

  const pisoDe = (target) => {
    const n = Number(target?.closest?.("[data-piso]")?.dataset.piso)
    return Number.isFinite(n) && n > 0 ? n : null
  }

  const alBajar = (e) => {
    if (e.button !== undefined && e.button !== 0) return
    precargarVistas()
    arrastre.current = { x: e.clientX, vista, movido: false, piso: pisoDe(e.target) }
    e.currentTarget.setPointerCapture?.(e.pointerId)
  }
  const alMover = (e) => {
    const a = arrastre.current
    if (!a) {
      if (e.pointerType === "mouse") setSobre(pisoDe(e.target))
      return
    }
    const dx = e.clientX - a.x
    if (Math.abs(dx) > 6) a.movido = true
    if (a.movido) setVista(mod(a.vista - Math.round(dx / PASO_PX)))
  }
  const alSoltar = () => {
    const a = arrastre.current
    arrastre.current = null
    if (a && !a.movido && a.piso) onPiso(a.piso)
  }

  const siluetas = SILUETAS.vistas[vista]
  const marcado = sobre ?? piso
  return (
    <figure className="cel-torre">
      <div
        className="cel-torre-escena"
        onPointerDown={alBajar}
        onPointerMove={alMover}
        onPointerUp={alSoltar}
        onPointerCancel={() => (arrastre.current = null)}
        onPointerLeave={() => setSobre(null)}
      >
        <img
          src={vistaSrc(vista)}
          width={SILUETAS.ancho}
          height={SILUETAS.alto}
          alt="Render de la torre Celosía sobre su maqueta, con la celosía ocre en la fachada"
          fetchPriority="high"
          draggable="false"
        />
        <svg
          viewBox={`0 0 ${SILUETAS.ancho} ${SILUETAS.alto}`}
          aria-hidden="true"
          className="cel-torre-pisos"
        >
          {ORDEN.map((n) => (
            <polygon
              key={n}
              data-piso={n}
              points={siluetas[n]}
              className={n === marcado ? "activa" : undefined}
            />
          ))}
        </svg>
      </div>
      <figcaption className="cel-torre-controles">
        <button type="button" className="cel-icono" onClick={() => girar(-1)}>
          <RotateCcw size={18} aria-hidden="true" />
          <span className="cel-oculto">Girar la torre a la izquierda</span>
        </button>
        <label className="cel-giro">
          <span className="cel-oculto">Vista de la torre</span>
          <input
            type="range"
            min="0"
            max={VISTAS - 1}
            value={vista}
            aria-valuetext={`${grados(vista)} grados`}
            onChange={(e) => girar(Number(e.target.value) - vista)}
          />
        </label>
        <button type="button" className="cel-icono" onClick={() => girar(1)}>
          <RotateCw size={18} aria-hidden="true" />
          <span className="cel-oculto">Girar la torre a la derecha</span>
        </button>
        <span className="cel-num cel-grados" aria-hidden="true">
          {grados(vista)}°
        </span>
      </figcaption>
    </figure>
  )
}
