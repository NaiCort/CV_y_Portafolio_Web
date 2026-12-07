import { findCategoria } from "../data/clases"
import { findCoach } from "../data/coaches"
import { findSucursal } from "../data/sucursales"
import { crearIcs as crearIcsComun } from "../../../lib/ics"

// Archivo de calendario (.ics) de una clase o una evaluación: desde V4.12.1 lo arma la utilidad
// común (src/lib/ics.js), con el mismo resultado que la copia que había aquí.
export { descargarIcs } from "../../../lib/ics"
export const crearIcs = (evento) => crearIcsComun({ ...evento, marca: "Brio" })

// Evento de una reserva de clase guardada.
export function eventoDeReserva(r) {
  const cat = findCategoria(r.categoria)
  const sucursal = findSucursal(r.sucursal)
  return {
    id: r.id,
    titulo: `${cat.nombre} en Brío ${sucursal.nombre}`,
    inicio: r.fecha,
    minutos: cat.minutos,
    lugar: `Brío ${sucursal.nombre}, ${sucursal.direccion}, Xalapa (club ficticio)`,
    descripcion: `Coach ${findCoach(r.coach).nombre}. Qué traer: ${cat.traer} Reserva ${r.id}, simulada en una demo de portafolio.`,
  }
}

// Evento de la evaluación gratuita.
export function eventoDeEvaluacion(e) {
  const sucursal = findSucursal(e.sucursal)
  return {
    id: e.id,
    titulo: `Evaluación gratuita con ${findCoach(e.coach).nombre} en Brío`,
    inicio: e.fecha,
    minutos: 45,
    lugar: `Brío ${sucursal.nombre}, ${sucursal.direccion}, Xalapa (club ficticio)`,
    descripcion: `Trae ropa cómoda, agua y toalla; llega diez minutos antes. Cita ${e.id}, simulada en una demo de portafolio.`,
  }
}
