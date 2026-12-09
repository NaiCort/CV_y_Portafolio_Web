import { Link } from "react-router-dom"
import { TAMANOS, useRelieve } from "../data/relieves"
import { LOTES, metros } from "../data/lotes"

// Mapa de origen (V4.10.15, idea de Delta Cafés en la investigación 14): la región cafetalera
// alrededor de Xalapa con su relieve real, una curva cada 250 metros, del valle al Cofre de Perote.
// Las franjas se colorean al bajar, de lo bajo a lo alto, como los relieves de las fichas (cafe.css).
// Los pueblos y el terreno son reales; cada cuadro es una finca ficticia en la ladera de su pueblo.
const TUESTE = ["#EEE9D2", "#E8D3A8", "#E2BC88", "#D6A06A", "#C2834F", "#A8683F", "#8A4F33"]

export default function MapaOrigen() {
  const region = useRelieve("region")
  const { width, height } = TAMANOS.region
  const lines = region?.lines || []
  const last = lines.length - 1
  const tono = (index) =>
    TUESTE[Math.min(TUESTE.length - 1, Math.floor((index / last) * TUESTE.length))]
  return (
    <section className="l-section l-mapa" aria-labelledby="l-mapa-titulo">
      <div className="l-mapa-texto">
        <h2 id="l-mapa-titulo">De dónde viene</h2>
        <p>
          Los cuatro lotes crecen en la misma ladera: la que baja del Cofre de Perote hacia Xalapa,
          Coatepec, Xico y Teocelo, y más al sur, Huatusco. Cada línea del mapa sube 250 metros.
        </p>
        <ul className="l-mapa-lotes">
          {LOTES.map((lote) => (
            <li key={lote.id} style={{ "--lote": lote.color }}>
              <Link to={`/cafe/origen#${lote.id}`}>
                <span className="l-mapa-cuadro" aria-hidden="true" />
                <strong>{lote.nombre}</strong>
                <span className="l-num">
                  {lote.municipio} · {metros(lote.altitud)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="l-mapa-nota">
          Relieve real (INEGI, Continental relief, 2016, y USGS, en los mosaicos de elevación
          abiertos de AWS). Los pueblos son reales; las fincas, ficticias.
        </p>
      </div>
      <svg
        className="l-contour l-mapa-svg"
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label="Mapa de la región cafetalera de Xalapa con relieve real: el Cofre de Perote al poniente y, ladera abajo, Xalapa, Coatepec, Xico, Teocelo y Huatusco, con un cuadro por lote."
      >
        <rect width={width} height={height} fill={TUESTE[0]} />
        {lines.map((line, index) => (
          <path
            key={line.level}
            className="l-contour-band"
            style={{ "--i": last ? index / last : 1, "--d": `${(index * 0.04).toFixed(2)}s` }}
            d={line.d}
            fill={tono(index)}
            fillRule="evenodd"
            stroke="#2A1E19"
            strokeOpacity={0.3}
            strokeWidth={1}
            vectorEffect="non-scaling-stroke"
          />
        ))}
        {lines.map((line, index) =>
          line.level % 1000 === 0 && line.level < 4000 && line.label ? (
            <text
              key={line.level}
              x={line.label.x}
              y={line.label.y}
              className={`l-contour-label${index / last > 0.7 ? " is-dark" : ""}`}
            >
              {metros(line.level)}
            </text>
          ) : null,
        )}
        {region && <Marcas region={region} />}
      </svg>
    </section>
  )
}

function Marcas({ region: { cofre, pueblos, lotes } }) {
  return (
    <>
      <g className="l-mapa-cofre" transform={`translate(${cofre.x} ${cofre.y})`}>
        <path d="M0 -9 L9 7 L-9 7 Z" />
        <text x={0} y={26} textAnchor="middle">
          {cofre.nombre}
        </text>
      </g>
      {pueblos.map((pueblo) => (
        <g
          key={pueblo.nombre}
          className="l-mapa-pueblo"
          transform={`translate(${pueblo.x} ${pueblo.y})`}
        >
          <circle r={4} />
          <text x={9} y={5}>
            {pueblo.nombre}
          </text>
        </g>
      ))}
      {LOTES.map((lote) => (
        <rect
          key={lote.id}
          className="l-mapa-finca"
          x={lotes[lote.id].x - 7}
          y={lotes[lote.id].y - 7}
          width={14}
          height={14}
          fill={lote.color}
        />
      ))}
    </>
  )
}
