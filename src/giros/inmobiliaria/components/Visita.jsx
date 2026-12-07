import { useEffect, useRef, useState } from "react"
import { TORRE } from "../data/torre"
import { eventoDeVisita, proximosDias } from "../lib/visita"
import BotonCalendario from "../../../components/BotonCalendario"

// Cita en la sala de ventas, simulada y sin datos personales: día y hora, confirmación,
// procesamiento, resultado y salida (cambiar o cancelar). No se guarda ni se envía.
const HORAS = ["10:00", "11:30", "13:00", "16:00", "17:30"]
const ESPERA_MS = 1000

const fecha = (d, opciones) => d.toLocaleDateString("es-MX", opciones)

export default function Visita({ unidad }) {
  const [dias] = useState(() => proximosDias())
  const [dia, setDia] = useState(0)
  const [hora, setHora] = useState(null)
  const [paso, setPaso] = useState("inicial")
  const temporizador = useRef(null)
  useEffect(() => () => clearTimeout(temporizador.current), [])

  const cuando = `${fecha(dias[dia], { weekday: "long", day: "numeric", month: "long" })} a las ${hora}`
  const confirmar = () => {
    setPaso("procesando")
    temporizador.current = setTimeout(() => setPaso("resultado"), ESPERA_MS)
  }

  if (paso === "procesando")
    return (
      <p className="cel-flujo" role="status">
        Reservando la visita… (simulado)
      </p>
    )
  if (paso === "resultado")
    return (
      <div className="cel-flujo cel-flujo-ok" role="status">
        <p>
          <b>Visita agendada (simulada):</b> {cuando}, para ver el {unidad.id}. {TORRE.sala}. No se
          envió ni se guardó nada.
        </p>
        <div className="cel-acciones">
          <BotonCalendario
            className="cel-btn cel-btn-p"
            nombre={`visita-${unidad.id}`}
            evento={eventoDeVisita({ dia: dias[dia], hora, unidad: unidad.id })}
          />
          <button type="button" className="cel-btn" onClick={() => setPaso("inicial")}>
            Cambiar la hora
          </button>
          <button
            type="button"
            className="cel-btn"
            onClick={() => {
              setHora(null)
              setPaso("salida")
            }}
          >
            Cancelar la visita
          </button>
        </div>
      </div>
    )

  return (
    <div className="cel-flujo">
      {paso === "salida" && <p role="status">Visita cancelada. Puedes elegir otra hora.</p>}
      <fieldset className="cel-dias">
        <legend>Día</legend>
        {dias.map((d, i) => (
          <label key={d.toISOString()} data-elegido={i === dia || undefined}>
            <input type="radio" name="cel-dia" checked={i === dia} onChange={() => setDia(i)} />
            <span>{fecha(d, { weekday: "short" })}</span>
            <b className="cel-num">{d.getDate()}</b>
          </label>
        ))}
      </fieldset>
      <fieldset className="cel-horas">
        <legend>Hora</legend>
        {HORAS.map((h) => (
          <label key={h} data-elegido={h === hora || undefined}>
            <input type="radio" name="cel-hora" checked={h === hora} onChange={() => setHora(h)} />
            <span className="cel-num">{h}</span>
          </label>
        ))}
      </fieldset>
      <button type="button" className="cel-btn cel-btn-p" disabled={!hora} onClick={confirmar}>
        {hora ? `Agendar el ${cuando}` : "Elige una hora para agendar"}
      </button>
    </div>
  )
}
