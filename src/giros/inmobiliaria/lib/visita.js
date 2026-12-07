import { instanteXalapa } from "../../../lib/ics"
import { TORRE } from "../data/torre"

// Evento para «Agregar a mi calendario» (V4.12.1, src/lib/ics.js): una hora en la sala de ventas.
// `hora` es «16:00», hora de Xalapa.
export function eventoDeVisita({ dia, hora, unidad }) {
  const [h, m] = hora.split(":").map(Number)
  return {
    marca: "Celosia",
    id: `visita-${unidad}-${dia.getFullYear()}${dia.getMonth() + 1}${dia.getDate()}-${h}${m}`,
    titulo: `Visita a Celosía: departamento ${unidad}`,
    inicio: instanteXalapa(dia, h, m),
    minutos: 60,
    lugar: `Celosía, ${TORRE.zona} (desarrollo ficticio)`,
    descripcion: `${TORRE.sala}. Visita simulada en una demo de portafolio: no se apartó ninguna cita real.`,
  }
}

// Los próximos seis días hábiles de la sala (lunes a sábado), a partir de mañana.
export function proximosDias(hoy = new Date()) {
  const dias = []
  const d = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate())
  while (dias.length < 6) {
    d.setDate(d.getDate() + 1)
    if (d.getDay() !== 0) dias.push(new Date(d))
  }
  return dias
}
