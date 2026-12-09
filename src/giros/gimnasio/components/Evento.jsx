import BotonCalendario from "./BotonCalendario"
import { findSucursal } from "../data/sucursales"
import { EVENTO, proximoEvento } from "../data/eventos"

const fechaTexto = (f) =>
  f.toLocaleDateString("es-MX", { weekday: "long", day: "numeric", month: "long" })

// Próximo evento de la comunidad (V4.10.17): fecha, lugar y «Agregar a mi calendario».
export default function Evento({ ahora, nivel = 2 }) {
  const Titulo = `h${nivel}`
  const fecha = proximoEvento(ahora)
  const sucursal = findSucursal(EVENTO.sucursal)
  return (
    <article className="b-evento" aria-labelledby="b-evento-titulo">
      <p className="b-evento-fecha b-num">
        <span>{fechaTexto(fecha)}</span>
        <span>
          {EVENTO.hora}:00 · {sucursal.nombre}
        </span>
      </p>
      <div>
        <small>Próximo en el club</small>
        <Titulo id="b-evento-titulo" className="b-d">
          {EVENTO.nombre}
        </Titulo>
        <p>{EVENTO.texto}</p>
        <BotonCalendario
          nombre={`brio-${EVENTO.id}`}
          evento={{
            id: `${EVENTO.id}-${fecha.toISOString().slice(0, 10)}`,
            titulo: `${EVENTO.nombre} en Brío ${sucursal.nombre}`,
            inicio: fecha,
            minutos: EVENTO.minutos,
            lugar: `Brío ${sucursal.nombre}, ${sucursal.direccion}, Xalapa (club ficticio)`,
            descripcion: `${EVENTO.texto} Evento de ejemplo en una demo de portafolio.`,
          }}
        />
      </div>
    </article>
  )
}
