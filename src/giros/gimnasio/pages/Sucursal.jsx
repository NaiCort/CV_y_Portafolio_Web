import { useMemo } from "react"
import { Link, Navigate, useParams } from "react-router-dom"
import AforoDelDia from "../components/AforoDelDia"
import Evento from "../components/Evento"
import PlaneaVisita from "../components/PlaneaVisita"
import useSeccionVisible from "../../../hooks/useSeccionVisible"
import { cercanas, findSucursal, horarioTexto } from "../data/sucursales"
import { ESPACIOS } from "../data/espacios"
import { HORARIO, findCategoria } from "../data/clases"
import { COACHES, findCoach } from "../data/coaches"
import { EVENTO } from "../data/eventos"
import { PASE_DIA, PLANES } from "../data/planes"
import { aforoEn, estadoAforo, estadoAhora, horasTranquilas } from "../lib/aforo"
import { cuandoTexto, lugaresLibres, proximasClases } from "../lib/horario"

// Página propia de cada sucursal (V4.10.17), como las de club de Smart Fit, Equinox, Third Space o
// Metroflex: horario con el de hoy resaltado y el estado de ahora, aforo del día, espacios, próximas
// clases y coaches de esa sucursal, precios en texto plano, el plan de visita y las sucursales
// cercanas. El índice de la izquierda marca la sección en pantalla (useSeccionVisible, como la carta
// de Ladera).
const INDICE = [
  ["horario", "Horario y aforo"],
  ["espacios", "Espacios"],
  ["clases-aqui", "Clases"],
  ["coaches-aqui", "Coaches"],
  ["precios", "Precios"],
  ["visita", "Planea tu visita"],
  ["llegar", "Cómo llegar"],
]
const IDS = INDICE.map(([id]) => id)
const DIA = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"]
const pesos = (n) => `$${n.toLocaleString("en-US")}`
const km = (n) =>
  `${n.toLocaleString("es-MX", { maximumFractionDigits: 1, minimumFractionDigits: 1 })} km`

