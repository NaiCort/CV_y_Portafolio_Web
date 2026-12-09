import { useEffect, useRef, useState } from "react"
import { MOLIENDAS } from "../data/carta"
import { LOTES, LOTE_SEMANA, pesos } from "../data/lotes"
import {
  FRECUENCIAS,
  frecuencia,
  loadBolsa,
  primerSabado,
  proximasRecogidas,
  saveBolsa,
} from "../state/bolsa"

const storage = () => {
  try {
    return window.localStorage
  } catch {
    return null
  }
}

// «Bolsa para recoger» (V4.10.9), en cinco estados: inicial (qué es y cómo se deja), selección
// (lote, molienda, cada cuánto y nombre), procesamiento, resultado (activa o en pausa) y salida
// (cancelada). Pausar y cancelar están siempre junto a la suscripción: así se promete desde el
// primer botón. Nada se envía ni se cobra.
export default function BolsaRecoger({ onPrivacy }) {
  const [bolsa, setBolsa] = useState(() => loadBolsa(storage()))
  const [paso, setPaso] = useState(bolsa ? "resultado" : "inicial")
  const [elegido, setElegido] = useState({
    lote: LOTE_SEMANA.id,
    molienda: MOLIENDAS[0],
    frecuencia: "2",
  })
  const [nombre, setNombre] = useState("")
  const [error, setError] = useState(false)
  const [confirmar, setConfirmar] = useState(false)
  const timer = useRef(null)
  const nameRef = useRef(null)
  const focoRef = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])
  useEffect(() => {
    if (paso === "seleccion" || paso === "resultado" || paso === "salida")
      focoRef.current?.focus({ preventScroll: true })
  }, [paso])

  const guardar = (nueva) => {
    saveBolsa(storage(), nueva)
    setBolsa(nueva)
  }
  const enviar = (event) => {
    event.preventDefault()
    if (!nombre.trim()) {
      setError(true)
      nameRef.current?.focus()
      return
    }
    setPaso("procesando")
    timer.current = setTimeout(() => {
      guardar({
        ...elegido,
        nombre: nombre.trim().slice(0, 40),
        codigo: `BOLSA-${String(Date.now()).slice(-4)}`,
        inicio: primerSabado(new Date()),
        estado: "activa",
      })
      setPaso("resultado")
    }, 800)
  }
  const cancelar = () => {
    saveBolsa(storage(), null)
    setBolsa(null)
    setConfirmar(false)
    setNombre("")
    setPaso("salida")
  }

  const lote = LOTES.find((l) => l.id === (bolsa?.lote || elegido.lote)) || LOTE_SEMANA
  return (
    <section id="bolsa" className="l-section l-bag" aria-labelledby="l-bolsa-titulo">
      <div className="l-bag-intro">
        <h2 id="l-bolsa-titulo">Tu bolsa para recoger</h2>
        <p>
          Eliges el lote, la molienda y cada cuánto pasas: cada semana, cada dos o cada cuatro. La
          tostamos el viernes y te espera en la barra el sábado. Pagas al recoger, lo mismo que una
          bolsa suelta. Sin envíos: es para quien pasa por aquí.
        </p>
        {/* V4.10.15: render propio en Blender (no es foto ni imagen generada); la etiqueta lleva el
            relieve real del lote elegido. scripts/bolsa-ladera.blend.py y docs/RECURSOS_CAFE.md. */}
        <figure className="l-bag-foto">
          <img
            key={lote.id}
            src={`/cafe/bolsa/bolsa-${lote.id}-720.webp`}
            srcSet={`/cafe/bolsa/bolsa-${lote.id}-360.webp 360w, /cafe/bolsa/bolsa-${lote.id}-720.webp 720w`}
            sizes="(min-width: 960px) 320px, 240px"
            width="720"
            height="900"
            loading="lazy"
            decoding="async"
            alt={`Bolsa de 250 g de ${lote.nombre} en papel kraft, con el relieve de ${lote.municipio} en la etiqueta.`}
          />
          <figcaption>Render hecho en Blender para la demo; no es una foto.</figcaption>
        </figure>
      </div>

      {paso === "inicial" && (
        <div className="l-bag-panel">
          <div className="l-actions l-bag-promise">
            <button
              type="button"
              className="l-button l-button-cherry"
              onClick={() => setPaso("seleccion")}
            >
              Suscribirme
            </button>
            <p>
              Pausa o cancela cuando quieras, aquí mismo, con un botón. Sin llamadas ni permanencia.
            </p>
          </div>
        </div>
      )}

      {(paso === "seleccion" || paso === "procesando") && (
        <form className="l-bag-panel" onSubmit={enviar} noValidate>
          <h3 tabIndex={-1} ref={focoRef}>
            Arma tu bolsa
          </h3>
          <fieldset disabled={paso === "procesando"} className="l-checkout-fields">
            <fieldset className="l-choice">
              <legend>Lote</legend>
              <div>
                {LOTES.map((l) => (
                  <label key={l.id} className="l-pill">
                    <input
                      type="radio"
                      name="bolsa-lote"
                      value={l.id}
                      checked={elegido.lote === l.id}
                      onChange={() => setElegido({ ...elegido, lote: l.id })}
                    />
                    <span>
                      <i className="l-swatch" style={{ "--lote": l.color }} aria-hidden="true" />
                      {l.nombre} <small className="l-num">{pesos(l.precio250)}</small>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="l-field">
              <label htmlFor="l-bolsa-molienda">Molienda</label>
              <select
                id="l-bolsa-molienda"
                value={elegido.molienda}
                onChange={(event) => setElegido({ ...elegido, molienda: event.target.value })}
              >
                {MOLIENDAS.map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </select>
            </div>
            <fieldset className="l-choice">
              <legend>Cada cuánto</legend>
              <div>
                {FRECUENCIAS.map((f) => (
                  <label key={f.id} className="l-pill">
                    <input
                      type="radio"
                      name="bolsa-frecuencia"
                      value={f.id}
                      checked={elegido.frecuencia === f.id}
                      onChange={() => setElegido({ ...elegido, frecuencia: f.id })}
                    />
                    <span>{f.nombre}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="l-field">
              <label htmlFor="l-bolsa-nombre">Nombre para la bolsa</label>
              <input
                id="l-bolsa-nombre"
                name="nombre-bolsa"
                ref={nameRef}
                value={nombre}
                maxLength={40}
                autoComplete="given-name"
                aria-invalid={error}
                aria-describedby={error ? "l-bolsa-error" : undefined}
                onChange={(event) => {
                  setNombre(event.target.value)
                  if (event.target.value.trim()) setError(false)
                }}
              />
              {error && (
                <p id="l-bolsa-error" className="l-error">
                  Escribe un nombre para que la barra sepa de quién es la bolsa.
                </p>
              )}
            </div>
            <div className="l-actions">
              <button type="submit" className="l-button l-button-cherry">
                {paso === "procesando"
                  ? "Apartando tu bolsa…"
                  : `Suscribirme: ${lote.nombre}, ${frecuencia(elegido.frecuencia).nombre.toLowerCase()}`}
              </button>
              <button
                type="button"
                className="l-button l-button-line"
                onClick={() => setPaso("inicial")}
              >
                Volver
              </button>
            </div>
          </fieldset>
          <p className="l-fiction">
            El nombre queda solo en este navegador.{" "}
            <button type="button" className="l-inline-link" onClick={onPrivacy}>
              Aviso de privacidad
            </button>
          </p>
        </form>
      )}

      {paso === "resultado" && bolsa && (
        <div className="l-bag-panel" role="status">
          <h3 tabIndex={-1} ref={focoRef}>
            {bolsa.estado === "pausada" ? "Suscripción en pausa" : "Tu bolsa está apartada"}
          </h3>
          <dl className="l-order-meta">
            <div>
              <dt>Lote</dt>
              <dd>{lote.nombre}</dd>
            </div>
            <div>
              <dt>Molienda</dt>
              <dd>{bolsa.molienda}</dd>
            </div>
            <div>
              <dt>Cada cuánto</dt>
              <dd>{frecuencia(bolsa.frecuencia).nombre}</dd>
            </div>
            <div>
              <dt>Por bolsa</dt>
              <dd className="l-num">{pesos(lote.precio250)}</dd>
            </div>
          </dl>
          {bolsa.estado === "pausada" ? (
            <p>No tostamos ni apartamos tu bolsa hasta que la reanudes.</p>
          ) : (
            <>
              <p>Próximas recogidas en la barra, a nombre de {bolsa.nombre}:</p>
              <ul className="l-bag-dates">
                {proximasRecogidas(bolsa.inicio, frecuencia(bolsa.frecuencia).semanas).map(
                  (fecha) => (
                    <li key={fecha.iso}>{fecha.texto}</li>
                  ),
                )}
              </ul>
            </>
          )}
          {confirmar ? (
            <div className="l-confirm" role="group" aria-label="Confirmar cancelación">
              <p>¿Cancelar la suscripción? No queda nada pendiente ni por pagar.</p>
              <div className="l-actions">
                <button type="button" className="l-button l-button-ink" onClick={cancelar}>
                  Sí, cancelar
                </button>
                <button
                  type="button"
                  className="l-button l-button-line"
                  onClick={() => setConfirmar(false)}
                >
                  Mantenerla
                </button>
              </div>
            </div>
          ) : (
            <div className="l-actions">
              {bolsa.estado === "pausada" ? (
                <button
                  type="button"
                  className="l-button l-button-ink"
                  onClick={() =>
                    guardar({ ...bolsa, estado: "activa", inicio: primerSabado(new Date()) })
                  }
                >
                  Reanudar
                </button>
              ) : (
                <button
                  type="button"
                  className="l-button l-button-ink"
                  onClick={() => guardar({ ...bolsa, estado: "pausada" })}
                >
                  Pausar
                </button>
              )}
              <button
                type="button"
                className="l-button l-button-line"
                onClick={() => setConfirmar(true)}
              >
                Cancelar la suscripción
              </button>
            </div>
          )}
          <p className="l-fiction">
            Suscripción simulada, código <span className="l-num">{bolsa.codigo}</span>. No se envió
            ni se cobró nada.
          </p>
        </div>
      )}

      {paso === "salida" && (
        <div className="l-bag-panel" role="status">
          <h3 tabIndex={-1} ref={focoRef}>
            Suscripción cancelada
          </h3>
          <p>
            Ya no apartamos tu bolsa. Si vuelves a pasar, la barra siempre tiene bolsas sueltas.
          </p>
          <div className="l-actions">
            <button
              type="button"
              className="l-button l-button-line"
              onClick={() => setPaso("seleccion")}
            >
              Suscribirme de nuevo
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
