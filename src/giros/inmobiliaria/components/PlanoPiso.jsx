import { Link } from "react-router-dom"
import { NUCLEO, PLANTA, TIPOS, UNIDADES } from "../data/torre"
import { ETIQUETAS, estadoDe } from "../lib/inventario"

// Plano del piso en SVG, generado desde los datos (no es una imagen): cambia con el estado de cada
// unidad y cada departamento es un enlace con su descripción. Los estados no dependen solo del
// color: disponible lleva borde ocre, apartado la trama de lamas y vendido el texto «Vendido».
// Con `resaltar`, el plano acompaña la ficha de un departamento: solo ese queda marcado.

const ETIQUETA = {
  A: [4.5, 3.5],
  B: [16.5, 3.5],
  C: [6, 14.5],
  D: [18, 14.5],
  PO: [3, 9],
  PR: [21, 9],
}
const puntos = (p) => p.map(([x, y]) => `${x},${y}`).join(" ")

export default function PlanoPiso({ piso, apartados, resaltar, titulo }) {
  const unidades = UNIDADES.filter((u) => u.piso === piso)
  return (
    <svg
      className="cel-plano"
      viewBox="-1.5 -2.6 27 22.6"
      role="group"
      aria-label={titulo ?? `Plano del piso ${piso}`}
    >
      <defs>
        <pattern id="cel-lamas" width="0.6" height="1" patternUnits="userSpaceOnUse">
          <rect width="0.22" height="1" className="cel-lama" />
        </pattern>
      </defs>
      <text x="0" y="-1.2" className="cel-cota">
        24 m
      </text>
      <text x="24" y="-1.2" className="cel-cota" textAnchor="end">
        N ↑
      </text>
      <rect x="0" y="0" width={PLANTA.ancho} height={PLANTA.fondo} className="cel-planta" />
      <polygon points={puntos(NUCLEO)} className="cel-nucleo" />
      <text x="12" y="9.3" className="cel-nucleo-texto" textAnchor="middle">
        Elevadores
      </text>
      {unidades.map((u) => {
        const tipo = TIPOS[u.tipo]
        const estado = estadoDe(u.id, apartados)
        const [x, y] = ETIQUETA[u.tipo]
        const apagado = resaltar && resaltar !== u.id
        const forma = (
          <>
            <polygon
              points={puntos(tipo.poligono)}
              className="cel-unidad"
              data-estado={estado}
              data-apagado={apagado || undefined}
            />
            <text x={x} y={y - 0.3} className="cel-unidad-id" textAnchor="middle">
              {u.id}
            </text>
            <text x={x} y={y + 1.1} className="cel-unidad-dato" textAnchor="middle">
              {estado === "disponible" ? `${u.m2} m²` : ETIQUETAS[estado]}
            </text>
          </>
        )
        if (resaltar)
          return (
            <g key={u.id} aria-hidden={apagado || undefined}>
              {forma}
            </g>
          )
        return (
          <Link
            key={u.id}
            to={`/inmobiliaria/depa/${u.id}`}
            aria-label={`Departamento ${u.id}, ${tipo.nombre.toLowerCase()}, ${u.m2} m², ${ETIQUETAS[estado].toLowerCase()}`}
          >
            {forma}
          </Link>
        )
      })}
    </svg>
  )
}
