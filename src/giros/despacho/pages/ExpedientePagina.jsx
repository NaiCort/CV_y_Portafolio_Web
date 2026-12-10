import { useEffect, useMemo, useReducer, useRef, useState } from "react"
import Modal from "../../../components/shared/Modal"
import { crearIcs, descargarIcs, instanteXalapa } from "../../../lib/ics"
import { FOTOS } from "../data/medios"
import { precioTexto } from "../lib/formato"
import {
  PERFIL,
  PREVIO,
  ciclo,
  documentos,
  fechaConDia,
  fechaCorta,
  solicitudes,
  cargar,
  guardar,
  mensajesAviso,
  reducir,
  semaforo,
  totalIsr,
  totalIva,
  totalPrevio,
} from "../lib/expediente"
import Cabeza from "../components/Cabeza"
import Paloma from "../components/Paloma"

const NIVEL = { ok: "Al día", ojo: "Atención", mal: "Urgente" }
const storage = () => {
  try {
    return window.localStorage
  } catch {
    return null
  }
}
const firma = (n) => (n < 0 ? `−${precioTexto(-n)}` : precioTexto(n))
const peso = (b) =>
  b < 1024 * 1024 ? `${Math.max(1, Math.round(b / 1024))} kB` : `${(b / 1048576).toFixed(1)} MB`

function Entrar({ onEntrar }) {
  const [abriendo, setAbriendo] = useState(false)
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])
  return (
    <div className="d-entrar">
      <h2>Se abre con un enlace, sin contraseña</h2>
      <p>
        Cada mes te mandamos por WhatsApp un enlace a tu expediente. No tienes que recordar otra
        contraseña y nunca te pedimos tu e.firma ni tu contraseña del SAT.
      </p>
      <p className="d-nota">
        En esta demo abres el expediente de ejemplo de Mariana, una clienta inventada. Lo que hagas
        se guarda solo en este navegador.
      </p>
      <button
        type="button"
        className="d-btn d-btn-p"
        disabled={abriendo}
        onClick={() => {
          setAbriendo(true)
          timer.current = setTimeout(onEntrar, 600)
        }}
      >
        {abriendo ? "Abriendo…" : "Abrir el expediente de ejemplo"}
      </button>
    </div>
  )
}

// Imprimir solo el previo (V4.10.19): la hoja de impresión deja ver únicamente esta sección.
function imprimirPrevio() {
  const raiz = document.documentElement
  raiz.classList.add("d-imprime-previo")
  const quitar = () => {
    raiz.classList.remove("d-imprime-previo")
    window.removeEventListener("afterprint", quitar)
  }
  window.addEventListener("afterprint", quitar)
  try {
    window.print()
  } catch {
    quitar()
  }
}

