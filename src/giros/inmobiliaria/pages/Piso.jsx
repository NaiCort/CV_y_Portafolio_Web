import { Link, Navigate, useParams } from "react-router-dom"
import PlanoPiso from "../components/PlanoPiso"
import { PISOS, TIPOS, UNIDADES } from "../data/torre"
import { ETIQUETAS, estadoDe, resumenPiso } from "../lib/inventario"
import { mxn } from "../lib/pagos"

export default function Piso({ apartados }) {
  const piso = Number(useParams().n)
  if (!PISOS.includes(piso)) return <Navigate to="/inmobiliaria" replace />
  const r = resumenPiso(piso, apartados)
  const unidades = UNIDADES.filter((u) => u.piso === piso)

  return (
    <section className="cel-seccion" aria-labelledby="cel-piso">
      <div className="cel-wrap">
        <nav className="cel-migas" aria-label="Ruta">
          <Link to="/inmobiliaria">Torre</Link> / <span aria-current="page">Piso {piso}</span>
        </nav>
        <h1 id="cel-piso" tabIndex={-1}>
          Piso <span className="cel-num">{piso}</span>
        </h1>
        <p className="cel-entrada cel-num">
          {r.disponibles} de {r.total} disponibles
          {r.desde && <> · desde {mxn(r.desde)}</>}
          {piso > 10 && " · penthouses con terraza"}
        </p>
        <div className="cel-piso-grid">
          <div>
            <PlanoPiso piso={piso} apartados={apartados} />
            <ul className="cel-leyenda" aria-label="Estados">
              <li data-estado="disponible">Disponible</li>
              <li data-estado="apartado">Apartado</li>
              <li data-estado="vendido">Vendido</li>
              <li data-estado="tuyo">Apartado por ti</li>
            </ul>
          </div>
          <table className="cel-tabla cel-num">
            <caption className="cel-oculto">Departamentos del piso {piso}</caption>
            <thead>
              <tr>
                <th scope="col">Depto.</th>
                <th scope="col">Tipo</th>
                <th scope="col">Interior</th>
                <th scope="col">Precio</th>
                <th scope="col">Estado</th>
              </tr>
            </thead>
            <tbody>
              {unidades.map((u) => {
                const estado = estadoDe(u.id, apartados)
                return (
                  <tr key={u.id} data-estado={estado}>
                    <th scope="row">
                      <Link to={`/inmobiliaria/depa/${u.id}`}>{u.id}</Link>
                    </th>
                    <td>
                      {TIPOS[u.tipo].nombre} · {TIPOS[u.tipo].recamaras} rec.
                    </td>
                    <td>{u.m2} m²</td>
                    <td>{estado === "vendido" ? "—" : mxn(u.precio)}</td>
                    <td>{ETIQUETAS[estado]}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <nav className="cel-pisos-nav" aria-label="Otros pisos">
          {piso > 1 && (
            <Link className="cel-btn" to={`/inmobiliaria/piso/${piso - 1}`}>
              ↓ Piso {piso - 1}
            </Link>
          )}
          {piso < PISOS.length && (
            <Link className="cel-btn" to={`/inmobiliaria/piso/${piso + 1}`}>
              ↑ Piso {piso + 1}
            </Link>
          )}
        </nav>
      </div>
    </section>
  )
}
