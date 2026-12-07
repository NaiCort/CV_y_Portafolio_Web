import { useEffect, useRef, useState } from "react"
import { useReducedMotion } from "framer-motion"
import { CUARTOS } from "../data/torre"

// Recorrido 360° (DEC-035 y DEC-036). Panoramas CC0 de Poly Haven presentados como «interior de
// referencia»: no son el departamento. El visor (Photo Sphere Viewer sobre three) se descarga solo
// al pedir el recorrido. Los cuartos también se cambian con botones fuera del lienzo, para el
// teclado y los lectores de pantalla.

const archivo = (id) => {
  const ancho = window.matchMedia?.("(min-width: 900px)").matches ? 4096 : 2048
  return `/inmobiliaria/panoramas/${CUARTOS.find((c) => c.id === id).archivo}-${ancho}.webp`
}
const nombre = (id) => CUARTOS.find((c) => c.id === id).nombre
const marcadores = (id) =>
  CUARTOS.find((c) => c.id === id).enlaces.map((e) => ({
    id: `${id}-${e.a}`,
    position: { yaw: e.yaw, pitch: e.pitch },
    html: `<span class="cel-marcador">${nombre(e.a)} →</span>`,
    anchor: "center center",
    data: { cuarto: e.a },
  }))

function hayWebGL() {
  try {
    const c = document.createElement("canvas")
    return Boolean(c.getContext("webgl2") || c.getContext("webgl"))
  } catch {
    return false
  }
}

export default function Recorrido360() {
  const [estado, setEstado] = useState("inicial")
  const [cuarto, setCuarto] = useState(CUARTOS[0].id)
  const contenedor = useRef(null)
  const visor = useRef(null)
  const reducido = useReducedMotion()

  useEffect(() => {
    const v = visor
    return () => v.current?.destruir()
  }, [])

  const elegir = (id) => {
    if (!id) return
    setCuarto(id)
    visor.current?.cambiar(archivo(id), marcadores(id)).catch(() => setEstado("error"))
  }

  const abrir = async () => {
    if (!hayWebGL()) {
      setEstado("error")
      return
    }
    setEstado("cargando")
    try {
      const { crearVisor } = await import("../lib/visor360")
      visor.current = crearVisor(contenedor.current, {
        panorama: archivo(cuarto),
        marcadores: marcadores(cuarto),
        alElegir: elegir,
        movimientoReducido: Boolean(reducido),
      })
      setEstado("listo")
    } catch {
      setEstado("error")
    }
  }

  return (
    <div className="cel-recorrido" data-estado={estado}>
      <div className="cel-cuartos" role="group" aria-label="Espacios del recorrido">
        {CUARTOS.map((c) => (
          <button
            key={c.id}
            type="button"
            aria-pressed={c.id === cuarto}
            disabled={estado === "cargando"}
            onClick={() => elegir(c.id)}
          >
            {c.nombre}
          </button>
        ))}
      </div>
      <div className="cel-visor">
        <div ref={contenedor} className="cel-visor-lienzo" />
        {estado === "inicial" && (
          <div className="cel-visor-portada">
            <p>
              Recorrido 360° por un interior de referencia: {CUARTOS.length} espacios. Arrastra para
              mirar alrededor y toca las flechas para pasar de un cuarto a otro.
            </p>
            <button type="button" className="cel-btn cel-btn-p" onClick={abrir}>
              Abrir el recorrido 360°
            </button>
            <small>Descarga entre 0.3 y 0.6 MB por espacio.</small>
          </div>
        )}
        {estado === "cargando" && (
          <p className="cel-visor-portada" role="status">
            Cargando el recorrido…
          </p>
        )}
        {estado === "error" && (
          <div className="cel-visor-portada" role="alert">
            <p>
              Este navegador no pudo mostrar el recorrido 360° (necesita WebGL). Puedes ver el
              panorama de «{nombre(cuarto)}» como imagen plana.
            </p>
            <a className="cel-btn" href={archivo(cuarto)} target="_blank" rel="noopener noreferrer">
              Ver la imagen plana
            </a>
          </div>
        )}
      </div>
      <p className="cel-nota">
        Interior de referencia: panoramas de Poly Haven (CC0), no fotografías de Celosía. Los
        acabados del departamento se eligen en la sala de ventas.
      </p>
    </div>
  )
}
