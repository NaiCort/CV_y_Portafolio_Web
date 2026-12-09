import ContourMap from "./ContourMap"
import { metros, pesos, puntos } from "../data/lotes"

// nivel: el título es h3 bajo una sección con h2 (Inicio) y h2 cuando la ficha cuelga del h1 de la
// página (Origen, V4.12.5), para no saltar niveles.
export default function LoteSheet({ lote, headingId, nivel = 3 }) {
  const Titulo = `h${nivel}`
  const rows = [
    ["Productor", lote.productor],
    ["Finca", `${lote.finca}, ${lote.municipio}`],
    ["Altitud", metros(lote.altitud)],
    ["Variedad", lote.variedad],
    ["Proceso", lote.proceso],
    ["Notas de taza", lote.notas.join(", ")],
    ["Puntaje de cata", puntos(lote.puntaje)],
    ["Pagado al productor", `${pesos(lote.pagadoKg)} por kg de café verde`],
    ["Bolsa de 250 g", pesos(lote.precio250)],
  ]
  return (
    <article className="l-sheet" style={{ "--lote": lote.color }} aria-labelledby={headingId}>
      <ContourMap lote={lote} slice className="l-sheet-map" />
      <div className="l-sheet-body">
        <Titulo id={headingId} className="l-sheet-title">
          {lote.nombre}
        </Titulo>
        <dl className="l-sheet-data">
          {rows.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  )
}
