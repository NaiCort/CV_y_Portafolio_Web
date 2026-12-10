import { useEffect, useRef } from "react"
import { VELOCIDAD_MINIMA, anguloDe, diferencia, frenar, velocidadAlSoltar } from "../lib/giro"

// Disco de pesas de 20 kg: la firma de Brío. Gira mientras cruza la pantalla, sin importar en qué
// parte de la página esté. Desde V4.10.10 ese giro es de CSS (animation-timeline: view(), en
// gimnasio.css): el navegador lo calcula fuera del hilo principal. Sin soporte o con movimiento
// reducido, el disco queda quieto e inclinado.
//
// Desde V4.10.17 también se gira a mano (Pointer Events): se agarra con el ratón o el dedo, sigue
// al puntero alrededor de su centro y, al soltarlo, sigue girando con inercia hasta frenarse. Son
// dos capas: el marco lleva el giro del desplazamiento y la capa interior el de la mano, así que
// los dos se suman sin pelearse. En el teléfono el disco solo toma el deslizamiento horizontal
// (touch-action: pan-y): deslizar hacia arriba o abajo sigue moviendo la página. Con movimiento
// reducido se gira mientras se arrastra, pero no sigue solo al soltarlo. Es decorativo: sigue fuera
// del árbol de accesibilidad y no recibe el foco.
const C = 300
const TORNILLOS = Array.from({ length: 6 }, (_, i) => {
  const a = (i * Math.PI) / 3
  return [C + 70 * Math.cos(a), C + 70 * Math.sin(a)]
})

function useGiroAMano(marco, capa) {
  useEffect(() => {
    const nodo = marco.current
    const mano = capa.current
    if (!nodo || !mano || typeof window.PointerEvent === "undefined") return undefined
    let giro = 0
    let arrastre = null
    let velocidad = 0
    let cuadro = 0
    let antes = 0
    const reducido = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    const pintar = () => {
      mano.style.transform = `rotate(${giro.toFixed(2)}deg)`
    }
    const parar = () => {
      cancelAnimationFrame(cuadro)
      cuadro = 0
    }
    const inercia = (t) => {
      const ms = Math.min(48, t - antes)
      antes = t
      giro += velocidad * ms
      velocidad = frenar(velocidad, ms)
      pintar()
      cuadro = Math.abs(velocidad) > VELOCIDAD_MINIMA ? requestAnimationFrame(inercia) : 0
    }
    const abajo = (e) => {
      if (e.button !== 0) return
      parar()
      const caja = nodo.getBoundingClientRect()
      const cx = caja.left + caja.width / 2
      const cy = caja.top + caja.height / 2
      arrastre = {
        id: e.pointerId,
        cx,
        cy,
        angulo: anguloDe(e.clientX, e.clientY, cx, cy),
        muestras: [[e.timeStamp, giro]],
      }
      nodo.setPointerCapture?.(e.pointerId)
      nodo.classList.add("is-agarrado")
    }
    const mover = (e) => {
      if (!arrastre || e.pointerId !== arrastre.id) return
      const angulo = anguloDe(e.clientX, e.clientY, arrastre.cx, arrastre.cy)
      giro += diferencia(arrastre.angulo, angulo)
      arrastre.angulo = angulo
      arrastre.muestras.push([e.timeStamp, giro])
      if (arrastre.muestras.length > 12) arrastre.muestras.shift()
      pintar()
    }
    const soltar = (e) => {
      if (!arrastre || e.pointerId !== arrastre.id) return
      const v = velocidadAlSoltar(arrastre.muestras, e.timeStamp)
      arrastre = null
      nodo.classList.remove("is-agarrado")
      if (e.type === "pointercancel" || reducido() || Math.abs(v) <= VELOCIDAD_MINIMA) return
      velocidad = v
      antes = performance.now()
      cuadro = requestAnimationFrame(inercia)
    }
    nodo.addEventListener("pointerdown", abajo)
    nodo.addEventListener("pointermove", mover)
    nodo.addEventListener("pointerup", soltar)
    nodo.addEventListener("pointercancel", soltar)
    return () => {
      parar()
      nodo.removeEventListener("pointerdown", abajo)
      nodo.removeEventListener("pointermove", mover)
      nodo.removeEventListener("pointerup", soltar)
      nodo.removeEventListener("pointercancel", soltar)
    }
  }, [marco, capa])
}

export default function Disco({ className }) {
  const marco = useRef(null)
  const capa = useRef(null)
  useGiroAMano(marco, capa)
  return (
    <div ref={marco} className={`b-disco ${className || ""}`} aria-hidden="true">
      <div ref={capa} className="b-disco-mano">
        <svg viewBox="0 0 600 600">
          <defs>
            <path id="brio-anillo" d="M 68,300 a 232,232 0 1,1 464,0 a 232,232 0 1,1 -464,0" />
          </defs>
          <circle cx={C} cy={C} r={296} className="b-disco-hule" />
          <circle cx={C} cy={C} r={286} className="b-disco-surco" />
          <circle cx={C} cy={C} r={278} className="b-disco-surco" />
          <circle cx={C} cy={C} r={238} className="b-disco-color" />
          <circle cx={C} cy={C} r={150} className="b-disco-hule" />
          <circle cx={C} cy={C} r={78} className="b-disco-buje" />
          <circle cx={C} cy={C} r={62} className="b-disco-buje-interior" />
          <circle cx={C} cy={C} r={26} className="b-disco-centro" />
          {TORNILLOS.map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r={4} className="b-disco-tornillo" />
          ))}
          <text className="b-disco-texto">
            <textPath href="#brio-anillo" textLength="1430" lengthAdjust="spacing">
              BRÍO · 20 KG · CINCO SUCURSALES · UN SOLO CLUB ·
            </textPath>
          </text>
        </svg>
      </div>
    </div>
  )
}