function Semana({ sucursal, ahora }) {
  const dias = Array.from({ length: 7 }, (_, i) => {
    const f = new Date(ahora)
    f.setDate(f.getDate() + i)
    return f
  })
  return (
    <table className="b-semana-horario">
      <caption className="b-oculto">Horario de los próximos siete días</caption>
      <tbody>
        {dias.map((f, i) => (
          <tr key={f.toDateString()} className={i === 0 ? "is-hoy" : undefined}>
            <th scope="row">
              {i === 0 ? `Hoy, ${DIA[f.getDay()]}` : i === 1 ? "Mañana" : DIA[f.getDay()]}
            </th>
            <td className="b-num">{horarioTexto(sucursal, f)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default function Sucursal({ ahora }) {
  const { id } = useParams()
  const sucursal = findSucursal(id)
  const visible = useSeccionVisible(IDS)
  const clases = useMemo(
    () => (sucursal ? proximasClases(ahora, (c) => c.sucursal === sucursal.id).slice(0, 5) : []),
    [sucursal, ahora],
  )
  if (!sucursal) return <Navigate to="/gimnasio#sucursales" replace />
  const estado = estadoAhora(sucursal, ahora)
  const pct = aforoEn(sucursal, ahora)
  const tranquilas = horasTranquilas(sucursal, ahora)
  const aqui = HORARIO.filter((c) => c.sucursal === sucursal.id)
  const coaches = COACHES.filter((c) => aqui.some((h) => h.coach === c.id))
  const desde = Math.min(...PLANES.map((p) => p.precio))
  return (
    <div className="b-wrap b-sucursal">
      <nav className="b-migas" aria-label="Ruta de navegación">
        <ol>
          <li>
            <Link to="/gimnasio">Inicio</Link>
          </li>
          <li>
            <Link to="/gimnasio#sucursales">Sucursales</Link>
          </li>
          <li aria-current="page">{sucursal.nombre}</li>
        </ol>
      </nav>
      <header className="b-sucursal-cabeza">
        <p className="b-sucursal-rasgo">{sucursal.rasgo}</p>
        <h1 id="b-titulo" tabIndex={-1} className="b-d b-angosta">
          {sucursal.nombre}
        </h1>
        <p className="b-lead">{sucursal.direccion}, Xalapa.</p>
        <p className={estado.abierta ? "b-suc-estado is-abierta" : "b-suc-estado"}>
          <span>{estado.texto}</span>
          {pct !== null && (
            <span className="b-num">
              Aforo ahora: {pct} %, {estadoAforo(pct)}
            </span>
          )}
        </p>
        <div className="b-acciones">
          <a className="b-btn b-btn-p" href="#visita">
            Planea tu visita
          </a>
          <Link className="b-btn" to={`/gimnasio/clases?sucursal=${sucursal.id}`}>
            Clases en {sucursal.nombre}
          </Link>
        </div>
      </header>

      <div className="b-sucursal-cuerpo">
        <nav className="b-indice" aria-label={`En la página de ${sucursal.nombre}`}>
          <ol>
            {INDICE.map(([destino, nombre]) => (
              <li key={destino}>
                <a href={`#${destino}`} aria-current={visible === destino ? "location" : undefined}>
                  {nombre}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="b-sucursal-secciones">
          <section id="horario" aria-labelledby="horario-titulo">
            <h2 id="horario-titulo">Horario y aforo</h2>
            <div className="b-sucursal-dos">
              <Semana sucursal={sucursal} ahora={ahora} />
              <div>
                <AforoDelDia sucursal={sucursal} ahora={ahora} />
                <p className="b-nota">
                  {tranquilas.length
                    ? `Hoy suele estar tranquilo de ${tranquilas.map(([a, b]) => `${a}:00 a ${b}:00`).join(" y de ")}.`
                    : "Hoy no hay un tramo largo con menos de un tercio del aforo."}{" "}
                  Aforo simulado: no mide a nadie.
                </p>
              </div>
            </div>
          </section>

          <section id="espacios" aria-labelledby="espacios-titulo">
            <h2 id="espacios-titulo">Espacios</h2>
            <ul className="b-espacios">
              {ESPACIOS[sucursal.id].map((e) => (
                <li key={e.nombre}>
                  <h3>{e.nombre}</h3>
                  <p>{e.texto}</p>
                </li>
              ))}
            </ul>
          </section>

          <section id="clases-aqui" aria-labelledby="clases-aqui-titulo">
            <h2 id="clases-aqui-titulo">Próximas clases aquí</h2>
            <ul className="b-clases-aqui">
              {clases.map((s) => {
                const cat = findCategoria(s.categoria)
                const libres = lugaresLibres(s)
                return (
                  <li key={`${s.id}-${s.fecha.toISOString()}`}>
                    <Link to={`/gimnasio/clases?sesion=${s.id}&fecha=${s.fecha.toISOString()}`}>
                      <span className="b-num">{cuandoTexto(s.fecha, ahora)}</span>
                      <b>{cat.nombre}</b>
                      <span>
                        Coach {findCoach(s.coach).nombre} · {cat.minutos} min ·{" "}
                        {libres === 0
                          ? "llena, con lista de espera"
                          : libres === 1
                            ? "1 lugar libre"
                            : `${libres} lugares libres`}
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ul>
            {EVENTO.sucursal === sucursal.id && <Evento ahora={ahora} nivel={3} />}
          </section>

          <section id="coaches-aqui" aria-labelledby="coaches-aqui-titulo">
            <h2 id="coaches-aqui-titulo">Coaches que dan clase aquí</h2>
            <ul className="b-coaches-aqui">
              {coaches.map((c) => (
                <li key={c.id}>
                  <b className="b-d">{c.nombre}</b>
                  <span>{c.especialidad}</span>
                  <small>
                    Aquí da{" "}
                    {[...new Set(aqui.filter((h) => h.coach === c.id).map((h) => h.categoria))]
                      .map((cat) => findCategoria(cat).nombre)
                      .join(" y ")}
                  </small>
                </li>
              ))}
            </ul>
            <p>
              Los coaches de piso te ayudan aunque no tengas sesiones contratadas.{" "}
              <Link to="/gimnasio/coaches">Evaluación gratuita con un coach</Link>
            </p>
          </section>

          <section id="precios" aria-labelledby="precios-titulo">
            <h2 id="precios-titulo">Precios</h2>
            <dl className="b-precios-sucursal">
              <div>
                <dt>Pase de un día</dt>
                <dd>
                  <b className="b-num">{pesos(PASE_DIA.precio)} MXN</b> en recepción. Un día en esta
                  sucursal, con locker de día; no incluye clases.
                </dd>
              </div>
              <div>
                <dt>Membresía</dt>
                <dd>
                  <b className="b-num">Desde {pesos(desde)} MXN al mes</b>, sin inscripción ni
                  anualidad. Abre las cinco sucursales.{" "}
                  <Link to="/gimnasio/planes">Comparar planes</Link>
                </dd>
              </div>
              <div>
                <dt>Clase de prueba</dt>
                <dd>
                  <b>Gratis</b>, una por persona, sin membresía.{" "}
                  <Link to={`/gimnasio/clases?prueba=1&sucursal=${sucursal.id}`}>
                    Elegir mi clase aquí
                  </Link>
                </dd>
              </div>
            </dl>
            <p className="b-nota">Precios de ejemplo con IVA. Esta demo no cobra.</p>
          </section>

          <section id="visita" aria-labelledby="visita-titulo">
            <h2 id="visita-titulo">Planea tu visita</h2>
            <PlaneaVisita sucursal={sucursal} ahora={ahora} />
          </section>

          <section id="llegar" aria-labelledby="llegar-titulo">
            <h2 id="llegar-titulo">Cómo llegar</h2>
            <dl className="b-llegar">
              <div>
                <dt>Dirección</dt>
                <dd>{sucursal.direccion}, Xalapa.</dd>
              </div>
              <div>
                <dt>Accesibilidad</dt>
                <dd>{sucursal.accesibilidad}</dd>
              </div>
              <div>
                <dt>Estacionamiento</dt>
                <dd>{sucursal.estacionamiento}</dd>
              </div>
            </dl>
            <p className="b-nota">
              Referencia en el mapa: {sucursal.referencia.nombre}. Ahí no hay ningún gimnasio: Brío
              es ficticio.
            </p>
            <h3>Otras sucursales, de la más cercana a la más lejana</h3>
            <ul className="b-cercanas">
              {cercanas(sucursal).map(({ sucursal: otra, km: distancia }) => (
                <li key={otra.id}>
                  <Link to={`/gimnasio/sucursales/${otra.id}`}>
                    <b>{otra.nombre}</b>
                    <span>{otra.rasgo}</span>
                    <span className="b-num">{km(distancia)} en línea recta</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  )
}
