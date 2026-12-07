import { useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"
import { ETIQUETAS, estadoDe, folio } from "../lib/inventario"
import { APARTADO, mxn, planPorId } from "../lib/pagos"

// Apartado simulado, con los cinco estados del principio rector: inicial, selección (revisar el
// esquema y confirmar), procesamiento, resultado y salida. No pide datos personales ni cobra nada;
// se guarda solo en este navegador.
const ESPERA_MS = 1200

export default function Apartar({ unidad, plan, apartados, onApartar, onCancelar }) {
  const [paso, setPaso] = useState("inicial")
  const temporizador = useRef(null)
  useEffect(() => () => clearTimeout(temporizador.current), [])

  const estado = estadoDe(unidad.id, apartados)
  const mio = apartados[unidad.id]

  const confirmar = () => {
    setPaso("procesando")
    temporizador.current = setTimeout(() => {
      const momento = Date.now()
      onApartar(unidad.id, { folio: folio(unidad.id, momento), plan, fecha: momento })
      setPaso("resultado")
    }, ESPERA_MS)
  }
  const cancelar = () => {
    onCancelar(unidad.id)
    setPaso("salida")
  }

  if (paso === "procesando")
    return (
      <p className="cel-flujo" role="status">
        Apartando el {unidad.id}… (simulado)
      </p>
    )

  if (paso === "salida")
    return (
      <div className="cel-flujo" role="status">
        <p>Cancelaste el apartado del {unidad.id}. Vuelve a estar disponible en este navegador.</p>
        <Link className="cel-btn" to={`/inmobiliaria/piso/${unidad.piso}`}>
          Ver los demás del piso {unidad.piso}
        </Link>
      </div>
    )

  if (mio)
    return (
      <div className="cel-flujo cel-flujo-ok" role={paso === "resultado" ? "status" : undefined}>
        <p>
          <b>
            {paso === "resultado" ? "Listo: apartaste" : "Apartaste"} el {unidad.id} (simulado).
          </b>{" "}
          Folio <span className="cel-num">{mio.folio}</span>, esquema {planPorId(mio.plan).nombre}.
          Nada se cobró ni se envió; el apartado vive solo en este navegador.
        </p>
        <div className="cel-acciones">
          <a className="cel-btn cel-btn-p" href="#visita">
            Agendar la visita
          </a>
          <button type="button" className="cel-btn" onClick={cancelar}>
            Cancelar el apartado
          </button>
        </div>
      </div>
    )

  if (estado !== "disponible")
    return (
      <div className="cel-flujo">
        <p>
          El {unidad.id} está {ETIQUETAS[estado].toLowerCase()}: no se puede apartar.
        </p>
        <Link className="cel-btn" to={`/inmobiliaria/piso/${unidad.piso}`}>
          Ver los disponibles del piso {unidad.piso}
        </Link>
      </div>
    )

  if (paso === "seleccion")
    return (
      <div className="cel-flujo">
        <p>
          Vas a apartar el <b>{unidad.id}</b> con el esquema{" "}
          <b className="cel-num">{planPorId(plan).nombre}</b>. El apartado es de{" "}
          <span className="cel-num">{mxn(APARTADO)}</span>, reembolsable durante 7 días, y se
          descuenta del enganche. Es una simulación: no se cobra ni se piden tus datos.
        </p>
        <div className="cel-acciones">
          <button type="button" className="cel-btn cel-btn-p" onClick={confirmar}>
            Confirmar el apartado simulado
          </button>
          <button type="button" className="cel-btn" onClick={() => setPaso("inicial")}>
            Volver
          </button>
        </div>
      </div>
    )

  return (
    <div className="cel-flujo">
      <p>
        Aparta el {unidad.id} mientras decides: {mxn(APARTADO)} reembolsables durante 7 días. Se usa
        el esquema que elegiste arriba.
      </p>
      <button type="button" className="cel-btn cel-btn-p" onClick={() => setPaso("seleccion")}>
        Apartar este departamento
      </button>
    </div>
  )
}
