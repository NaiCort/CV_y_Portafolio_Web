import { useEffect, useMemo, useState } from "react"
import { useSearchParams } from "react-router-dom"
import Clip from "../components/Clip"
import ReservaPanel from "../components/ReservaPanel"
import MisReservas from "../components/MisReservas"
import { CATEGORIAS, HORARIO, NIVELES, findCategoria } from "../data/clases"
import Nivel from "../components/Nivel"
import { COACHES, findCoach } from "../data/coaches"
import { SUCURSALES, findSucursal } from "../data/sucursales"
import { MEDIOS } from "../data/medios"
import { cuandoTexto, lugaresLibres, proximasClases } from "../lib/horario"
import { DIAS_DE_RESERVA, POLITICA_RESERVA } from "../lib/reservas"
import { sesionPorId } from "../lib/reservas"
import { abrirDesde, cerrarHacia, filaDe } from "../components/reservaCompartida"

const DIA = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"]
const hora = (f) => `${f.getHours()}:${String(f.getMinutes()).padStart(2, "0")}`

function dias(ahora) {
  return Array.from({ length: DIAS_DE_RESERVA }, (_, i) => {
    const f = new Date(ahora)
    f.setHours(0, 0, 0, 0)
    f.setDate(f.getDate() + i)
    const nombre = i === 0 ? "Hoy" : i === 1 ? "Mañana" : DIA[f.getDay()]
    return { clave: f.toDateString(), nombre, numero: f.getDate(), fecha: f }
  })
}

// Sesiones de un día concreto, incluidas las que ya empezaron (se muestran sin reserva).
function sesionesDelDia(fecha) {
  return HORARIO.filter((c) => c.dia === fecha.getDay())
    .map((c) => {
      const f = new Date(fecha)
      const [h, m] = c.hora.split(":").map(Number)
      f.setHours(h, m, 0, 0)
      return { ...c, fecha: f }
    })
    .sort((a, b) => a.fecha - b.fecha)
}