function Previo({ e, dispatch, c }) {
  const [enCalendario, setEnCalendario] = useState(false)
  const [escribiendo, setEscribiendo] = useState(false)
  const [texto, setTexto] = useState("")
  const [presentando, setPresentando] = useState(false)
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])
  const filas = (lista) =>
    lista.map(([n, v]) => (
      <div key={n}>
        <dt>{n}</dt>
        <dd className="d-num">{firma(v)}</dd>
      </div>
    ))
  return (
    <section className="d-previo" aria-labelledby="d-previo-titulo">
      <p className="d-solo-impresion">
        Cotejo · {PERFIL.nombre} · {PERFIL.regimen} · documento de ejemplo
      </p>
      <div className="d-previo-cab">
        <h2 id="d-previo-titulo">Previo de {c.periodo}</h2>
        <span>
          Vence el {fechaConDia(c.vence)} · <b>{c.faltanTexto}</b>
        </span>
      </div>
      <dl className="d-calc-resultado">
        {filas(PREVIO.isr)}
        <div className="d-calc-total">
          <dt>ISR a pagar</dt>
          <dd className="d-num">{precioTexto(totalIsr)}</dd>
        </div>
        {filas(PREVIO.iva)}
        <div className="d-calc-total">
          <dt>IVA a pagar</dt>
          <dd className="d-num">{precioTexto(totalIva)}</dd>
        </div>
        <div className="d-calc-total d-previo-total">
          <dt>Total a pagar</dt>
          <dd className="d-num">{precioTexto(totalPrevio)}</dd>
        </div>
      </dl>
      <div className="d-previo-extra">
        <button type="button" className="d-inline" onClick={imprimirPrevio}>
          Imprimir el previo
        </button>
        <button
          type="button"
          className="d-inline"
          onClick={() =>
            setEnCalendario(
              descargarIcs(
                `cotejo-previo-${c.periodo}`,
                crearIcs({
                  marca: "Cotejo",
                  id: `previo-${c.periodo}-${c.vence.getFullYear()}`,
                  titulo: `Pago de ISR e IVA de ${c.periodo}`,
                  inicio: instanteXalapa(c.vence, 9),
                  minutos: 30,
                  lugar: "Portal del SAT",
                  descripcion:
                    "Fecha límite del pago mensual (ejemplo de la demo Cotejo). Orientativo: las fechas exactas las publica el SAT.",
                }),
              ),
            )
          }
        >
          Agregar el día {c.vence.getDate()} a mi calendario
        </button>
        <span className="d-oculto" role="status">
          {enCalendario ? "Se descargó el archivo para tu calendario." : ""}
        </span>
      </div>
      <div className="d-previo-acciones" aria-live="polite">
        {e.previo === "pendiente" && !escribiendo && (
          <>
            <button
              type="button"
              className="d-btn d-btn-p"
              onClick={() => dispatch({ type: "aprobar" })}
            >
              Aprobar el previo
            </button>
            <button type="button" className="d-btn" onClick={() => setEscribiendo(true)}>
              Tengo una duda
            </button>
          </>
        )}
        {e.previo === "pendiente" && escribiendo && (
          <form
            className="d-duda"
            onSubmit={(ev) => {
              ev.preventDefault()
              if (!texto.trim()) return
              dispatch({ type: "duda", texto })
              setEscribiendo(false)
            }}
          >
            <div className="d-campo">
              <label htmlFor="d-duda">¿Qué no te cuadra?</label>
              <textarea
                id="d-duda"
                rows={3}
                value={texto}
                onChange={(x) => setTexto(x.target.value)}
              />
            </div>
            <div className="d-acciones">
              <button type="submit" className="d-btn d-btn-p" disabled={!texto.trim()}>
                Enviar a Elena
              </button>
              <button type="button" className="d-btn" onClick={() => setEscribiendo(false)}>
                Cancelar
              </button>
            </div>
          </form>
        )}
        {e.previo === "duda" && (
          <div className="d-respuesta">
            <p>
              <b>Tú:</b> {e.duda}
            </p>
            <p>
              <b>Elena:</b> El IVA es bajo porque este mes compraste equipo con factura; ese IVA se
              resta del que cobraste. Si te parece bien, apruébalo y lo presentamos.
            </p>
            <p className="d-nota">Respuesta de ejemplo; no se envió ningún mensaje.</p>
            <button
              type="button"
              className="d-btn d-btn-p"
              onClick={() => dispatch({ type: "aprobar" })}
            >
              Aprobar el previo
            </button>
          </div>
        )}
        {e.previo === "aprobado" && (
          <>
            <p>
              Aprobado. Lo presentamos antes del {c.vence.getDate()} y te dejamos el acuse aquí.
            </p>
            <button
              type="button"
              className="d-btn"
              disabled={presentando}
              onClick={() => {
                setPresentando(true)
                timer.current = setTimeout(() => dispatch({ type: "presentar" }), 800)
              }}
            >
              {presentando ? "Presentando…" : "Simular la presentación"}
            </button>
          </>
        )}
        {e.previo === "presentado" && (
          <p>
            Presentada. Línea de captura de ejemplo:{" "}
            <span className="d-num">0426 1117 8830 2214</span>. El acuse ya está en tus documentos.
          </p>
        )}
      </div>
    </section>
  )
}

