import { useEffect, useMemo, useRef, useState } from "react"
import { contourLines } from "../lib/contour"
import { metros } from "../data/lotes"

// Escala de tueste: del grano verde en lo bajo al tostado oscuro en lo alto.
// La cima lleva el color del lote (o la cereza en la portada).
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
  summit = lote.color,
  width = 600,
  height = 440,
  step = 50,
  className = "",
  slice = false,
  seed = lote.seed,
}) {
  const lines = useMemo(
    () => contourLines({ seed, altitude: lote.altitud, width, height, step }),
    [seed, lote.altitud, width, height, step],
  )
  const [relieveRef, esperando] = useEsperaHastaVerse()
  const last = lines.length - 1
  const tint = (index) =>
    index === last
      ? summit
      : TUESTE[Math.min(TUESTE.length - 1, Math.floor((index / last) * TUESTE.length))]
  const dark = (index) => index === last || Math.floor((index / last) * TUESTE.length) >= DARK_FROM
  // Respaldo sin animation-timeline: el relieve completo se colorea en menos de 1.2 s.
  const stagger = Math.min(0.05, 0.6 / Math.max(1, last))
  return (
    <svg
      ref={relieveRef}
      className={`l-contour${esperando ? " is-waiting" : ""} ${className}`}
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio={slice ? "xMidYMid slice" : "xMidYMid meet"}
      role="img"
      aria-label={`Relieve ilustrativo de ${lote.finca}: una curva cada ${step} metros hasta ${metros(lote.altitud)}`}
    >
      <rect width={width} height={height} fill={TUESTE[0]} />
      {lines.map((line, index) => (
        <path
          key={line.level}
          className="l-contour-band"
          style={{ "--i": last ? index / last : 1, "--d": `${(index * stagger).toFixed(3)}s` }}
          d={line.d}
          fill={tint(index)}
          stroke="#2A1E19"
          strokeOpacity={0.28}
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
      ))}
      {lines.map((line, index) =>
        line.level % 200 === 0 &&
        index < last &&
        line.label.x > 24 &&
        line.label.x < width - 70 &&
        line.label.y > 20 &&
        line.label.y < height - 12 ? (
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
