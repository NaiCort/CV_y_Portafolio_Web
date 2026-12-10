import { useEffect, useId, useRef, useState } from "react"
import { useSearchParams } from "react-router-dom"
import { UMA_DIARIA, aguinaldo, finiquito, isrResico } from "../lib/calculos"
import { RETENCION_RESICO, TOPE_RESICO_ANUAL, VIGENCIA_TEXTO } from "../data/tasas"
import { formatoMiles, precioTexto } from "../lib/formato"
import Cabeza from "../components/Cabeza"
import FondoHoja from "../components/FondoHoja"

// Calculadoras como hoja de cálculo (V4.10.19, E4): cada dato y cada resultado es una celda con su
// referencia (B1, B2…). Al tocar un resultado, la barra de fórmulas enseña de dónde sale («=B1 × 1.5 %»).
// Los montos llevan separador de miles mientras se escriben. Las cifras aparecen directas, sin
// contadores que suben (ficha); la celda que cambió parpadea una vez en verde de selección (A4).

const pesos = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN" })
const dinero = (n) => pesos.format(n)
const numero = (t) => Number(String(t).replace(/[^\d.]/g, "")) || 0
const porcentaje = (t) => `${String(Math.round(t * 10000) / 100)} %`
function Campo({ id, celda, etiqueta, valor, onCambiar, tipo = "text", ayuda, onFoco }) {
  const cambiar = (e) => {
    if (tipo !== "text") return onCambiar(e.target.value)
    const el = e.target
    const crudo = el.value
    // Mantiene el cursor tras el mismo número de cifras aunque aparezcan o se vayan comas.
    const antes = crudo.slice(0, el.selectionStart ?? crudo.length).replace(/[^\d.]/g, "").length
    const nuevo = formatoMiles(crudo)
    onCambiar(nuevo)
    requestAnimationFrame(() => {
      if (document.activeElement !== el) return
      let pos = 0
      for (let n = 0; pos < nuevo.length && n < antes; pos += 1)
        if (/[\d.]/.test(nuevo[pos])) n += 1
      el.setSelectionRange(pos, pos)
    })
  }
  return (
    <div className="d-campo">
      <label htmlFor={id}>
        <span className="d-celda-ref" aria-hidden="true">
          {celda}
        </span>
        {etiqueta}
      </label>
      <input
        id={id}
        type={tipo}
        inputMode={tipo === "text" ? "decimal" : undefined}
        value={valor}
        onChange={cambiar}
        onFocus={onFoco}
        aria-describedby={ayuda ? `${id}-ayuda` : undefined}
        autoComplete="off"
      />
      {ayuda && (
        <span className="d-campo-ayuda" id={`${id}-ayuda`}>
          {ayuda}
        </span>
      )}
    </div>
  )
}

