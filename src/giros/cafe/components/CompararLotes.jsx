import { useState } from "react"
import ContourMap from "./ContourMap"
import { diferencias } from "../lib/comparar"
import { LOTES, metros, pesos, puntos } from "../data/lotes"

const FILAS = [
  ["Productor", (l) => l.productor],
  ["Finca", (l) => `${l.finca}, ${l.municipio}`],
  ["Altitud", (l) => metros(l.altitud)],
  ["Variedad", (l) => l.variedad],
  ["Proceso", (l) => l.proceso],
  ["Notas de taza", (l) => l.notas.join(", ")],
  ["Puntaje de cata", (l) => puntos(l.puntaje)],
  ["Pagado al productor", (l) => `${pesos(l.pagadoKg)} por kg`],
  ["Bolsa de 250 g", (l) => pesos(l.precio250)],
]

// «Comparar dos lotes» (V4.10.9): dos fichas lado a lado, con su relieve. Elegir en un lado el
// lote del otro los intercambia, para que nunca se compare un lote consigo mismo.
export default function CompararLotes() {
  const [ids, setIds] = useState([LOTES[0].id, LOTES[1].id])
  const elegir = (lado, id) =>
    setIds((actual) => {
      const otro = 1 - lado
      const nuevo = [...actual]
      if (actual[otro] === id) nuevo[otro] = actual[lado]
      nuevo[lado] = id
      return nuevo
    })
  const lotes = ids.map((id) => LOTES.find((l) => l.id === id))
  return (
    <section id="comparar" className="l-section l-compare" aria-labelledby="l-comparar-titulo">
      <h2 id="l-comparar-titulo">Comparar dos lotes</h2>
      <div className="l-compare-pick">
        {["Primer lote", "Segundo lote"].map((etiqueta, lado) => (
          <div className="l-field" key={etiqueta}>
            <label htmlFor={`l-comparar-${lado}`}>{etiqueta}</label>
            <select
              id={`l-comparar-${lado}`}
              value={ids[lado]}
              onChange={(event) => elegir(lado, event.target.value)}
            >
              {LOTES.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.nombre}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>
      <p className="l-compare-summary" aria-live="polite">
        {diferencias(...lotes).join(" ")}
      </p>
      {/* En pantallas angostas la tabla se desliza: el marco recibe foco para moverla con teclado. */}
      <div
        className="l-compare-scroll"
        tabIndex={0}
        role="region"
        aria-labelledby="l-comparar-titulo"
      >
        <table className="l-compare-table">
          <caption className="l-sr-only">
            {lotes[0].nombre} y {lotes[1].nombre}, dato por dato
          </caption>
          <thead>
            <tr>
              <td />
              {lotes.map((l) => (
                <th key={l.id} scope="col" style={{ "--lote": l.color }}>
                  <ContourMap lote={l} width={320} height={200} className="l-compare-map" />
                  <span>{l.nombre}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {FILAS.map(([etiqueta, valor]) => (
              <tr key={etiqueta}>
                <th scope="row">{etiqueta}</th>
                {lotes.map((l) => (
                  <td key={l.id}>{valor(l)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
