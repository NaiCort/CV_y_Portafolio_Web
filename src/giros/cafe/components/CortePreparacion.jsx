import { useId } from "react"

// V4.10.15: corte del método en línea fina, como los relieves, con el líquido sincronizado a los
// pasos del temporizador (motion design funcional: el dibujo es el dato del paso, no un adorno).
// Los niveles salen de curvaPreparacion; aquí solo se dibujan. Las alturas usan transform
// (scaleY), que el navegador compone sin repintar, y la transición de 250 ms coincide con el
// reloj. Con movimiento reducido los niveles cambian sin transición y el goteo queda quieto.
const CAFE = "#5a3422"
const MOLIDO_SECO = "#b08a63"
const AGUA = "#d6e3e6"
const POSO = "#2e1a10"

// En un cono la altura crece con la raíz cúbica del volumen.
const enCono = (fraccion, capacidad) => Math.cbrt(Math.min(1, Math.max(0, fraccion) / capacidad))

function Nivel({ clip, x, y, ancho, alto, escala, color, opacidad = 1 }) {
  return (
    <g clipPath={`url(#${clip})`}>
      <rect
        className="l-corte-nivel"
        x={x}
        y={y}
        width={ancho}
        height={alto}
        fill={color}
        opacity={opacidad}
        style={{ transform: `scaleY(${Math.max(0, Math.min(1, escala))})` }}
      />
    </g>
  )
}

function mezclar(a, b, t) {
  const canal = (hex, i) => parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16)
  const c = [0, 1, 2].map((i) => Math.round(canal(a, i) + (canal(b, i) - canal(a, i)) * t))
  return `rgb(${c.join(",")})`
}

function Gotero({ estado, chemex, id }) {
  const molido = mezclar(MOLIDO_SECO, CAFE, estado.mojado)
  const capacidad = chemex ? 0.55 : 0.6
  if (chemex) {
    return (
      <>
        <defs>
          <clipPath id={`${id}-a`}>
            <path d="M27 14 L75 103 H85 L133 14 Z" />
          </clipPath>
          <clipPath id={`${id}-b`}>
            <path d="M76 114 L33 190 Q29 204 45 204 H115 Q131 204 127 190 L84 114 Z" />
          </clipPath>
        </defs>
        <Nivel
          clip={`${id}-a`}
          x={20}
          y={14}
          ancho={120}
          alto={90}
          escala={enCono(estado.arriba, capacidad)}
          color={CAFE}
          opacidad={0.55}
        />
        <path d="M66 86 L74 104 H86 L94 86 Z" fill={molido} />
        <Nivel
          clip={`${id}-b`}
          x={20}
          y={114}
          ancho={120}
          alto={90}
          escala={estado.abajo * 0.62}
          color={CAFE}
        />
        <path className="l-corte-linea" d="M18 14 H142 M24 14 L74 104 H86 L136 14" />
        <path className="l-corte-linea l-corte-fina" d="M34 14 L78 98 M126 14 L82 98" />
        <path
          className="l-corte-linea"
          d="M74 110 L31 189 Q25 206 45 206 H115 Q135 206 129 189 L86 110"
        />
        <rect
          className="l-corte-linea l-corte-madera"
          x="66"
          y="96"
          width="28"
          height="20"
          rx="3"
        />
        <path className="l-corte-linea l-corte-fina" d="M80 116 L76 124 M80 116 L84 124" />
        {estado.vertiendo && <path className="l-corte-chorro" d="M80 0 V60" />}
        {estado.escurre && <path className="l-corte-gota" d="M80 106 V190" />}
      </>
    )
  }
  return (
    <>
      <defs>
        <clipPath id={`${id}-a`}>
          <path d="M23 30 L73 99 H87 L137 30 Z" />
        </clipPath>
        <clipPath id={`${id}-b`}>
          <path d="M47 118 H113 L110 196 Q109 204 100 204 H60 Q51 204 50 196 Z" />
        </clipPath>
      </defs>
      <Nivel
        clip={`${id}-a`}
        x={20}
        y={30}
        ancho={120}
        alto={70}
        escala={enCono(estado.arriba, capacidad)}
        color={CAFE}
        opacidad={0.55}
      />
      <path d="M61 84 L72 100 H88 L99 84 Z" fill={molido} />
      <Nivel
        clip={`${id}-b`}
        x={44}
        y={118}
        ancho={72}
        alto={86}
        escala={estado.abajo * 0.85}
        color={CAFE}
      />
      <path className="l-corte-linea" d="M14 30 H146 M20 30 L72 100 H88 L140 30" />
      <path className="l-corte-linea l-corte-fina" d="M48 44 L76 86 M112 44 L84 86" />
      <path className="l-corte-linea" d="M72 100 V106 M88 100 V106 M48 106 H112" />
      <path
        className="l-corte-linea"
        d="M44 114 H116 L112 196 Q111 206 100 206 H60 Q49 206 48 196 Z"
      />
      {estado.vertiendo && <path className="l-corte-chorro" d="M80 0 V70" />}
      {estado.escurre && <path className="l-corte-gota" d="M80 106 V196" />}
    </>
  )
}

