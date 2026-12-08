// Disco de pesas de 20 kg: la firma de Brío. Gira mientras cruza la pantalla, sin importar en qué
// parte de la página esté. Desde V4.10.10 el giro es de CSS (animation-timeline: view(), en
// gimnasio.css): el navegador lo calcula fuera del hilo principal y la página ya no carga
// framer-motion para esto. Sin soporte o con movimiento reducido, el disco queda quieto e inclinado.
const C = 300
const TORNILLOS = Array.from({ length: 6 }, (_, i) => {
  const a = (i * Math.PI) / 3
  return [C + 70 * Math.cos(a), C + 70 * Math.sin(a)]
})

export default function Disco({ className }) {
  return (
    <div className={`b-disco ${className || ""}`} aria-hidden="true">
      <svg viewBox="0 0 600 600">
        <defs>
          <path id="brio-anillo" d="M 68,300 a 232,232 0 1,1 464,0 a 232,232 0 1,1 -464,0" />
        </defs>
        <circle cx={C} cy={C} r={296} className="b-disco-hule" />
        <circle cx={C} cy={C} r={286} className="b-disco-surco" />
        <circle cx={C} cy={C} r={278} className="b-disco-surco" />
        <circle cx={C} cy={C} r={238} className="b-disco-color" />
        <circle cx={C} cy={C} r={150} className="b-disco-hule" />
        <circle cx={C} cy={C} r={78} className="b-disco-buje" />
        <circle cx={C} cy={C} r={62} className="b-disco-buje-interior" />
        <circle cx={C} cy={C} r={26} className="b-disco-centro" />
        {TORNILLOS.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={4} className="b-disco-tornillo" />
        ))}
        <text className="b-disco-texto">
          <textPath href="#brio-anillo" textLength="1430" lengthAdjust="spacing">
            BRÍO · 20 KG · CINCO SUCURSALES · UN SOLO CLUB ·
          </textPath>
        </text>
      </svg>
    </div>
  )
}
