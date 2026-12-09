import { useState } from "react"
import { Link } from "react-router-dom"
import { FILAS, PLANES, SIN_LETRA_CHICA } from "../data/planes"

const pesos = (n) => `$${n.toLocaleString("en-US")}`

// Comparador de membresías: tabla en pantallas anchas y una tarjeta por plan en el teléfono.
// nivel: h3 bajo el h2 de Planes en Inicio; h2 en la página Planes, que solo tiene el h1 encima
// (V4.12.5).
//
// V4.10.17 (referencias Red One y Smart Fit): precio para una o dos personas, y la letra chica a la
// vista, en ceros, debajo de la tabla. `letraChica` se apaga en Planes, que ya la dice en un párrafo.
export default function TablaPlanes({ tituloId, nivel = 3, letraChica = true }) {
  const Titulo = `h${nivel}`
  const [pareja, setPareja] = useState(false)
  const precio = (p) => (pareja ? p.pareja : p.precio)
  const cadaQuien = (p) => (
    <small className="b-pareja-total">cada quien · {pesos(p.pareja * 2)} entre los dos</small>
  )
  return (
    <>
      <fieldset className="b-chips b-personas">
        <legend>Precio para</legend>
        {[
          [false, "Una persona"],
          [true, "Dos personas"],
        ].map(([valor, nombre]) => (
          <label key={nombre} className="b-chip">
            <input
              type="radio"
              name={`personas-${tituloId}`}
              checked={pareja === valor}
              onChange={() => setPareja(valor)}
            />
            <span>{nombre}</span>
          </label>
        ))}
      </fieldset>
      <p className="b-nota b-personas-nota" aria-live="polite">
        {pareja
          ? "Dos personas que se dan de alta juntas en el mismo plan pagan unos 15 % menos cada una. Si una cancela, la otra vuelve al precio normal en su siguiente renovación. El alta en línea es individual: en recepción vinculan las dos membresías."
          : "Precio por persona, mes a mes."}
      </p>
      <div className="b-tabla-marco" tabIndex={0} role="region" aria-labelledby={tituloId}>
        <table>
          <caption className="b-oculto">Comparación de membresías, al mes con IVA</caption>
          <thead>
            <tr>
              <td />
              {PLANES.map((p) => (
                <th key={p.id} scope="col" className={p.destacado ? "is-on" : ""}>
                  <span>{p.nombre}</span>
                  <small>{p.lema}</small>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">
                {pareja ? "Al mes cada quien, IVA incluido" : "Al mes, IVA incluido"}
              </th>
              {PLANES.map((p) => (
                <td key={p.id} className={`b-precio b-num${p.destacado ? " is-on" : ""}`}>
                  {pesos(precio(p))} <small>MXN</small>
                  {pareja && cadaQuien(p)}
                </td>
              ))}
            </tr>
            {FILAS.map((fila) => (
              <tr key={fila.concepto}>
                <th scope="row">{fila.concepto}</th>
                {PLANES.map((p) => (
                  <td
                    key={p.id}
                    className={[p.destacado && "is-on", !fila[p.id] && "is-no"]
                      .filter(Boolean)
                      .join(" ")}
                  >
                    {fila[p.id] || "No incluido"}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td />
              {PLANES.map((p) => (
                <td key={p.id} className={p.destacado ? "is-on" : ""}>
                  <Link
                    className={p.destacado ? "b-btn b-btn-p" : "b-btn"}
                    to={`/gimnasio/alta?plan=${p.id}`}
                  >
                    Elegir {p.nombre}
                  </Link>
                </td>
              ))}
            </tr>
          </tfoot>
        </table>
      </div>
      <ol className="b-planes-movil" aria-label="Membresías, al mes con IVA">
        {PLANES.map((p) => (
          <li key={p.id} className={p.destacado ? "is-on" : ""}>
            <div className="b-plan-cabeza">
              <Titulo>{p.nombre}</Titulo>
              <p className="b-num">
                {pesos(precio(p))} <small>MXN al mes</small>
                {pareja && cadaQuien(p)}
              </p>
            </div>
            <p className="b-plan-lema">{p.lema}</p>
            <dl>
              {FILAS.map((fila) => (
                <div key={fila.concepto} className={fila[p.id] ? "" : "is-no"}>
                  <dt>{fila.concepto}</dt>
                  <dd>{fila[p.id] || "No incluido"}</dd>
                </div>
              ))}
            </dl>
            <Link
              className={p.destacado ? "b-btn b-btn-plan-on" : "b-btn b-btn-p"}
              to={`/gimnasio/alta?plan=${p.id}`}
            >
              Elegir {p.nombre}
            </Link>
          </li>
        ))}
      </ol>
      {letraChica && (
        <dl className="b-letra-chica">
          {SIN_LETRA_CHICA.map(([concepto, valor]) => (
            <div key={concepto}>
              <dt>{concepto}</dt>
              <dd className="b-num">{valor}</dd>
            </div>
          ))}
        </dl>
      )}
    </>
  )
}
