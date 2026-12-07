import { useState } from "react"
import { Link } from "react-router-dom"
import Torre from "../components/Torre"
import { PISOS, TIPOS, TORRE, UNIDADES, superficie } from "../data/torre"
import { estadoDe, resumenPiso, resumenTorre } from "../lib/inventario"
import { millones } from "../lib/pagos"

const disponiblesTexto = (n) => (n === 1 ? "1 disponible" : `${n} disponibles`)

function FichaPiso({ piso, apartados }) {
  if (!piso)
    return (
      <p className="cel-ficha-piso cel-ficha-vacia">
        Elige un piso sobre la torre o en la lista para ver cuántos departamentos quedan.
      </p>
    )
  const r = resumenPiso(piso, apartados)
  return (
    <div className="cel-ficha-piso" aria-live="polite">
      <p className="cel-ficha-titulo">
        Piso <span className="cel-num">{piso}</span>
        {piso > 10 && " · penthouses"}
      </p>
      <p className="cel-num">
        {disponiblesTexto(r.disponibles)} de {r.total}
        {r.desde && <> · desde {millones(r.desde)}</>}
      </p>
      <Link className="cel-btn cel-btn-p" to={`/inmobiliaria/piso/${piso}`}>
        Ver el plano del piso {piso}
      </Link>
    </div>
  )
}

export default function Inicio({ apartados }) {
  const [piso, setPiso] = useState(null)
  const total = resumenTorre(apartados)
  const libres = UNIDADES.filter((u) => estadoDe(u.id, apartados) === "disponible")
  const desde = Math.min(...libres.map((u) => u.precio))

  return (
    <>
      <section className="cel-escena" aria-labelledby="cel-titulo">
        <div className="cel-wrap cel-escena-grid">
          <div className="cel-escena-texto">
            <h1 id="cel-titulo" tabIndex={-1}>
              Celosía
            </h1>
            <p className="cel-lema">
              Torre residencial en preventa en {TORRE.zona}. {UNIDADES.length} departamentos detrás
              de una celosía de lamas ocre que filtra el sol de la tarde.
            </p>
          </div>
          <Torre piso={piso} onPiso={setPiso} />
          <div className="cel-escena-datos">
            <dl className="cel-datos cel-num">
              <div>
                <dt>Disponibles</dt>
                <dd>
                  {total.disponible} de {total.total}
                </dd>
              </div>
              <div>
                <dt>Desde</dt>
                <dd>{millones(desde)}</dd>
              </div>
              <div>
                <dt>Entrega</dt>
                <dd>{TORRE.entrega}</dd>
              </div>
            </dl>
            <p className="cel-ayuda">
              Arrastra la torre para girarla y toca un piso. También puedes elegirlo en la lista.
            </p>
          </div>
          <div className="cel-pisos">
            <ul aria-label="Pisos de la torre">
              {[...PISOS].reverse().map((n) => {
                const r = resumenPiso(n, apartados)
                return (
                  <li key={n}>
                    <button
                      type="button"
                      aria-pressed={n === piso}
                      onClick={() => setPiso(n === piso ? null : n)}
                    >
                      <span className="cel-num">Piso {n}</span>
                      <span className="cel-num cel-pisos-libres">
                        {r.disponibles}/{r.total}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
            <FichaPiso piso={piso} apartados={apartados} />
          </div>
        </div>
      </section>

      <section id="tipos" className="cel-seccion" aria-labelledby="cel-tipos">
        <div className="cel-wrap">
          <h2 id="cel-tipos">Tipos de departamento</h2>
          <p className="cel-entrada">
            Cuatro departamentos por piso del 1 al 10 y dos penthouses en los pisos 11 y 12. Las
            superficies son interiores; el balcón o la terraza van aparte.
          </p>
          <table className="cel-tabla cel-num">
            <thead>
              <tr>
                <th scope="col">Tipo</th>
                <th scope="col">Recámaras</th>
                <th scope="col">Baños</th>
                <th scope="col">Interior</th>
                <th scope="col">Balcón</th>
                <th scope="col">Orientación</th>
                <th scope="col">Disponibles</th>
              </tr>
            </thead>
            <tbody>
              {Object.values(TIPOS).map((t) => {
                const del = UNIDADES.filter((u) => u.tipo === t.id)
                const libres = del.filter((u) => estadoDe(u.id, apartados) === "disponible")
                return (
                  <tr key={t.id}>
                    <th scope="row">{t.nombre}</th>
                    <td>{t.recamaras}</td>
                    <td>{t.banos}</td>
                    <td>{superficie(t.poligono)} m²</td>
                    <td>{t.balcon} m²</td>
                    <td>{t.orientacion}</td>
                    <td>
                      {libres.length} de {del.length}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
          <ul className="cel-tipos-texto">
            {Object.values(TIPOS).map((t) => (
              <li key={t.id} className="cel-folleto">
                <b>{t.nombre}.</b> {t.descripcion}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="obra" className="cel-seccion cel-seccion-alta" aria-labelledby="cel-obra">
        <div className="cel-wrap cel-obra">
          <h2 id="cel-obra">Avance y entrega</h2>
          <div className="cel-folleto">
            <p>
              {TORRE.avance}. La entrega está prevista para el {TORRE.entrega}. La planta baja tiene
              el vestíbulo, dos locales y la sala de ventas; en la azotea hay jardín, alberca y una
              pérgola con las mismas lamas de la fachada.
            </p>
            <p>
              {TORRE.sala}. Agenda tu visita desde la ficha de cualquier departamento disponible.
            </p>
          </div>
          <p className="cel-nota">
            Torre, avance, precios e inventario son de ejemplo; en Las Ánimas no hay ningún edificio
            llamado Celosía.
          </p>
        </div>
      </section>
    </>
  )
}