function Solicitudes({ e, dispatch, c }) {
  return (
    <section className="d-solicitudes" aria-labelledby="d-sol-titulo">
      <h2 id="d-sol-titulo">Te pedimos</h2>
      <ul>
        {solicitudes(c).map((s) => {
          const r = e.solicitudes[s.id]
          return (
            <li key={s.id} className={r ? "is-lista" : undefined}>
              <div>
                <b>{s.nombre}</b>
                <span>{s.porque}</span>
                <span className="d-limite">
                  {s.limite === "hoy" ? "Para hoy" : `Antes del ${s.limite}`}
                </span>
              </div>
              {r ? (
                <div className="d-sol-hecha" aria-live="polite">
                  <span>
                    {r.estado === "recibido"
                      ? `Recibido: ${r.archivo.nombre} (${r.archivo.peso})`
                      : "Le avisamos a Elena que no lo tienes."}
                  </span>
                  <button
                    type="button"
                    className="d-inline"
                    onClick={() => dispatch({ type: "deshacer-solicitud", id: s.id })}
                  >
                    Cambiar
                  </button>
                </div>
              ) : (
                <div className="d-sol-acciones">
                  <label className="d-btn d-btn-p d-subir">
                    Subir archivo
                    <input
                      type="file"
                      className="d-oculto"
                      onChange={(ev) => {
                        const f = ev.target.files?.[0]
                        if (f)
                          dispatch({
                            type: "subir",
                            id: s.id,
                            archivo: { nombre: f.name, peso: peso(f.size) },
                          })
                      }}
                    />
                  </label>
                  <button
                    type="button"
                    className="d-inline"
                    onClick={() => dispatch({ type: "no-tengo", id: s.id })}
                  >
                    No lo tengo
                  </button>
                </div>
              )}
            </li>
          )
        })}
      </ul>
      <p className="d-nota">
        El archivo no sale de tu navegador: la demo solo anota su nombre y su tamaño.
      </p>
    </section>
  )
}

function Documentos({ e, c }) {
  const [abierto, setAbierto] = useState(null)
  const docs =
    e.previo === "presentado"
      ? [
          {
            id: "acuse-periodo",
            nombre: `Acuse de la declaración de ${c.periodo}`,
            fecha: c.simulado ? fechaCorta(c.hoy) : "hoy",
            detalle: `ISR ${precioTexto(totalIsr)} e IVA ${precioTexto(totalIva)}. Línea de captura de ejemplo.`,
          },
          ...documentos(c),
        ]
      : documentos(c)
  return (
    <section className="d-documentos" aria-labelledby="d-docs-titulo">
      <h2 id="d-docs-titulo">Tus documentos</h2>
      <ul>
        {docs.map((d) => (
          <li key={d.id}>
            <div>
              <b>{d.nombre}</b>
              <span>{d.fecha}</span>
            </div>
            <button type="button" className="d-inline" onClick={() => setAbierto(d)}>
              Ver<span className="d-oculto"> {d.nombre}</span>
            </button>
          </li>
        ))}
      </ul>
      {abierto && (
        <Modal
          title={abierto.nombre}
          onClose={() => setAbierto(null)}
          className="d-modal"
          radius={14}
        >
          <p className="d-modal-texto">{abierto.detalle}</p>
          <p className="d-modal-texto">
            Documento de ejemplo de {PERFIL.nombre}: en un despacho real verías el PDF del SAT.
          </p>
          <button type="button" className="d-btn d-btn-p" onClick={() => setAbierto(null)}>
            Cerrar
          </button>
        </Modal>
      )}
    </section>
  )
}

