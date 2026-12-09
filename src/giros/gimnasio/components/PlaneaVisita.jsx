import { useMemo, useRef, useState } from "react"
import { Link } from "react-router-dom"
import BotonCalendario from "./BotonCalendario"
import { PASE_DIA } from "../data/planes"
import { aforoEn, estadoAforo } from "../lib/aforo"

// Planea tu visita (V4.10.17; referencias Metroflex y Body Factory): a qué vienes, qué día y a qué
// hora. Cada hora dice cómo suele estar de llena, con el aforo simulado. El resultado es un plan, no
// una reserva ni una compra: no pide nombre ni correo, no se envía ni se guarda, y se puede llevar al
// calendario.
const MOTIVOS = [
  {
    id: "pase",
    nombre: "Un pase de un día",
    pasos: () => [
      `En recepción pagas el pase: $${PASE_DIA.precio} MXN, con tarjeta o en efectivo.`,
      "Te dan un locker de día. El pase es para esta sucursal y no incluye clases.",
      "Si después te haces socio ese mismo mes, el pase se descuenta de tu primera mensualidad.",
    ],
  },
  {
    id: "membresia",
    nombre: "Hacerme socio",
    pasos: () => [
      "En recepción te dan de alta en unos diez minutos; o hazlo antes en línea y llega directo.",
      "Pagas el primer mes de tu plan y nada más: sin inscripción ni anualidad.",
      "Ese mismo día ya entras con tu pase QR a las cinco sucursales.",
    ],
  },
  {
    id: "conocer",
    nombre: "Solo conocer",
    pasos: () => [
      "Di en recepción que vienes a conocer: un coach de piso te enseña el club en 15 minutos.",
      "Vestidores, área de pesas, cardio y salones de clase. Pregunta lo que quieras.",
      "No te pedimos datos para el recorrido ni que te hagas socio ese día.",
    ],
  },
]
const DIA = ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"]
const DIA_LARGO = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"]

// Horas en punto (de 5:00 a 23:00) en que la sucursal está abierta ese día; hoy, solo las que faltan.
function horasDe(sucursal, dia, ahora) {
  const horas = []
  for (let h = 5; h <= 23; h++) {
    const f = new Date(dia)
    f.setHours(h, 0, 0, 0)
    if (f <= ahora) continue
    const pct = aforoEn(sucursal, f)
    if (pct !== null) horas.push({ hora: h, pct, fecha: f })
  }
  return horas
}

export default function PlaneaVisita({ sucursal, ahora }) {
  const dias = useMemo(
    () =>
      Array.from({ length: 7 }, (_, i) => {
        const f = new Date(ahora)
        f.setHours(0, 0, 0, 0)
        f.setDate(f.getDate() + i)
        return f
      }).filter((f) => horasDe(sucursal, f, ahora).length),
    [sucursal, ahora],
  )
  const [motivo, setMotivo] = useState("pase")
  const [diaClave, setDiaClave] = useState(() => dias[0]?.toDateString())
  const dia = dias.find((f) => f.toDateString() === diaClave) || dias[0]
  const horas = horasDe(sucursal, dia, ahora)
  const [horaElegida, setHoraElegida] = useState(null)
  const hora = horas.find((h) => h.hora === horaElegida) || horas[0]
  const [plan, setPlan] = useState(null)
  const resultado = useRef(null)
  const m = MOTIVOS.find((x) => x.id === motivo)
  const nombre = `vis-${sucursal.id}`
  return (
    <form
      className="b-visita"
      onSubmit={(e) => {
        e.preventDefault()
        setPlan({ motivo: m, ...hora })
        requestAnimationFrame(() => resultado.current?.focus())
      }}
    >
      <fieldset className="b-chips">
        <legend>Vengo por</legend>
        {MOTIVOS.map((x) => (
          <label key={x.id} className="b-chip">
            <input
              type="radio"
              name={`${nombre}-motivo`}
              checked={motivo === x.id}
              onChange={() => {
                setMotivo(x.id)
                setPlan(null)
              }}
            />
            <span>{x.nombre}</span>
          </label>
        ))}
      </fieldset>
      <fieldset className="b-chips">
        <legend>Qué día</legend>
        {dias.map((f, i) => (
          <label key={f.toDateString()} className="b-chip">
            <input
              type="radio"
              name={`${nombre}-dia`}
              checked={dia.toDateString() === f.toDateString()}
              onChange={() => {
                setDiaClave(f.toDateString())
                setPlan(null)
              }}
            />
            <span>
              {i === 0 && f.toDateString() === ahora.toDateString() ? "Hoy" : DIA[f.getDay()]}{" "}
              <b className="b-num">{f.getDate()}</b>
            </span>
          </label>
        ))}
      </fieldset>
      <label className="b-visita-hora">
        A qué hora
        <select
          value={hora.hora}
          onChange={(e) => {
            setHoraElegida(Number(e.target.value))
            setPlan(null)
          }}
        >
          {horas.map((h) => (
            <option key={h.hora} value={h.hora}>
              {h.hora}:00 · suele estar {estadoAforo(h.pct)} ({h.pct} %)
            </option>
          ))}
        </select>
      </label>
      <button type="submit" className="b-btn b-btn-p">
        Armar mi visita
      </button>
      <div className="b-visita-plan" ref={resultado} tabIndex={-1} aria-live="polite">
        {plan && (
          <>
            <p className="b-visita-cuando">
              <b>
                {DIA_LARGO[plan.fecha.getDay()]} {plan.fecha.getDate()} a las {plan.hora}:00 en Brío{" "}
                {sucursal.nombre}
              </b>
              <span>
                A esa hora suele estar {estadoAforo(plan.pct)} ({plan.pct} % del aforo simulado).
              </span>
            </p>
            <ol>
              {plan.motivo.pasos().map((paso) => (
                <li key={paso}>{paso}</li>
              ))}
            </ol>
            <p>Trae ropa cómoda, tenis de suela plana, toalla y agua.</p>
            <div className="b-acciones">
              <BotonCalendario
                nombre={`brio-visita-${sucursal.id}`}
                evento={{
                  id: `visita-${sucursal.id}-${plan.fecha.toISOString()}`,
                  titulo: `Visita a Brío ${sucursal.nombre}: ${plan.motivo.nombre.toLowerCase()}`,
                  inicio: plan.fecha,
                  minutos: 60,
                  lugar: `Brío ${sucursal.nombre}, ${sucursal.direccion}, Xalapa (club ficticio)`,
                  descripcion: `${plan.motivo.pasos().join(" ")} Plan de ejemplo en una demo de portafolio.`,
                }}
              />
              {plan.motivo.id === "membresia" && (
                <Link className="b-btn" to="/gimnasio/planes">
                  Elegir mi plan antes
                </Link>
              )}
            </div>
            <p className="b-nota">
              Es un plan para tu calendario, no una reserva ni una compra: no se envía ni se guarda.
            </p>
          </>
        )}
      </div>
    </form>
  )
}