export default function Clases({
  reservas,
  onReservar,
  onCancelar,
  onTerminar,
  onCalificar,
  ahora,
}) {
  const [params, setParams] = useSearchParams()
  const opciones = useMemo(() => dias(ahora), [ahora])
  // Llegar desde Inicio con ?sesion=…&fecha=… abre la reserva de esa sesión.
  const [desdeInicio] = useState(() => {
    const id = params.get("sesion")
    const fecha = params.get("fecha")
    const sesion = id && fecha ? sesionPorId(id, fecha) : null
    return sesion && sesion.fecha > ahora ? sesion : null
  })
  const [dia, setDia] = useState(() => desdeInicio?.fecha.toDateString() || opciones[0].clave)
  // V4.10.17: ?disciplina=… (desde «¿Qué te trae a Brío?») y ?sucursal=… (desde la página de cada
  // sucursal) llegan con el filtro puesto.
  const [categoria, setCategoria] = useState(() =>
    findCategoria(params.get("disciplina")) ? params.get("disciplina") : "todas",
  )
  const [sucursal, setSucursal] = useState(() =>
    findSucursal(params.get("sucursal")) ? params.get("sucursal") : "todas",
  )
  // Llegar desde Coaches con ?coach=… filtra el horario por ese coach.
  const [nivel, setNivel] = useState("todos")
  const [coach, setCoach] = useState(() =>
    findCoach(params.get("coach")) ? params.get("coach") : "todos",
  )
  const [abierta, setAbierta] = useState(desdeInicio)
  // Llegar desde Planes con ?prueba=1 marca la siguiente reserva como clase de prueba gratis.
  const [modoPrueba, setModoPrueba] = useState(() => params.get("prueba") === "1")
  const pruebaPrevia = reservas.find((r) => r.prueba && r.estado !== "cancelada")
  useEffect(() => {
    if (["sesion", "prueba", "coach", "disciplina", "sucursal"].some((p) => params.has(p)))
      setParams({}, { replace: true })
  }, [params, setParams])
  const elegido = opciones.find((o) => o.clave === dia) || opciones[0]
  const sesiones = sesionesDelDia(elegido.fecha).filter(
    (s) =>
      (categoria === "todas" || s.categoria === categoria) &&
      (sucursal === "todas" || s.sucursal === sucursal) &&
      (coach === "todos" || s.coach === coach) &&
      (nivel === "todos" || findCategoria(s.categoria).nivel === nivel),
  )
  // Movilidad y Ritmo aún no tienen video ni foto con licencia libre: se muestra su nombre.
  const sinMedio = categoria !== "todas" && !MEDIOS[categoria]
  const medio = MEDIOS[categoria] ? categoria : "combate"
  const reservada = (s) =>
    reservas.find(
      (r) => r.sesionId === s.id && r.fecha === s.fecha.toISOString() && r.estado !== "cancelada",
    )
  const siguiente = proximasClases(ahora)[0]
  return (
    <>
      <section className="b-wrap b-clases-cabeza" aria-labelledby="b-titulo">
        <div>
          <h1 id="b-titulo" tabIndex={-1} className="b-d b-angosta">
            Clases
          </h1>
          <p className="b-lead">
            {HORARIO.length} clases a la semana en {CATEGORIAS.length} disciplinas y{" "}
            {SUCURSALES.length} sucursales. Reserva tu lugar; las reservas son simuladas y se
            guardan en este navegador.
          </p>
        </div>
        <div className={sinMedio ? "b-clases-medio b-medio-texto" : "b-clases-medio"}>
          {sinMedio ? (
            <p>
              <span className="b-d b-angosta">{findCategoria(categoria).nombre}</span>
              <small>{findCategoria(categoria).desc}</small>
            </p>
          ) : (
            <Clip id={medio} prioridad />
          )}
        </div>
      </section>

      <section className="b-wrap b-horario" aria-labelledby="b-horario-titulo">
        {modoPrueba && (
          <div className="b-modo-prueba" role="status">
            {pruebaPrevia ? (
              <p>
                Ya apartaste tu clase de prueba gratis:{" "}
                {findCategoria(pruebaPrevia.categoria).nombre},{" "}
                {cuandoTexto(new Date(pruebaPrevia.fecha), ahora)}. Es una por persona.
              </p>
            ) : (
              <p>
                Elige tu clase de prueba gratis: reserva cualquier clase del horario. No necesitas
                membresía.
              </p>
            )}
            <button type="button" className="b-inline" onClick={() => setModoPrueba(false)}>
              Salir del modo prueba
            </button>
          </div>
        )}
        <h2 id="b-horario-titulo" className="b-d b-angosta">
          Horario
        </h2>
        <details className="b-guia-clases">
          <summary>¿Cuál elijo? Las cinco disciplinas</summary>
          <dl>
            {CATEGORIAS.map((c) => (
              <div key={c.id}>
                <dt>{c.nombre}</dt>
                <dd>
                  {c.desc}. {c.minutos} min. <Nivel categoria={c} />
                </dd>
                <dd className="b-traer">Qué traer: {c.traer}</dd>
              </div>
            ))}
          </dl>
        </details>
        <div className="b-filtros">
          <fieldset className="b-chips">
            <legend>Día</legend>
            {opciones.map((o) => (
              <label key={o.clave} className="b-chip">
                <input
                  type="radio"
                  name="dia"
                  checked={dia === o.clave}
                  onChange={() => setDia(o.clave)}
                />
                <span>
                  {o.nombre} <b className="b-num">{o.numero}</b>
                </span>
              </label>
            ))}
          </fieldset>
          <fieldset className="b-chips">
            <legend>Disciplina</legend>
            {[{ id: "todas", nombre: "Todas" }, ...CATEGORIAS].map((c) => (
              <label key={c.id} className="b-chip">
                <input
                  type="radio"
                  name="categoria"
                  checked={categoria === c.id}
                  onChange={() => setCategoria(c.id)}
                />
                <span>{c.nombre}</span>
              </label>
            ))}
          </fieldset>
          <fieldset className="b-chips">
            <legend>Nivel</legend>
            {[
              ["todos", "Todos"],
              ["empezar", NIVELES.empezar],
            ].map(([id, nombre]) => (
              <label key={id} className="b-chip">
                <input
                  type="radio"
                  name="nivel"
                  checked={nivel === id}
                  onChange={() => setNivel(id)}
                />
                <span>{nombre}</span>
              </label>
            ))}
          </fieldset>
          <div className="b-selects">
            <label>
              Sucursal
              <select value={sucursal} onChange={(e) => setSucursal(e.target.value)}>
                <option value="todas">Todas</option>
                {SUCURSALES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.nombre}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Coach
              <select value={coach} onChange={(e) => setCoach(e.target.value)}>
                <option value="todos">Todos</option>
                {COACHES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.nombre}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <p className="b-politica">{POLITICA_RESERVA}</p>
        <p className="b-resultado" role="status">
          {sesiones.length === 0
            ? "No hay clases con esos filtros este día."
            : `${sesiones.length} ${sesiones.length === 1 ? "clase" : "clases"} ${["Hoy", "Mañana"].includes(elegido.nombre) ? elegido.nombre.toLowerCase() : `el ${elegido.nombre.toLowerCase()}`}`}
          {sesiones.length === 0 && siguiente && (
            <>
              {" "}
              <button
                type="button"
                className="b-inline"
                onClick={() => {
                  setCategoria("todas")
                  setSucursal("todas")
                  setCoach("todos")
                  setNivel("todos")
                }}
              >
                Quitar filtros
              </button>
            </>
          )}
        </p>
        <ul className="b-sesiones">
          {sesiones.map((s) => {
            const cat = findCategoria(s.categoria)
            const empezo = s.fecha <= ahora
            const libres = lugaresLibres(s)
            const mia = reservada(s)
            return (
              <li
                key={s.id}
                className={empezo ? "is-pasada" : ""}
                data-sesion={`${s.id}@${s.fecha.toISOString()}`}
              >
                <span className="b-sesion-hora b-num">{hora(s.fecha)}</span>
                <span className="b-sesion-info">
                  <strong>{cat.nombre}</strong>
                  <small>
                    {findSucursal(s.sucursal).nombre} · Coach {findCoach(s.coach).nombre} ·{" "}
                    {cat.minutos} min
                  </small>
                  <small>
                    <Nivel categoria={cat} />
                  </small>
                </span>
                <span className="b-sesion-lugares b-num">
                  {empezo
                    ? "Ya empezó"
                    : mia
                      ? mia.estado === "espera"
                        ? "En lista de espera"
                        : "Reservada"
                      : libres === 0
                        ? "Llena"
                        : `${libres} de ${cat.cupo} libres`}
                </span>
                {!empezo && !mia && (
                  <button
                    type="button"
                    className={libres === 0 ? "b-btn" : "b-btn b-btn-p"}
                    aria-label={`${libres === 0 ? "Avísame si se libera" : "Reservar"}: ${cat.nombre} a las ${hora(s.fecha)}`}
                    onClick={(e) => abrirDesde(e.currentTarget.closest("li"), () => setAbierta(s))}
                  >
                    {libres === 0 ? "Avísame si se libera" : "Reservar"}
                  </button>
                )}
              </li>
            )
          })}
        </ul>
      </section>

      <MisReservas
        reservas={reservas}
        ahora={ahora}
        onCancelar={onCancelar}
        onTerminar={onTerminar}
        onCalificar={onCalificar}
      />

      {abierta && (
        <ReservaPanel
          sesion={abierta}
          ahora={ahora}
          nombrePrevio={reservas.at(-1)?.nombre || ""}
          prueba={modoPrueba && !pruebaPrevia}
          onReservar={onReservar}
          onCerrar={() => cerrarHacia(filaDe(abierta), () => setAbierta(null))}
        />
      )}
    </>
  )
}