// Recordatorio por WhatsApp (simulado): el cliente elige qué avisos quiere y ve cómo llegarían.
function Recordatorio({ e, dispatch, c }) {
  const [eligiendo, setEligiendo] = useState(false)
  const [activando, setActivando] = useState(false)
  const [previo, setPrevio] = useState(true)
  const [fechas, setFechas] = useState(false)
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])
  const mensajes = mensajesAviso(e.avisos, c)
  return (
    <section className="d-recordatorio" aria-labelledby="d-rec-titulo">
      <h2 id="d-rec-titulo">Recordatorio por WhatsApp</h2>
      <div aria-live="polite">
        {e.avisos ? (
          <>
            <p>
              Activo. Te escribimos al WhatsApp que tenemos registrado (
              <span className="d-num">228 ••• •• 19</span>) con el enlace a tu expediente. Así te
              llegaría:
            </p>
            <ul className="d-wa-burbujas" aria-label="Mensajes de ejemplo">
              {mensajes.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
            <p className="d-nota">Simulado: no se envió ningún mensaje.</p>
            <button
              type="button"
              className="d-inline"
              onClick={() => {
                setEligiendo(false)
                dispatch({ type: "avisos", valor: null })
              }}
            >
              Desactivar el recordatorio
            </button>
          </>
        ) : eligiendo ? (
          <form
            className="d-rec-form"
            onSubmit={(ev) => {
              ev.preventDefault()
              if (!previo && !fechas) return
              setActivando(true)
              timer.current = setTimeout(() => {
                setActivando(false)
                setEligiendo(false)
                dispatch({ type: "avisos", valor: { previo, fechas } })
              }, 700)
            }}
          >
            <fieldset>
              <legend>Avísame cuando…</legend>
              <label className="d-check">
                <input
                  type="checkbox"
                  checked={previo}
                  onChange={(x) => setPrevio(x.target.checked)}
                />
                haya un previo para aprobar
              </label>
              <label className="d-check">
                <input
                  type="checkbox"
                  checked={fechas}
                  onChange={(x) => setFechas(x.target.checked)}
                />
                se acerque la fecha de algo que me pidieron
              </label>
            </fieldset>
            {!previo && !fechas && <p className="d-nota">Elige al menos un aviso.</p>}
            <div className="d-acciones">
              <button
                type="submit"
                className="d-btn d-btn-p"
                disabled={activando || (!previo && !fechas)}
              >
                {activando ? "Activando…" : "Activar el recordatorio"}
              </button>
              <button
                type="button"
                className="d-btn"
                disabled={activando}
                onClick={() => setEligiendo(false)}
              >
                Cancelar
              </button>
            </div>
          </form>
        ) : (
          <>
            <p>
              Si prefieres no entrar a revisar, te avisamos por WhatsApp cuando haya algo que
              aprobar o entregar. Solo con tu permiso, y lo apagas cuando quieras.
            </p>
            <button type="button" className="d-btn" onClick={() => setEligiendo(true)}>
              Elegir mis avisos
            </button>
          </>
        )}
      </div>
      <p className="d-rec-pie">{FOTOS.cofre.pie}</p>
    </section>
  )
}

// «¿Qué es esto?» de la opinión 32-D y del buzón (V4.10.19). Fuentes en INVESTIGACION_DESPACHO.md §3
// y la página del SAT sobre el buzón tributario.
function QueEs() {
  return (
    <div className="d-que-es">
      <details>
        <summary>¿Qué es la opinión de cumplimiento (32-D)?</summary>
        <p>
          Es la constancia con la que el SAT dice si estás al corriente con tus obligaciones. Vale
          30 días. Sale negativa si tienes declaraciones sin presentar, créditos fiscales, el buzón
          tributario sin activar o si apareces en la lista del artículo 69-B.
        </p>
      </details>
      <details>
        <summary>¿Por qué importa el buzón tributario?</summary>
        <p>
          Es donde te llegan las notificaciones del SAT. Para tenerlo activo hay que confirmar tu
          correo y tu celular. Sin él, tu opinión de cumplimiento sale negativa y corres el riesgo
          de que te restrinjan el sello digital con el que facturas.
        </p>
      </details>
    </div>
  )
}

