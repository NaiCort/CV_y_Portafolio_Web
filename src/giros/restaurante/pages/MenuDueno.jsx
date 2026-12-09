import { useState } from "react"
import { Link } from "react-router-dom"
import { ArrowLeft, Minus, Plus, Trash2 } from "lucide-react"
import { money } from "../data/menu"
import { MAX_GUISADOS, TIEMPOS, activos, agotado, horaTexto, serviceDay } from "../data/menuDelDia"
import useMenuDelDia from "../hooks/useMenuDelDia"

// Modo dueño simulado de la comida corrida (V4.10.13, investigación 05, §5): el dueño cambia el
// menú del día desde el teléfono y cada cambio se guarda en el acto. La página del cliente lo ve en
// vivo, también en otra pestaña. Sin contraseña porque es una demo.
export default function MenuDueno() {
  const [menu, cambiar] = useMenuDelDia()
  const day = serviceDay()
  const [aviso, setAviso] = useState("")
  const [confirmar, setConfirmar] = useState(false)
  // Lo que se escribe en el precio vive aparte mientras se edita: así el campo se puede vaciar
  // para escribir otro número. Solo un precio válido llega al menú.
  const [precio, setPrecio] = useState(null)
  const hacer = (action, texto = "Guardado. La página del menú ya lo muestra.") => {
    cambiar(action)
    setAviso(texto)
  }
  const pendientes = activos(menu).filter((a) => !a.entregado)
  return (
    <section className="r-page-section r-dueno" aria-labelledby="dueno-titulo">
      <Link className="r-text-button r-dueno-volver" to="/restaurante/menu-del-dia">
        <ArrowLeft size={16} aria-hidden="true" /> Ver el menú como cliente
      </Link>
      <h1 id="dueno-titulo" tabIndex={-1}>
        Modo dueño
      </h1>
      <p className="r-section-intro">
        Así actualizaría la fonda su menú del {day.today ? "día" : "martes"} desde el teléfono. Cada
        cambio se guarda solo y el menú lo muestra en el acto, aunque esté abierto en otra pestaña.
      </p>
      <p className="r-demo-note">
        Demo sin contraseña: un sitio real pediría entrar antes de esta pantalla. Lo que cambies
        vale hasta el cambio de día y queda en este navegador.
      </p>
      <p className="r-dueno-aviso" role="status" aria-live="polite">
        {aviso}
      </p>

      <div className="r-dueno-grid">
        <section className="r-dueno-bloque" aria-labelledby="dueno-precio">
          <h2 id="dueno-precio">Precio de la comida</h2>
          <label className="r-field">
            Precio en pesos
            <input
              type="number"
              inputMode="numeric"
              min="1"
              max="999"
              value={precio ?? menu.price}
              onChange={(event) => {
                setPrecio(event.target.value)
                const valor = Number(event.target.value)
                if (event.target.value && valor >= 1 && valor <= 999)
                  hacer({ type: "precio", value: valor })
              }}
              onBlur={() => setPrecio(null)}
            />
          </label>
          <p className="r-muted">Incluye los tres tiempos, el agua y el postre.</p>
        </section>

        {TIEMPOS.map(({ id, titulo }) => (
          <section key={id} className="r-dueno-bloque" aria-labelledby={`dueno-${id}`}>
            <h2 id={`dueno-${id}`}>{titulo}</h2>
            <ul className="r-dueno-lista">
              {menu[id].map((option, index) => {
                const out = agotado(option)
                const nombre = option.name.trim() || `opción ${index + 1}`
                return (
                  <li key={option.id} className={out ? "is-out" : undefined}>
                    <label className="r-field">
                      <span className="r-sr-only">
                        {titulo}, opción {index + 1}
                      </span>
                      <input
                        type="text"
                        value={option.name}
                        maxLength={60}
                        placeholder="Nombre del platillo"
                        onChange={(event) =>
                          hacer({
                            type: "nombre",
                            tiempo: id,
                            id: option.id,
                            value: event.target.value,
                          })
                        }
                      />
                    </label>
                    {menu[id].length > 1 && (
                      <button
                        type="button"
                        className="r-dueno-quitar"
                        aria-label={`Quitar ${nombre}`}
                        onClick={() =>
                          hacer(
                            { type: "quitar", tiempo: id, id: option.id },
                            `${nombre}: quitado del menú.`,
                          )
                        }
                      >
                        <Trash2 size={17} aria-hidden="true" />
                      </button>
                    )}
                    <div className="r-dueno-acciones">
                      {option.left !== undefined && (
                        <div
                          className="r-dia-cantidad"
                          role="group"
                          aria-label={`Porciones de ${nombre}`}
                        >
                          <button
                            type="button"
                            aria-label={`Una porción menos de ${nombre}`}
                            disabled={option.left <= 0}
                            onClick={() =>
                              hacer({ type: "porciones", id: option.id, value: option.left - 1 })
                            }
                          >
                            <Minus size={18} aria-hidden="true" />
                          </button>
                          <output>{option.left}</output>
                          <button
                            type="button"
                            aria-label={`Una porción más de ${nombre}`}
                            disabled={option.left >= 99}
                            onClick={() =>
                              hacer({ type: "porciones", id: option.id, value: option.left + 1 })
                            }
                          >
                            <Plus size={18} aria-hidden="true" />
                          </button>
                        </div>
                      )}
                      <button
                        type="button"
                        className="r-dueno-agotar"
                        aria-label={`Se acabó ${nombre}`}
                        aria-pressed={out}
                        onClick={() =>
                          hacer(
                            { type: "agotar", tiempo: id, id: option.id },
                            out ? `${nombre}: otra vez disponible.` : `${nombre}: se acabó.`,
                          )
                        }
                      >
                        Se acabó
                      </button>
                    </div>
                  </li>
                )
              })}
            </ul>
            {id === "guisado" && menu.guisado.length < MAX_GUISADOS && (
              <button
                type="button"
                className="r-secondary-button"
                onClick={() => hacer({ type: "agregar" }, "Guisado nuevo: escribe su nombre.")}
              >
                <Plus size={17} aria-hidden="true" /> Agregar guisado
              </button>
            )}
          </section>
        ))}

        <section className="r-dueno-bloque" aria-labelledby="dueno-incluye">
          <h2 id="dueno-incluye">Agua y postre</h2>
          {[
            ["agua", "Agua del día"],
            ["postre", "Postre"],
          ].map(([campo, texto]) => (
            <label key={campo} className="r-field">
              {texto}
              <input
                type="text"
                value={menu[campo]}
                maxLength={60}
                onChange={(event) => hacer({ type: "texto", campo, value: event.target.value })}
              />
            </label>
          ))}
        </section>

        <section className="r-dueno-bloque r-dueno-apartados" aria-labelledby="dueno-apartados">
          <h2 id="dueno-apartados">
            Apartados {day.today ? "de hoy" : "para mañana"} <span>{pendientes.length}</span>
          </h2>
          {activos(menu).length ? (
            <ul>
              {activos(menu).map((a) => (
                <li key={a.code} className={a.entregado ? "is-entregado" : undefined}>
                  <p>
                    <strong>{a.code}</strong> · {a.qty} {a.qty === 1 ? "comida" : "comidas"} ·{" "}
                    {money(a.total)}
                    <br />
                    <span>
                      {a.guisado} · {horaTexto(a.when)}
                    </span>
                  </p>
                  <button
                    type="button"
                    className="r-dueno-agotar"
                    aria-label={`Entregado ${a.code}`}
                    aria-pressed={a.entregado}
                    onClick={() =>
                      hacer(
                        { type: "entregar", code: a.code },
                        a.entregado ? `${a.code}: pendiente otra vez.` : `${a.code}: entregado.`,
                      )
                    }
                  >
                    Entregado
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="r-muted">
              Todavía no hay apartados. Aparta una comida desde el menú y aparecerá aquí.
            </p>
          )}
        </section>
      </div>

      <div className="r-dueno-reinicio">
        {confirmar ? (
          <div role="group" aria-label="Confirmar menú base">
            <p>
              Se pierden los cambios de hoy y vuelven los platillos y porciones del menú base. Los
              apartados se conservan.
            </p>
            <div className="r-inline-actions">
              <button
                type="button"
                className="r-button"
                onClick={() => {
                  hacer({ type: "restablecer" }, `Menú base del ${day.dayName} restablecido.`)
                  setConfirmar(false)
                }}
              >
                Sí, volver al menú base
              </button>
              <button
                type="button"
                className="r-secondary-button"
                onClick={() => setConfirmar(false)}
              >
                No
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            className="r-secondary-button"
            disabled={!menu.edited}
            onClick={() => setConfirmar(true)}
          >
            Volver al menú base del {day.dayName}
          </button>
        )}
      </div>
    </section>
  )
}
