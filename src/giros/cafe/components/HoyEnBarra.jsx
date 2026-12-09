import { Link } from "react-router-dom"
import Modal from "../../../components/shared/Modal"
import { findItem } from "../data/carta"
import { metros, pesos } from "../data/lotes"

// «Lo de hoy en la barra» (V4.10.9): ficha corta del lote del día, abierta desde la etiqueta de la
// foto de Inicio. Lleva a pedirlo en filtrado o a su ficha completa en Origen.
export default function HoyEnBarra({ lote, onClose, onSalir = onClose, onChoose }) {
  const v60 = findItem("v60")
  return (
    <Modal title="Lo de hoy en la barra" onClose={onClose} className="ladera-modal" radius={2}>
      <div className="l-hoy" style={{ "--lote": lote.color }}>
        <p className="l-hoy-nombre">{lote.nombre}</p>
        <p>
          {lote.finca}, {lote.municipio}, a <span className="l-num">{metros(lote.altitud)}</span>.{" "}
          {lote.proceso}, con notas de {lote.notas.join(", ")}.
        </p>
        <p>
          Hoy lo servimos en espresso y en gotero V60 (
          <span className="l-num">{pesos(v60.precio)}</span>). La bolsa de 250 g cuesta{" "}
          <span className="l-num">{pesos(lote.precio250)}</span>.
        </p>
      </div>
      <div className="l-actions">
        <button
          type="button"
          className="l-button l-button-cherry"
          onClick={() => onChoose(v60, { lote: lote.id })}
        >
          Pedir un V60 de {lote.nombre}
        </button>
        <Link className="l-button l-button-line" to={`/cafe/origen#${lote.id}`} onClick={onSalir}>
          Ver su ficha completa
        </Link>
      </div>
    </Modal>
  )
}