// Tu expediente: semáforo, previo para aprobar, lo que el despacho pide y documentos.
export default function ExpedientePagina({ onWhatsApp }) {
  const [e, dispatch] = useReducer(reducir, undefined, () => cargar(storage()))
  // Las fechas salen del día de hoy (V4.10.19); se calculan una vez por visita.
  const c = useMemo(() => ciclo(), [])
  const cabeza = useRef(null)
  const primero = useRef(true)
  useEffect(() => guardar(storage(), e), [e])
  useEffect(() => {
    if (primero.current) {
      primero.current = false
      return
    }
    cabeza.current?.focus()
  }, [e.sesion])
  return (
    <section className="d-pagina" aria-labelledby="d-titulo">
      <Cabeza
        ruta={["Tu expediente"]}
        titulo="Tu expediente,"
        gris="sin preguntar."
        bajada="Cómo vas con el SAT, el previo del mes para aprobar y lo que te pedimos, en un solo lugar. Para todo lo demás, WhatsApp."
      />
      <div className="d-wrap d-pagina-cuerpo">
        {!e.sesion ? (
          <Entrar onEntrar={() => dispatch({ type: "entrar" })} />
        ) : (
          <div className="d-panel">
            <div className="d-panel-cab">
              <h2 ref={cabeza} tabIndex={-1}>
                Hola, {PERFIL.nombre.split(" ")[0]}
              </h2>
              <span>
                {PERFIL.regimen} · {PERFIL.actividad}
              </span>
            </div>
            {c.simulado && (
              <p className="d-nota d-ejemplo-al">
                Ejemplo al {fechaConDia(c.hoy)}: el previo de {c.periodo} se prepara cuando cierra
                el mes, así que hoy no existiría todavía.
              </p>
            )}
            <ul className="d-semaforo d-semaforo-panel" aria-label="Tu situación">
              {semaforo(e, c).map(([nivel, nombre, detalle], i) => (
                <li key={nombre} className={`d-nivel-${nivel}`}>
                  {i === 2 && nivel === "ok" ? <Paloma /> : <i aria-hidden="true" />}
                  <b>{nombre}</b>
                  <span>
                    <span className="d-oculto">{NIVEL[nivel]}: </span>
                    {detalle}
                  </span>
                </li>
              ))}
            </ul>
            <QueEs />
            {!e.buzon && (
              <div className="d-pide d-buzon">
                <p>
                  <b>Buzón tributario</b> (lo revisamos el {fechaCorta(c.buzonRevisado)}): el SAT te
                  mandó un código a tu correo. Confírmalo en el portal del SAT; sin eso, tu opinión
                  de cumplimiento sale negativa.
                </p>
                <button type="button" className="d-btn" onClick={() => dispatch({ type: "buzon" })}>
                  Ya lo confirmé
                </button>
              </div>
            )}
            <div className="d-panel-grid">
              <Previo e={e} dispatch={dispatch} c={c} />
              <div className="d-panel-col">
                <Solicitudes e={e} dispatch={dispatch} c={c} />
                <Documentos e={e} c={c} />
              </div>
            </div>
            <Recordatorio e={e} dispatch={dispatch} c={c} />
            <div className="d-acciones">
              <button type="button" className="d-btn" onClick={onWhatsApp}>
                Escribir a Elena por WhatsApp
              </button>
              <button
                type="button"
                className="d-inline"
                onClick={() => dispatch({ type: "reiniciar" })}
              >
                Reiniciar el ejemplo
              </button>
              <button
                type="button"
                className="d-inline"
                onClick={() => dispatch({ type: "salir" })}
              >
                Salir
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