function Prensa({ estado, id }) {
  const color = mezclar(AGUA, CAFE, 0.25 + 0.75 * estado.oscuro)
  const tope = 204 - 150 * estado.arriba
  const perilla = 8 + 14 * estado.embolo
  const disco = 48 + 138 * estado.embolo
  return (
    <>
      <defs>
        <clipPath id={`${id}-a`}>
          <path d="M46 40 V200 Q46 204 50 204 H110 Q114 204 114 200 V40 Z" />
        </clipPath>
      </defs>
      <Nivel
        clip={`${id}-a`}
        x={44}
        y={54}
        ancho={72}
        alto={150}
        escala={estado.arriba}
        color={color}
      />
      {estado.capa ? (
        <rect x="46" y={tope} width="68" height="9" fill={CAFE} />
      ) : (
        <path d="M46 191 H114 V200 Q114 204 110 204 H50 Q46 204 46 200 Z" fill={POSO} />
      )}
      <path className="l-corte-linea" d="M44 40 V200 Q44 206 50 206 H110 Q116 206 116 200 V40" />
      <path className="l-corte-linea" d="M116 70 H132 Q140 70 140 78 V158 Q140 166 132 166 H116" />
      {estado.vertiendo || estado.arriba === 0 ? (
        <path className="l-corte-chorro" d="M80 0 V54" hidden={!estado.vertiendo} />
      ) : (
        <>
          <rect className="l-corte-linea" x="40" y="30" width="80" height="10" rx="2" fill="none" />
          {/* La varilla se dibuja telescópica para que la perilla quede sobre la tapa. */}
          <circle className="l-corte-linea" cx="80" cy={perilla} r="6" />
          <path className="l-corte-linea" d={`M80 ${perilla + 6} V${disco}`} />
          <rect x="47" y={disco} width="66" height="4" fill="var(--l-ink)" />
        </>
      )}
    </>
  )
}

function Moka({ estado, id }) {
  const llamas = [62, 80, 98]
  return (
    <>
      <defs>
        <clipPath id={`${id}-a`}>
          <path d="M52 134 L42.5 204 H117.5 L108 134 Z" />
        </clipPath>
        <clipPath id={`${id}-b`}>
          <path d="M50 120 L57.5 46 H102.5 L110 120 Z" />
        </clipPath>
      </defs>
      <Nivel
        clip={`${id}-a`}
        x={40}
        y={134}
        ancho={80}
        alto={70}
        escala={estado.abajo * 0.8}
        color={AGUA}
      />
      <Nivel
        clip={`${id}-b`}
        x={48}
        y={46}
        ancho={64}
        alto={74}
        escala={estado.arriba}
        color={CAFE}
      />
      <path d="M57 126 H103 L99 138 H61 Z" fill={CAFE} />
      <path className="l-corte-linea" d="M50 132 L40 206 H120 L110 132 Z" />
      <circle className="l-corte-linea" cx="104" cy="150" r="3" />
      <rect className="l-corte-linea" x="46" y="120" width="68" height="12" rx="2" fill="none" />
      <path className="l-corte-linea" d="M48 120 L56 44 H104 L112 120" />
      <path className="l-corte-linea" d="M52 44 L58 34 H102 L108 44 M76 34 V28 H84 V34" />
      <path className="l-corte-linea" d="M104 52 L120 46" />
      <path className="l-corte-linea" d="M110 60 H126 Q132 60 131 68 L125 110 Q124 116 116 116" />
      <path className="l-corte-linea l-corte-fina" d="M80 132 V72" />
      {estado.sale && <path className="l-corte-sale" d="M80 72 Q74 62 68 72 M80 72 Q86 62 92 72" />}
      <g className="l-corte-fuego" style={{ opacity: estado.fuego > 0 ? 1 : 0 }}>
        {llamas.map((x) => (
          <path
            key={x}
            d={`M${x - 5} 220 Q${x} ${220 - 12 * estado.fuego} ${x + 5} 220 Z`}
            fill="var(--l-cherry)"
          />
        ))}
      </g>
    </>
  )
}

export default function CortePreparacion({ guia, estado }) {
  const id = useId().replaceAll(":", "")
  const { tipo, nota } = guia.corte
  return (
    <figure className="l-corte">
      <svg viewBox="0 0 160 224" aria-hidden="true" focusable="false">
        {tipo === "gotero" && <Gotero estado={estado} chemex={guia.id === "chemex"} id={id} />}
        {tipo === "prensa" && <Prensa estado={estado} id={id} />}
        {tipo === "moka" && <Moka estado={estado} id={id} />}
      </svg>
      <figcaption>{nota}</figcaption>
    </figure>
  )
}
