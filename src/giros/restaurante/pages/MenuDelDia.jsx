import { useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"
import { ArrowUpRight, Minus, Plus } from "lucide-react"
import { money } from "../data/menu"
import { localLabel } from "../data/locations"
import {
  HORARIO,
  HORAS_APARTADO,
  MAX_COMIDAS,
  MENU_DIA_POINT,
  TIEMPOS,
  agotado,
  horaTexto,
  serviceDay,
  visibles,
} from "../data/menuDelDia"
import useMenuDelDia from "../hooks/useMenuDelDia"
import { useRestaurant } from "../state/context"

// Comida corrida de Xalapa (V4.10.13, investigación 05, §5): el menú del día en un pizarrón, a
// precio fijo, con «se acabó» en vivo y apartado para llevar o para una hora. Va aparte del
// carrito de la carta.
export default function MenuDelDia() {
  const [menu, cambiar] = useMenuDelDia()
  const { state } = useRestaurant()
  const day = serviceDay()
  const [eleccion, setEleccion] = useState({})
  const [qty, setQty] = useState(1)
  const [como, setComo] = useState("llevar")
  const [hora, setHora] = useState(null)
  const [error, setError] = useState(null)
  const [otra, setOtra] = useState(false)
  const ticket = useRef(null)
  const guisados = useRef(null)

  // Lo elegido vale mientras siga disponible. Sopa y arroz empiezan con la primera opción; el
  // guisado se elige siempre a propósito.
  const disponible = (tiempo, id) =>
    visibles(menu[tiempo]).find((option) => option.id === id && !agotado(option))
  const valor = (tiempo) => {
    if (disponible(tiempo, eleccion[tiempo])) return eleccion[tiempo]
    if (tiempo === "guisado") return null
    return visibles(menu[tiempo]).find((option) => !agotado(option))?.id ?? null
  }
  const guisado = disponible("guisado", valor("guisado"))
  const perdido =
    eleccion.guisado && !guisado
      ? menu.guisado.find((option) => option.id === eleccion.guisado)
      : null
  const mio = menu.apartados.find((a) => a.code === menu.ultimo && !a.cancelado)
  const verTicket = mio && !otra
  // El foco pasa al comprobante solo justo después de apartar, no al volver a la página.
  const enfocar = useRef(false)
  useEffect(() => {
    if (!verTicket || !enfocar.current) return
    enfocar.current = false
    ticket.current?.focus()
  }, [verTicket, mio?.code])

  const enviar = (event) => {
    event.preventDefault()
    if (!guisado) {
      setError(perdido ? `Se acabó ${perdido.name}. Elige otro guisado.` : "Elige tu guisado.")
      guisados.current?.querySelector("input:not(:disabled)")?.focus()
      return
    }
    if (guisado.left < qty) {
      setError(
        `De ${guisado.name} ${guisado.left === 1 ? "queda 1 porción" : `quedan ${guisado.left} porciones`}.`,
      )
      return
    }
    if (como === "apartar" && !hora) {
      setError("Elige la hora para recoger.")
      return
    }
    const siguiente = cambiar({
      type: "apartar",
      qty,
      sopa: valor("sopa"),
      segundo: valor("segundo"),
      guisado: guisado.id,
      when: como === "llevar" ? "llevar" : hora,
    })
    if (siguiente.ultimo && siguiente.ultimo !== menu.ultimo) {
      enfocar.current = true
      setError(null)
      setOtra(false)
      setEleccion({})
      setQty(1)
      setHora(null)
    } else setError("Algo cambió en el menú. Revisa tu elección.")
  }

  const incluye = [menu.agua, menu.postre].map((t) => t.trim()).filter(Boolean)
  return (
    <section className="r-page-section r-dia" aria-labelledby="dia-titulo">
      <header className="r-dia-intro">
        <p className="r-dia-kicker">Comida corrida · {localLabel(MENU_DIA_POINT)}</p>
        <h1 id="dia-titulo" tabIndex={-1}>
          Menú del día
        </h1>
        <p className="r-section-intro">
          Sopa, arroz o espagueti, guisado a elegir, agua y postre por un solo precio. Cambia cada
          día. {HORARIO}.
        </p>
        {state.pointId !== MENU_DIA_POINT && (
          <p className="r-muted">
            Tu local elegido es {localLabel(state.pointId)}. La comida corrida solo se sirve en{" "}
            {localLabel(MENU_DIA_POINT)}; puedes apartarla aquí sin cambiar de local.
          </p>
        )}
        {!day.today && (
          <p className="r-dia-aviso">
            Hoy lunes el patio descansa. Este es el menú del martes: lo que apartes es para mañana.
          </p>
        )}
      </header>
      <form className="r-dia-grid" onSubmit={enviar} noValidate>
        <div className="r-pizarron">
          <div className="r-pizarron-cabeza">
            <h2>
              <small>{day.today ? "Hoy" : "Mañana"}</small>
              {day.label.charAt(0).toUpperCase() + day.label.slice(1)}
            </h2>
            <p className="r-pizarron-precio">
              <strong>{money(menu.price)}</strong>
              <span>la comida completa</span>
            </p>
          </div>
          {TIEMPOS.map(({ id, titulo, elige }) => (
            <fieldset
              key={id}
              className="r-pizarron-tiempo"
              ref={id === "guisado" ? guisados : undefined}
              aria-describedby={id === "guisado" && error ? "dia-error" : undefined}
            >
              <legend>
                {titulo}
                <span className="r-sr-only">: {elige}</span>
              </legend>
              {visibles(menu[id]).map((option) => {
                const out = agotado(option)
                const checked = valor(id) === option.id
                return (
                  <label
                    key={option.id}
                    className={`r-pizarron-opcion${out ? " is-out" : ""}${checked ? " is-elegida" : ""}`}
                  >
                    <input
                      type="radio"
                      name={`dia-${id}`}
                      value={option.id}
                      checked={checked}
                      disabled={out}
                      onChange={() => {
                        setEleccion((previa) => ({ ...previa, [id]: option.id }))
                        setError(null)
                      }}
                    />
                    <span className="r-pizarron-nombre">{option.name}</span>
                    <span className="r-pizarron-puntos" aria-hidden="true" />
                    {out ? (
                      <span className="r-sello">Se acabó</span>
                    ) : option.left !== undefined && option.left <= 3 ? (
                      <span className="r-pizarron-dato is-pocas">
                        {option.left === 1 ? "Queda 1" : `Quedan ${option.left}`}
                      </span>
                    ) : option.veg ? (
                      <span className="r-pizarron-dato">Vegetariano</span>
                    ) : null}
                  </label>
                )
              })}
            </fieldset>
          ))}
          {incluye.length > 0 && (
            <p className="r-pizarron-incluye">Incluye {incluye.join(" y ").toLowerCase()}</p>
          )}
        </div>
        {verTicket ? (
          <section className="r-ticket" aria-labelledby="ticket-titulo">
            <p className="r-ticket-marca">{mio.when === "llevar" ? "Para llevar" : "Apartado"}</p>
            <h2 id="ticket-titulo" ref={ticket} tabIndex={-1}>
              {mio.code}
            </h2>
            <dl>
              <div>
                <dt>Comidas</dt>
                <dd>{mio.qty}</dd>
              </div>
              <div>
                <dt>Sopa</dt>
                <dd>{mio.sopa}</dd>
              </div>
              <div>
                <dt>Arroz o espagueti</dt>
                <dd>{mio.segundo}</dd>
              </div>
              <div>
                <dt>Guisado</dt>
                <dd>{mio.guisado}</dd>
              </div>
              <div>
                <dt>Cuándo</dt>
                <dd>{horaTexto(mio.when)}</dd>
              </div>
              <div>
                <dt>Dónde</dt>
                <dd>{localLabel(MENU_DIA_POINT)}</dd>
              </div>
              <div className="r-ticket-total">
                <dt>Pagas al recoger</dt>
                <dd>{money(mio.total)}</dd>
              </div>
            </dl>
            {mio.entregado && (
              <p className="r-ticket-entregado">El dueño ya lo marcó como entregado.</p>
            )}
            <p className="r-demo-note">
              No es un pedido real: queda en este navegador hasta el cambio de día, y el modo dueño
              lo ve en su lista.
            </p>
            <div className="r-inline-actions">
              <button type="button" className="r-button" onClick={() => setOtra(true)}>
                Apartar otra comida
              </button>
              {!mio.entregado && (
                <button
                  type="button"
                  className="r-secondary-button"
                  onClick={() => cambiar({ type: "cancelar", code: mio.code })}
                >
                  Cancelar apartado
                </button>
              )}
            </div>
          </section>
        ) : (
          <div className="r-dia-pedido">
            <h2>Tu comida</h2>
            {perdido && (
              <p className="r-dia-aviso" role="status">
                Se acabó {perdido.name}. Elige otro guisado.
              </p>
            )}
            <div className="r-dia-cantidad" role="group" aria-labelledby="dia-cantidad">
              <span id="dia-cantidad">Comidas</span>
              <button
                type="button"
                aria-label="Una comida menos"
                disabled={qty <= 1}
                onClick={() => setQty((n) => n - 1)}
              >
                <Minus size={18} aria-hidden="true" />
              </button>
              <output aria-live="polite">{qty}</output>
              <button
                type="button"
                aria-label="Una comida más"
                disabled={qty >= MAX_COMIDAS}
                onClick={() => setQty((n) => n + 1)}
              >
                <Plus size={18} aria-hidden="true" />
              </button>
            </div>
            <fieldset className="r-options">
              <legend>¿Cómo la quieres?</legend>
              <div className="r-dia-como">
                {[
                  ["llevar", "Para llevar", "Lista en unos 20 minutos"],
                  ["apartar", "Apartar para una hora", "Pasas por ella entre 14:00 y 16:30"],
                ].map(([id, texto, detalle]) => (
                  <label key={id} className={`r-choice${como === id ? " is-selected" : ""}`}>
                    <input
                      type="radio"
                      name="dia-como"
                      checked={como === id}
                      onChange={() => {
                        setComo(id)
                        setError(null)
                      }}
                    />
                    <span>
                      {texto}
                      <small>{detalle}</small>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
            {como === "apartar" && (
              <div className="r-time-grid" role="group" aria-label="Hora para recoger">
                {HORAS_APARTADO.map((h) => (
                  <button
                    key={h}
                    type="button"
                    className="r-time"
                    aria-pressed={hora === h}
                    onClick={() => {
                      setHora(h)
                      setError(null)
                    }}
                  >
                    {h}
                  </button>
                ))}
              </div>
            )}
            <p className="r-dia-total">
              <span>Total</span>
              <strong>{money(qty * menu.price)}</strong>
            </p>
            {error && (
              <p id="dia-error" className="r-error" role="alert">
                {error}
              </p>
            )}
            <button type="submit" className="r-button r-full">
              {como === "llevar" ? "Pedir para llevar" : "Apartar mi comida"}
            </button>
            <p className="r-demo-note">
              Pagas al recoger. Precio, platos y porciones son de ejemplo; los horarios no dependen
              de la hora real.
            </p>
          </div>
        )}
      </form>
      <p className="r-dia-dueno">
        ¿Así lo vería el dueño?{" "}
        <Link className="r-text-button" to="/restaurante/menu-del-dia/dueno">
          Modo dueño · demo <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </p>
    </section>
  )
}
