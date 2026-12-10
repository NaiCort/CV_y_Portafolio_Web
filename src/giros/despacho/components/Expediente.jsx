import { useMemo, useState } from "react"
import { Link } from "react-router-dom"
import { ciclo, fechaConDia, fechaCorta, solicitudes } from "../lib/expediente"
import Paloma from "./Paloma"

const ESTADOS = {
  ok: "Al día",
  ojo: "Requiere atención",
  mal: "Urgente",
}

// Expediente de ejemplo de la portada: semáforo de cumplimiento con un previo que se aprueba. Desde
// V4.10.19 sus fechas salen del día de hoy (lib/expediente.js, `ciclo`), igual que Tu expediente.
export default function Expediente() {
  const [aprobado, setAprobado] = useState(false)
  const c = useMemo(() => ciclo(), [])
  const pedido = solicitudes(c)[0]
  const filas = [
    ["ok", `Declaraciones de ${c.anterior}`, `Presentadas el ${fechaCorta(c.presentadoAnterior)}`],
    ["ok", "Opinión de cumplimiento", `Positiva, vigente al ${fechaCorta(c.opinionVigente)}`],
    aprobado
      ? ["ok", `Previo de ${c.periodo}`, `Aprobado: lo presentamos antes del ${c.vence.getDate()}`]
      : ["ojo", `Previo de ${c.periodo}`, `$1,284 · espera tu visto bueno`],
    ["mal", "Buzón tributario", "Confirma tu correo: el SAT lo pide"],
  ]
  return (
    <figure className="d-exp" aria-labelledby="d-exp-titulo">
      <figcaption className="d-exp-cab">
        <b id="d-exp-titulo">Tu expediente</b>
        <span>
          Mariana Solís · RESICO · ejemplo
          {c.simulado ? ` al ${fechaConDia(c.hoy)}` : ""}
        </span>
      </figcaption>
      <ul className="d-semaforo">
        {filas.map(([nivel, nombre, detalle], i) => (
          <li key={nombre} className={`d-nivel-${nivel}`}>
            {i === 2 && aprobado ? <Paloma /> : <i aria-hidden="true" />}
            <b>{nombre}</b>
            <span>
              <span className="d-oculto">{ESTADOS[nivel]}: </span>
              {detalle}
            </span>
          </li>
        ))}
      </ul>
      <div className="d-pide">
        <b>Te pedimos:</b> {pedido.nombre.charAt(0).toLowerCase() + pedido.nombre.slice(1)},{" "}
        {pedido.limite === "hoy" ? "hoy" : `antes del ${pedido.limite}`}.
      </div>
      <div className="d-exp-acciones" aria-live="polite">
        {aprobado ? (
          <>
            <span>Previo aprobado. Así de corto es darnos tu visto bueno.</span>
            <button type="button" className="d-inline" onClick={() => setAprobado(false)}>
              Deshacer
            </button>
          </>
        ) : (
          <>
            <button type="button" className="d-btn d-btn-p" onClick={() => setAprobado(true)}>
              Aprobar el previo de ejemplo
            </button>
            <Link to="/despacho/expediente">Ver el expediente completo</Link>
          </>
        )}
      </div>
    </figure>
  )
}
