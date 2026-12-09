import { useEffect, useRef, useState } from "react"
import { TAMANOS, useRelieve } from "../data/relieves"
import { metros } from "../data/lotes"

// V4.10.15: relieve real. Las curvas salen del terreno de verdad cerca del pueblo de cada lote
// (mosaicos de elevación abiertos; scripts/relieves-ladera.py las calcula una sola vez). La finca es
// ficticia: el cuadro marca un punto de esa ladera con la altitud del lote. Antes eran curvas
// generadas con una semilla y las cuatro se parecían.
// Escala de tueste: del grano verde en lo bajo al tostado oscuro en lo alto. La curva de la altitud
// del lote se dibuja gruesa, con su color (o la cereza en la portada). Una franja de color
// no servía: en terreno plano, como el de Teocelo, cubría medio mapa.
const TUESTE = [
  "#E3E0C4",
  "#E8D3A8",
  "#E2BC88",
  "#D6A06A",
  "#C2834F",
  "#A8683F",
  "#8A4F33",
  "#6E3B26",
]
const DARK_FROM = 5

export default function ContourMap({
  lote,
  relieve: nombre = lote.id,
  summit = lote.color,
  className = "",
  slice = false,
  finca = true,
}) {
  const relieve = useRelieve(nombre)
  const { width, height } = TAMANOS[nombre === "portada" ? "portada" : "lote"]
  const lines = relieve?.lines || []
  const pueblo = relieve?.pueblo || lote.municipio
  const [relieveRef, esperando] = useEsperaHastaVerse()
  const last = lines.length - 1
  const paso = lines.length > 1 ? lines[1].level - lines[0].level : 25
  // La curva exacta a la altitud del lote viene calculada (pasa por el cuadro de la finca); si no,
  // la más cercana de las de cada 25 metros.
  const cercana =
    relieve?.propia ||
    lines.reduce(
      (mejor, line) =>
        !mejor || Math.abs(line.level - lote.altitud) < Math.abs(mejor.level - lote.altitud)
          ? line
          : mejor,
      null,
    )
  const propia = (line) => line === cercana
  const tono = (index) => Math.min(TUESTE.length - 1, Math.floor((index / last) * TUESTE.length))
  const tint = (index) => TUESTE[tono(index)]
  const dark = (index) => tono(index) >= DARK_FROM
  // Respaldo sin animation-timeline: el relieve completo se colorea en menos de 1.2 s.
  const stagger = Math.min(0.05, 0.6 / Math.max(1, last))
  const punto = relieve?.finca
  return (
    <svg
      ref={relieveRef}
      className={`l-contour${esperando ? " is-waiting" : ""} ${className}`}
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio={slice ? "xMidYMid slice" : "xMidYMid meet"}
      role="img"
      aria-label={`Relieve real de la zona de ${pueblo}, una curva cada ${paso} metros. ${
        finca && punto
          ? `El cuadro marca dónde estaría ${lote.finca}, a ${metros(lote.altitud)}; la finca es ficticia.`
          : `La línea de color sigue los ${metros(lote.altitud)} de ${lote.finca}, que es ficticia.`
      }`}
    >
      <rect width={width} height={height} fill={TUESTE[0]} />
      {lines.map((line, index) => (
        <path
          key={line.level}
          className="l-contour-band"
          style={{ "--i": last ? index / last : 1, "--d": `${(index * stagger).toFixed(3)}s` }}
          d={line.d}
          fill={tint(index)}
          fillRule="evenodd"
          stroke="#2A1E19"
          strokeOpacity={0.28}
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
      ))}
      {cercana && (
        // Contorno de tinta debajo, para que la línea se vea aunque el color del lote se parezca
        // al tueste de alrededor.
        <path
          className="l-contour-band"
          style={{ "--i": 1, "--d": `${(lines.length * stagger).toFixed(3)}s` }}
          d={cercana.d}
          fill="none"
          stroke="#2A1E19"
          strokeWidth={6}
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      )}
      {cercana && (
        <path
          className="l-contour-band l-contour-propia"
          style={{ "--i": 1, "--d": `${(lines.length * stagger).toFixed(3)}s` }}
          d={cercana.d}
          fill="none"
          stroke={summit}
          strokeWidth={3.5}
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      )}
      {lines.map((line, index) =>
        line.level % 100 === 0 && line.label && !propia(line) ? (
          <text
            key={line.level}
            x={line.label.x}
            y={line.label.y}
            className={`l-contour-label${dark(index) ? " is-dark" : ""}`}
          >
            {metros(line.level)}
          </text>
        ) : null,
      )}
      {finca && punto && (
        <g className="l-finca" transform={`translate(${punto.x} ${punto.y})`}>
          <rect x={-8} y={-8} width={16} height={16} fill={summit} />
          <text x={14} y={5} className="l-contour-label l-finca-label">
            {metros(lote.altitud)} · finca ficticia
          </text>
        </g>
      )}
    </svg>
  )
}

// V4.10.9: las franjas se colorean conforme el relieve entra en pantalla, con CSS
// (`animation-timeline: view()`, en cafe.css). Sin ese soporte, esta espera las oculta hasta que el
// relieve se ve y luego aparecen en escalera, como antes. Con movimiento reducido no hay espera.
function useEsperaHastaVerse() {
  const ref = useRef(null)
  const [activa, setActiva] = useState(
    () =>
      typeof window !== "undefined" &&
      typeof IntersectionObserver !== "undefined" &&
      !window.CSS?.supports?.("animation-timeline: view()") &&
      !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
  )
  useEffect(() => {
    if (!activa || !ref.current) return undefined
    const observador = new IntersectionObserver(
      (entradas) => {
        if (entradas.some((e) => e.isIntersecting)) setActiva(false)
      },
      { threshold: 0.2 },
    )
    observador.observe(ref.current)
    return () => observador.disconnect()
  }, [activa])
  return [ref, activa]
}
