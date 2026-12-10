import { useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"
import { TESTIGOS, URGENCIAS, findTestigo } from "../data/testigos"
import { findServicio } from "../data/talleres"
import { precioServicio } from "../lib/formato"

const t = { fill: "none", stroke: "currentColor", strokeWidth: 1.7 }
const r = { ...t, strokeLinecap: "round", strokeLinejoin: "round" }
// Dibujos propios de los testigos (símbolos de tablero simplificados).
const ICONOS = {
  motor: <path {...r} d="M5 9h3l1-2h5l1 2h2v2h2v4h-2v2h-3l-2 2H8l-1-2H5z" />,
  aceite: (
    <>
      <path {...r} d="M3 11h6l2-2h7l3-2-3 7H7l-2-2H3z" />
      <path
        {...r}
        d="M20 15.5c0 .9-.6 1.5-1.2 1.5s-1.2-.6-1.2-1.5.6-1.6 1.2-2.4c.6.8 1.2 1.5 1.2 2.4z"
      />
    </>
  ),
  bateria: <path {...r} d="M4 8h16v10H4z M7 8V6h3v2 M14 8V6h3v2 M7 13h3 M14 13h3 M15.5 11.5v3" />,
  frenos: (
    <>
      <circle {...t} cx="12" cy="12" r="5" />
      <path {...r} d="M6 6a8.5 8.5 0 0 0 0 12 M18 6a8.5 8.5 0 0 1 0 12 M12 9.5v3 M12 14.4v.1" />
    </>
  ),
  temperatura: (
    <path
      {...r}
      d="M12 4v9 M12 4h3 M12 7h3 M12 10h3 M9.5 15.5a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0 M5 19c2 1 3-1 5 0s3 1 5 0 3-1 4 0"
    />
  ),
  llantas: <path {...r} d="M7 7c-2 3-2 7 0 10h10c2-3 2-7 0-10 M12 9v4 M12 15v.1" />,
}

export function IconoTestigo({ id }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {ICONOS[id]}
    </svg>
  )
}

// Encendido del tablero (V4.10.18, A1 y A2). La primera vez que el tablero entra en pantalla, todos
// los testigos se encienden y se apagan uno por uno (1.2 s); después, los que dicen «Detente»
// parpadean dos veces a 1 Hz y se apagan; solo el elegido queda encendido. Los colores siguen la convención de ISO 2575, citada
// en INVESTIGACION_TALLER.md: rojo para detenerse y ámbar para el resto de las advertencias (el verde
// es solo informativo, así que ningún testigo de falla se enciende en verde). No
// se dice que todos los autos hagan esta prueba al dar contacto: aquí solo es la forma de presentar
// el tablero. Con movimiento reducido, o sin IntersectionObserver, se pasa directo al estado final.
const DURACION_ENCENDIDO = 1300

function useEncendido() {
  const ref = useRef(null)
  const [fase, setFase] = useState("apagado")
  useEffect(() => {
    const quieto = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    const nodo = ref.current
    if (quieto || !nodo || typeof IntersectionObserver === "undefined") {
      setFase("listo")
      return undefined
    }
    let reloj
    const observador = new IntersectionObserver(
      (entradas) => {
        if (!entradas.some((e) => e.isIntersecting)) return
        observador.disconnect()
        setFase("enciende")
        reloj = setTimeout(() => setFase("listo"), DURACION_ENCENDIDO)
      },
      { threshold: 0.6 },
    )
    observador.observe(nodo)
    return () => {
      observador.disconnect()
      clearTimeout(reloj)
    }
  }, [])
  return [ref, fase]
}

// Agujas de Vértice: un velocímetro y un tacómetro que barren de cero al tope y regresan mientras
// el tablero se enciende. Decorativas.
function Agujas() {
  return (
    <svg className="t-agujas" viewBox="0 0 176 48" aria-hidden="true" focusable="false">
      {[28, 148].map((cx) => (
        <g key={cx}>
          <path className="t-agujas-arco" d={`M${cx - 24} 44a24 24 0 0 1 48 0`} />
          <path
            className="t-agujas-marcas"
            d={`M${cx - 24} 44h4 M${cx} 20v4 M${cx + 24} 44h-4 M${cx - 17} 27l3 3 M${cx + 17} 27l-3 3`}
          />
          <line className="t-aguja" x1={cx} y1="44" x2={cx - 19} y2="44" />
          <circle cx={cx} cy="44" r="2.5" />
        </g>
      ))}
    </svg>
  )
}

// «¿Qué luz se encendió?»: seis testigos y la lectura del elegido para el taller del tema.
export default function Testigos({ taller }) {
  const [tablero, fase] = useEncendido()
  const [elegido, setElegido] = useState("motor")
  const testigo = findTestigo(elegido)
  const oferta = testigo.taller[taller.id]
  const servicio = oferta.servicio ? findServicio(taller, oferta.servicio) : null
  const urgencia = URGENCIAS[testigo.urgencia]
  return (
    <>
      {taller.id === "vertice" && (
        <div className="t-agujas-fila" data-fase={fase}>
          <Agujas />
        </div>
      )}
      <div
        ref={tablero}
        className="t-tablero"
        role="group"
        aria-label="Testigos del tablero"
        data-fase={fase}
      >
        {TESTIGOS.map((x, i) => (
          <button
            key={x.id}
            type="button"
            className="t-testigo"
            data-urgente={x.urgencia === "ya" || undefined}
            style={{ "--n": i, "--foco": `var(--t-${x.urgencia === "ya" ? "urgente" : "espera"})` }}
            aria-pressed={x.id === elegido}
            aria-controls="t-lectura"
            onClick={() => setElegido(x.id)}
          >
            <IconoTestigo id={x.id} />
            <span>{x.nombre}</span>
          </button>
        ))}
      </div>
      <div id="t-lectura" className="t-lectura" aria-live="polite" key={elegido}>
        <div className="t-lectura-cab">
          <h3>{testigo.titulo}</h3>
          <span className={`t-urgencia t-nivel-${urgencia.nivel}`}>
            <i aria-hidden="true" />
            {urgencia.nombre}
          </span>
        </div>
        <div className="t-lectura-cuerpo">
          <div>
            <h4>Qué puede ser</h4>
            <p>{testigo.que}</p>
          </div>
          <div>
            <h4>Qué hacer ahora</h4>
            <p>{testigo.hacer}</p>
          </div>
          <div className="t-lectura-oferta">
            <h4>En {taller.corto}</h4>
            <p>{oferta.nota}</p>
            <p className="t-lectura-precio">
              <span>{servicio ? servicio.nombre : "Revisión de presión y ponchaduras"}</span>
              <b className="t-num">{precioServicio(servicio)}</b>
            </p>
          </div>
        </div>
        <Link className="t-btn t-btn-p" to={`/taller/cita?testigo=${testigo.id}`}>
          Agendar revisión
        </Link>
      </div>
    </>
  )
}
