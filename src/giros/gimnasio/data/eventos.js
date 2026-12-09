// Próximo evento de la comunidad (V4.10.17), como el «Coliseum» de Romanos o los eventos de Fenriz.
// Es de ejemplo y se repite cada sábado, así que siempre hay uno por venir.
export const EVENTO = {
  id: "reto-parejas",
  nombre: "Reto por parejas",
  sucursal: "natura",
  dia: 6,
  hora: 10,
  minutos: 90,
  texto:
    "Un circuito de 30 minutos en el piso de fuerza: trineo, remo y cuerda. Cada pareja elige su nivel y nadie compite contra el reloj de otro. Para socios y una persona invitada por socio, sin costo.",
}

// Fecha del próximo evento: el sábado que viene, o hoy si es sábado y aún no empieza.
export function proximoEvento(ahora, evento = EVENTO) {
  const fecha = new Date(ahora)
  fecha.setHours(evento.hora, 0, 0, 0)
  fecha.setDate(fecha.getDate() + ((evento.dia - fecha.getDay() + 7) % 7))
  if (fecha <= ahora) fecha.setDate(fecha.getDate() + 7)
  return fecha
}
