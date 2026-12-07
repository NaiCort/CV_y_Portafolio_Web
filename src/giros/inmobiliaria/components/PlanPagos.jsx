import { PLANES, calcularPlan, mxn } from "../lib/pagos"

// Plan de pagos de preventa: elegir un esquema cambia las cifras al instante. Aritmética sin
// intereses ni comisiones; el aviso va junto a las cifras, no en letra chica aparte.
export default function PlanPagos({ precio, plan, onPlan }) {
  const r = calcularPlan(precio, plan)
  return (
    <div className="cel-pagos">
      <fieldset className="cel-planes">
        <legend>Esquema de pago (enganche / obra / entrega)</legend>
        {PLANES.map((p) => (
          <label key={p.id} className="cel-plan" data-elegido={p.id === plan || undefined}>
            <input
              type="radio"
              name="cel-plan"
              value={p.id}
              checked={p.id === plan}
              onChange={() => onPlan(p.id)}
            />
            <span className="cel-num">{p.nombre}</span>
            <small>{p.descuento ? `${p.descuento * 100} % de descuento` : "Precio de lista"}</small>
          </label>
        ))}
      </fieldset>
      <dl className="cel-cifras cel-num" aria-live="polite">
        <div>
          <dt>Precio de lista</dt>
          <dd>{mxn(r.precioLista)}</dd>
        </div>
        {r.descuento > 0 && (
          <div>
            <dt>Descuento por esquema</dt>
            <dd>−{mxn(r.descuento)}</dd>
          </div>
        )}
        <div className="cel-cifra-total">
          <dt>Precio final</dt>
          <dd>{mxn(r.precio)}</dd>
        </div>
        <div>
          <dt>Apartado</dt>
          <dd>{mxn(r.apartado)}</dd>
        </div>
        <div>
          <dt>Al firmar (enganche menos apartado)</dt>
          <dd>{mxn(r.alFirmar)}</dd>
        </div>
        {r.meses > 0 && (
          <div className="cel-cifra-mes">
            <dt>
              {r.meses} mensualidades durante la obra
              {r.ultima !== r.mensualidad && ` (la última de ${mxn(r.ultima)})`}
            </dt>
            <dd>{mxn(r.mensualidad)}</dd>
          </div>
        )}
        <div>
          <dt>Contra entrega</dt>
          <dd>{mxn(r.saldo)}</dd>
        </div>
      </dl>
      <p className="cel-nota">
        Cálculo de ejemplo, sin intereses ni comisiones. No es una oferta ni una aprobación de
        crédito. El saldo contra entrega se suele cubrir con crédito hipotecario o recursos propios.
      </p>
    </div>
  )
}
