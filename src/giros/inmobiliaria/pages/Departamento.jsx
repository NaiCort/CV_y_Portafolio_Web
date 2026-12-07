import { useState } from "react"
import { Link, Navigate, useParams } from "react-router-dom"
import Apartar from "../components/Apartar"
import PlanPagos from "../components/PlanPagos"
import PlanoPiso from "../components/PlanoPiso"
import Recorrido360 from "../components/Recorrido360"
import Visita from "../components/Visita"
import { TIPOS, unidadPorId } from "../data/torre"
import { ETIQUETAS, estadoDe } from "../lib/inventario"
import { PLANES, mxn } from "../lib/pagos"

export default function Departamento({ apartados, onApartar, onCancelar }) {
  const unidad = unidadPorId(useParams().id)
  const [plan, setPlan] = useState(PLANES[0].id)
  if (!unidad) return <Navigate to="/inmobiliaria" replace />
  const tipo = TIPOS[unidad.tipo]
  const estado = estadoDe(unidad.id, apartados)
  const vendido = estado === "vendido"

  return (
    <>
      <section className="cel-seccion" aria-labelledby="cel-depa">
        <div className="cel-wrap">
          <nav className="cel-migas" aria-label="Ruta">
            <Link to="/inmobiliaria">Torre</Link> /{" "}
            <Link to={`/inmobiliaria/piso/${unidad.piso}`}>Piso {unidad.piso}</Link> /{" "}
            <span aria-current="page">{unidad.id}</span>
          </nav>
          <div className="cel-depa-grid">
            <div>
              <h1 id="cel-depa" tabIndex={-1}>
                Departamento <span className="cel-num">{unidad.id}</span>
              </h1>
              <p className="cel-estado" data-estado={estado}>
                {ETIQUETAS[estado]}
              </p>
              <p className="cel-precio cel-num">{vendido ? "Vendido" : mxn(unidad.precio)}</p>
              <dl className="cel-datos cel-num">
                <div>
                  <dt>Tipo</dt>
                  <dd>{tipo.nombre}</dd>
                </div>
                <div>
                  <dt>Interior</dt>
                  <dd>{unidad.m2} m²</dd>
                </div>
                <div>
                  <dt>{tipo.balcon > 20 ? "Terraza" : "Balcón"}</dt>
                  <dd>{tipo.balcon} m²</dd>
                </div>
                <div>
                  <dt>Recámaras</dt>
                  <dd>{tipo.recamaras}</dd>
                </div>
                <div>
                  <dt>Baños</dt>
                  <dd>{tipo.banos}</dd>
                </div>
                <div>
                  <dt>Orientación</dt>
                  <dd>{tipo.orientacion}</dd>
                </div>
              </dl>
              <p className="cel-folleto">{tipo.descripcion}</p>
              <ul className="cel-espacios">
                {tipo.espacios.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            </div>
            <PlanoPiso
              piso={unidad.piso}
              apartados={apartados}
              resaltar={unidad.id}
              titulo={`Ubicación del ${unidad.id} en el piso ${unidad.piso}`}
            />
          </div>
        </div>
      </section>

      <section className="cel-seccion cel-seccion-alta" aria-labelledby="cel-360">
        <div className="cel-wrap">
          <h2 id="cel-360">Recorrido 360°</h2>
          <Recorrido360 />
        </div>
      </section>

      {!vendido && (
        <section className="cel-seccion" aria-labelledby="cel-pagos-titulo">
          <div className="cel-wrap">
            <h2 id="cel-pagos-titulo">Plan de pagos</h2>
            <PlanPagos precio={unidad.precio} plan={plan} onPlan={setPlan} />
          </div>
        </section>
      )}

      <section className="cel-seccion cel-seccion-alta" aria-labelledby="cel-apartar">
        <div className="cel-wrap cel-dos">
          <div>
            <h2 id="cel-apartar">Apartar</h2>
            <Apartar
              key={unidad.id}
              unidad={unidad}
              plan={plan}
              apartados={apartados}
              onApartar={onApartar}
              onCancelar={onCancelar}
            />
          </div>
          <div id="visita">
            <h2>Visita a la sala de ventas</h2>
            <Visita key={unidad.id} unidad={unidad} />
          </div>
        </div>
      </section>
    </>
  )
}
