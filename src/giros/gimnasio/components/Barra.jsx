// La barra se carga con el plan (V4.10.10): Acceso pone un disco por lado, Club dos y Total tres
// (10, 15 y 20 kg por lado). Es la firma de Brío —el disco— aplicada al momento de elegir. Los
// discos entran deslizándose desde fuera; con movimiento reducido aparecen sin desplazarse.
// Es decorativa: el plan elegido ya se dice en el formulario.
const CARGA = { acceso: [10], club: [10, 5], total: [10, 5, 5] }
const ALTO = { 10: 92, 5: 66 }
const RANURAS = 3

export default function Barra({ plan }) {
  const carga = CARGA[plan] ?? []
  return (
    <div className="b-barra-carga" data-plan={plan} aria-hidden="true">
      <svg viewBox="0 0 320 110">
        <rect className="b-barra-eje" x="8" y="51" width="304" height="8" rx="4" />
        <rect className="b-barra-tope" x="88" y="44" width="8" height="22" rx="2" />
        <rect className="b-barra-tope" x="224" y="44" width="8" height="22" rx="2" />
        {[-1, 1].map((lado) =>
          Array.from({ length: RANURAS }, (_, i) => {
            const kg = carga[i] ?? 5
            const alto = ALTO[kg]
            const x = lado < 0 ? 72 - i * 18 : 236 + i * 18
            return (
              <rect
                key={`${lado}-${i}`}
                className={`b-barra-disco${i < carga.length ? " is-on" : ""}${kg === 10 ? " is-10" : ""}`}
                style={{ "--lado": lado, "--i": i }}
                x={x}
                y={55 - alto / 2}
                width="14"
                height={alto}
                rx="3"
              />
            )
          }),
        )}
      </svg>
    </div>
  )
}