// La celda de un resultado: un botón que, al tocarlo, pone su fórmula en la barra. Si su valor cambia,
// parpadea una vez (200 ms) en el verde de selección; con movimiento reducido, no.
function Celda({ celda, valor, formula, activa, onElegir }) {
  const boton = useRef(null)
  const previo = useRef(valor)
  const id = useId()
  useEffect(() => {
    if (previo.current === valor) return
    previo.current = valor
    const el = boton.current
    if (!el?.animate || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return
    const verde = getComputedStyle(el).getPropertyValue("--d-seleccion").trim()
    el.animate(
      [{ backgroundColor: verde || "rgba(47, 125, 79, 0.2)" }, { backgroundColor: "transparent" }],
      {
        duration: 200,
        easing: "ease-out",
      },
    )
  }, [valor])
  return (
    <button
      ref={boton}
      type="button"
      className="d-celda"
      aria-pressed={activa}
      aria-describedby={id}
      onClick={() => onElegir(celda)}
    >
      {valor}
      <span className="d-oculto" id={id}>
        Celda {celda}, fórmula {formula}
      </span>
    </button>
  )
}

// Barra de fórmulas: decorativa para el lector de pantalla, que ya oye la fórmula en cada celda.
function BarraFormula({ celda, contenido }) {
  return (
    <div className="d-fx" aria-hidden="true">
      <span className="d-fx-ref">{celda}</span>
      <span className="d-fx-signo">fx</span>
      <span className="d-fx-formula d-num">{contenido}</span>
    </div>
  )
}

// La hoja: barra de fórmulas arriba y los resultados como celdas. `filas` y `total` son
// [celda, nombre, valor, fórmula]; `entradas` son las celdas de los datos, para la barra.
function Hoja({ filas, total, activa, setActiva, entradas }) {
  const todas = [...filas, total]
  const elegida = todas.find(([c]) => c === activa)
  const entrada = entradas[activa]
  const contenido = elegida ? elegida[3] : (entrada ?? "")
  const fila = ([c, n, v, f], clase) => (
    <div key={c} className={clase}>
      <dt>
        <span className="d-celda-ref" aria-hidden="true">
          {c}
        </span>
        {n}
      </dt>
      <dd className="d-num">
        <Celda celda={c} valor={v} formula={f} activa={c === activa} onElegir={setActiva} />
      </dd>
    </div>
  )
  return (
    <div className="d-hoja-res">
      <BarraFormula celda={activa} contenido={contenido} />
      <dl className="d-calc-resultado" aria-live="polite">
        {filas.map((f) => fila(f))}
        {fila(total, "d-calc-total")}
      </dl>
    </div>
  )
}

function Resico() {
  const [ingresos, setIngresos] = useState("40,000")
  const [morales, setMorales] = useState("10,000")
  const [activa, setActiva] = useState("B6")
  const r = isrResico(numero(ingresos), numero(morales))
  const anual = numero(ingresos) * 12
  return (
    <>
      <div className="d-campos">
        <Campo
          id="d-c-ingresos"
          celda="B1"
          etiqueta="Ingresos cobrados del mes, sin IVA"
          valor={ingresos}
          onCambiar={setIngresos}
          onFoco={() => setActiva("B1")}
        />
        <Campo
          id="d-c-morales"
          celda="B2"
          etiqueta="De eso, facturado a personas morales"
          valor={morales}
          onCambiar={setMorales}
          onFoco={() => setActiva("B2")}
          ayuda={`Ellas te retienen ${porcentaje(RETENCION_RESICO)} de ISR.`}
        />
      </div>
      {anual > TOPE_RESICO_ANUAL && (
        <p className="d-tope" role="status">
          <b>A ese ritmo, son {precioTexto(anual)} al año.</b> RESICO es solo para ingresos de hasta{" "}
          {precioTexto(TOPE_RESICO_ANUAL)} al año; quien rebasa el límite sale del régimen. Esta
          cuenta ya no te aplica: escríbenos y la hacemos en el régimen que te toca.
        </p>
      )}
      <Hoja
        activa={activa}
        setActiva={setActiva}
        entradas={{ B1: ingresos, B2: morales }}
        filas={[
          ["B3", "Tasa del mes", porcentaje(r.tasa), "=TASA_RESICO(B1)"],
          ["B4", "ISR del mes", dinero(r.isr), `=B1 × ${porcentaje(r.tasa)}`],
          [
            "B5",
            "Menos lo que te retuvieron",
            dinero(r.retenido),
            `=MIN(B2, B1) × ${porcentaje(RETENCION_RESICO)}`,
          ],
        ]}
        total={["B6", "ISR a pagar el día 17", dinero(r.aPagar), "=MAX(0, B4 − B5)"]}
      />
    </>
  )
}

function Aguinaldo() {
  const [salario, setSalario] = useState("450")
  const [dias, setDias] = useState("365")
  const [diasAg, setDiasAg] = useState("15")
  const [activa, setActiva] = useState("B6")
  const a = aguinaldo(numero(salario), numero(dias), numero(diasAg) || 15)
  return (
    <>
      <div className="d-campos">
        <Campo
          id="d-c-salario"
          celda="B1"
          etiqueta="Salario diario"
          valor={salario}
          onCambiar={setSalario}
          onFoco={() => setActiva("B1")}
        />
        <Campo
          id="d-c-dias"
          celda="B2"
          etiqueta="Días trabajados en el año"
          valor={dias}
          onCambiar={setDias}
          onFoco={() => setActiva("B2")}
          ayuda="365 si trabajaste todo el año."
        />
        <Campo
          id="d-c-diasag"
          celda="B3"
          etiqueta="Días de aguinaldo"
          valor={diasAg}
          onCambiar={setDiasAg}
          onFoco={() => setActiva("B3")}
          ayuda="La ley da al menos 15."
        />
      </div>
      <Hoja
        activa={activa}
        setActiva={setActiva}
        entradas={{ B1: salario, B2: dias, B3: diasAg }}
        filas={[
          [
            "B4",
            `Exento de ISR (30 UMA de ${precioTexto(UMA_DIARIA)})`,
            dinero(a.exento),
            `=MIN(B6, 30 × ${UMA_DIARIA})`,
          ],
          ["B5", "Parte que paga ISR", dinero(a.gravado), "=B6 − B4"],
        ]}
        total={["B6", "Aguinaldo bruto", dinero(a.bruto), "=B1 × B3 × MIN(B2, 365) ÷ 365"]}
      />
    </>
  )
}

function Finiquito() {
  const hoy = new Date().toISOString().slice(0, 10)
  const [salario, setSalario] = useState("450")
  const [ingreso, setIngreso] = useState("2023-03-01")
  const [salida, setSalida] = useState(hoy)
  const [tomadas, setTomadas] = useState("0")
  const [activa, setActiva] = useState("B8")
  const f = finiquito({
    salarioDiario: numero(salario),
    ingreso,
    salida,
    vacacionesTomadas: numero(tomadas),
  })
  return (
    <>
      <div className="d-campos">
        <Campo
          id="d-c-fsalario"
          celda="B1"
          etiqueta="Salario diario"
          valor={salario}
          onCambiar={setSalario}
          onFoco={() => setActiva("B1")}
        />
        <Campo
          id="d-c-tomadas"
          celda="B2"
          etiqueta="Vacaciones ya tomadas este año de servicio"
          valor={tomadas}
          onCambiar={setTomadas}
          onFoco={() => setActiva("B2")}
        />
        <Campo
          id="d-c-ingreso"
          celda="B3"
          etiqueta="Fecha de ingreso"
          tipo="date"
          valor={ingreso}
          onCambiar={setIngreso}
          onFoco={() => setActiva("B3")}
        />
        <Campo
          id="d-c-salida"
          celda="B4"
          etiqueta="Fecha de salida"
          tipo="date"
          valor={salida}
          onCambiar={setSalida}
          onFoco={() => setActiva("B4")}
        />
      </div>
      {f ? (
        <Hoja
          activa={activa}
          setActiva={setActiva}
          entradas={{ B1: salario, B2: tomadas, B3: ingreso, B4: salida }}
          filas={[
            [
              "B5",
              `Aguinaldo proporcional (${f.diasAnio} días del año)`,
              dinero(f.aguinaldo),
              `=B1 × 15 × ${f.diasAnio} ÷ 365`,
            ],
            [
              "B6",
              `Vacaciones pendientes (${f.diasVacaciones} días)`,
              dinero(f.vacaciones),
              `=B1 × ${f.diasVacaciones}`,
            ],
            ["B7", "Prima vacacional (25 %)", dinero(f.prima), "=B6 × 25 %"],
          ]}
          total={["B8", "Finiquito bruto, antes de ISR", dinero(f.total), "=B5 + B6 + B7"]}
        />
      ) : (
        <p className="d-campo-error" role="status">
          La fecha de salida debe ser posterior a la de ingreso.
        </p>
      )}
      <p className="d-nota">
        No incluye indemnización ni prima de antigüedad, que aplican en algunos despidos.
      </p>
    </>
  )
}

const TABS = [
  ["resico", "ISR de RESICO", Resico],
  ["aguinaldo", "Aguinaldo", Aguinaldo],
  ["finiquito", "Finiquito", Finiquito],
]

export default function Calculadoras() {
  const [params, setParams] = useSearchParams()
  const actual = TABS.find(([id]) => id === params.get("c")) ?? TABS[0]
  const [, nombre, Componente] = actual
  return (
    <section className="d-pagina" aria-labelledby="d-titulo">
      <Cabeza
        ruta={[["/despacho#herramientas", "Herramientas"], "Calculadoras"]}
        titulo="Haz la cuenta"
        gris="antes que el SAT."
        bajada="Orientativas, con las tablas y la UMA de 2026. Toca una cifra para ver de dónde sale. Para un caso real, te lo calculamos con tus recibos y facturas."
      />
      <div className="d-hoja-zona">
        <FondoHoja seguir />
        <div className="d-wrap d-pagina-cuerpo">
          <div className="d-tabs" role="group" aria-label="Elige una calculadora">
            {TABS.map(([id, n]) => (
              <button
                key={id}
                type="button"
                aria-pressed={id === actual[0]}
                onClick={() => setParams({ c: id }, { replace: true })}
              >
                {n}
              </button>
            ))}
          </div>
          <form className="d-calc" onSubmit={(e) => e.preventDefault()} aria-label={nombre}>
            <h2>{nombre}</h2>
            <Componente key={actual[0]} />
          </form>
          <p className="d-nota d-vigencia">{VIGENCIA_TEXTO}</p>
        </div>
      </div>
    </section>
  )
}
