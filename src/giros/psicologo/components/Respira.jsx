import { useEffect, useId, useRef, useState } from "react"

// «Respira conmigo» (V4.10.2; figura nueva en V4.10.5; dos ritmos en V4.10.12, pedido de Ian).
// Un minuto de respiración que el visitante elige, inicia y detiene. Los ritmos y sus tiempos salen
// de docs/INVESTIGACION_RESPIRACION_Y_TRANSICIONES.md:
// - «Exhalación larga» (predeterminado): inhalar 4 s y exhalar 6 s, seis veces. Son 6 respiraciones
//   por minuto, la respiración lenta con más estudios a favor (variabilidad cardiaca y ansiedad).
// - «Cuadrada»: inhalar, sostener, exhalar y hacer una pausa, 4 s cada uno, cuatro veces (64 s). Es
//   la «respiración cuadrada» o «de caja» de Cleveland Clinic y del estudio de Balban (2023).
// La figura acompaña el conteo:
// - antes de empezar, el disco es invisible y diminuto dentro de su anillo;
// - al inhalar crece hasta llenar el anillo, y al exhalar se encoge hasta casi desaparecer;
// - al sostener o en la pausa, el disco se queda quieto y el anillo se marca;
// - al terminar o detener, se encoge del todo y se apaga.
// Es lo único lento de la página y solo corre a petición. Con movimiento reducido, el disco no
// cambia de tamaño: se aclara y se oscurece al mismo ritmo, y el conteo sigue en el centro.
const RITMOS = [
  {
    id: "larga",
    nombre: "Exhalación larga",
    tiempos: "4 y 6 s",
    ciclos: 6,
    fases: [
      { id: "inhala", texto: "Inhala", segundos: 4 },
      { id: "exhala", texto: "Exhala", segundos: 6 },
    ],
  },
  {
    id: "cuadrada",
    nombre: "Cuadrada",
    tiempos: "4, 4, 4 y 4 s",
    ciclos: 4,
    fases: [
      { id: "inhala", texto: "Inhala", segundos: 4 },
      { id: "sostiene", texto: "Sostén", segundos: 4 },
      { id: "exhala", texto: "Exhala", segundos: 4 },
      { id: "pausa", texto: "Pausa", segundos: 4 },
    ],
  },
]
const APAGADO = 0.9

export default function Respira({ titulo = "Respira conmigo, un minuto", children }) {
  const [estado, setEstado] = useState("quieto")
  const [corrio, setCorrio] = useState(false)
  const [ritmoId, setRitmoId] = useState(RITMOS[0].id)
  const [fase, setFase] = useState(0)
  const [ciclo, setCiclo] = useState(0)
  const [segundo, setSegundo] = useState(0)
  const reloj = useRef(null)
  const grupo = useId()
  useEffect(() => () => clearInterval(reloj.current), [])

  const ritmo = RITMOS.find((r) => r.id === ritmoId)
  const empezar = () => {
    clearInterval(reloj.current)
    setEstado("activo")
    setCorrio(true)
    setFase(0)
    setCiclo(0)
    setSegundo(0)
    const { fases, ciclos } = ritmo
    let f = 0
    let c = 0
    let s = 0
    reloj.current = setInterval(() => {
      s += 1
      if (s >= fases[f].segundos) {
        s = 0
        f = (f + 1) % fases.length
        if (f === 0) c += 1
        if (c >= ciclos) {
          clearInterval(reloj.current)
          setEstado("terminado")
          return
        }
        setFase(f)
        setCiclo(c)
      }
      setSegundo(s)
    }, 1000)
  }
  const detener = () => {
    clearInterval(reloj.current)
    setEstado("quieto")
  }

  const activo = estado === "activo"
  const actual = ritmo.fases[fase]
  // Duración de la transición de la figura: la de la fase en curso; al apagarse, menos de un
  // segundo; y nada antes de la primera vez, para que no se vea encogerse al cargar la página.
  const duracion = activo ? actual.segundos : corrio ? APAGADO : 0
  return (
    <div className="p-respira" data-estado={estado}>
      <div
        className="p-respira-figura"
        data-fase={activo ? actual.id : "quieta"}
        style={{ "--p-dur": `${duracion}s` }}
        aria-hidden="true"
      >
        <span className="p-respira-anillo" />
        <span className="p-respira-disco" />
        <span className="p-respira-centro">
          <span className="p-respira-palabra">{activo ? actual.texto : "Respira"}</span>
          {activo && <span className="p-respira-numero">{actual.segundos - segundo}</span>}
        </span>
      </div>
      <div className="p-respira-texto">
        <h2 id="respira-titulo">{titulo}</h2>
        {children}
        <fieldset className="p-respira-ritmos" disabled={activo}>
          <legend>Ritmo</legend>
          {RITMOS.map((r) => (
            <label key={r.id}>
              <input
                type="radio"
                name={grupo}
                value={r.id}
                checked={r.id === ritmoId}
                onChange={() => setRitmoId(r.id)}
              />
              <span>
                {r.nombre} <small>{r.tiempos}</small>
              </span>
            </label>
          ))}
        </fieldset>
        {/* Solo se anuncia el cambio de fase; el conteo de segundos está en la figura. */}
        <p className="p-respira-estado" role="status">
          {activo
            ? `${actual.texto}. Respiración ${ciclo + 1} de ${ritmo.ciclos}.`
            : estado === "terminado"
              ? "Terminaste el minuto. Puedes repetirlo cuando quieras."
              : ""}
        </p>
        <button type="button" className="p-btn p-btn-s" onClick={activo ? detener : empezar}>
          {activo ? "Detener" : estado === "terminado" ? "Repetir" : "Empezar"}
        </button>
        <p className="p-respira-aviso">
          Por la nariz si puedes y sin forzar: si te mareas o te falta el aire, cambia a la
          exhalación larga o vuelve a tu respiración normal.
        </p>
      </div>
    </div>
  )
}
