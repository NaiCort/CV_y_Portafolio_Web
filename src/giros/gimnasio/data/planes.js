// Membresías de ejemplo, precios mensuales en MXN con IVA incluido.
// `pareja` (V4.10.17): lo que paga cada quien cuando dos personas se dan de alta juntas en el mismo
// plan, unos 15 % menos.
export const PLANES = [
  { id: "acceso", nombre: "Acceso", lema: "Para entrenar por tu cuenta", precio: 549, pareja: 469 },
  {
    id: "club",
    nombre: "Club",
    lema: "El que elige la mayoría",
    precio: 949,
    pareja: 809,
    destacado: true,
  },
  { id: "total", nombre: "Total", lema: "Todo incluido", precio: 1490, pareja: 1269 },
]

// Pase de un día (V4.10.17): para quien viene de visita o quiere probar sin membresía. Se paga en
// recepción; da acceso a una sucursal ese día, con locker de día, sin clases.
export const PASE_DIA = { precio: 129 }

// La letra chica, a la vista (V4.10.17): lo que cobran otros clubes y aquí no.
export const SIN_LETRA_CHICA = [
  ["Inscripción", "$0"],
  ["Mantenimiento anual", "$0"],
  ["Permanencia mínima", "Ninguna: cancelas cuando quieras"],
  ["Penalización por cancelar", "$0"],
]

// Cada fila dice qué incluye cada plan, en palabras. `null` significa que no lo incluye.
export const FILAS = [
  {
    concepto: "Máquinas, regaderas y locker",
    acceso: "En las 5 sucursales",
    club: "En las 5 sucursales",
    total: "En las 5 sucursales, locker fijo",
  },
  {
    concepto: "Clases grupales",
    acceso: null,
    club: "Ilimitadas, con reserva",
    total: "Ilimitadas, con reserva",
  },
  {
    concepto: "Coach personal",
    acceso: "Plan inicial en la app",
    club: "2 sesiones al mes",
    total: "4 sesiones al mes y plan semanal",
  },
  {
    concepto: "Incluido sin costo",
    acceso: null,
    club: "Toalla",
    total: "Toalla, bebida de proteína diaria y evaluación InBody mensual",
  },
  {
    concepto: "Invitados",
    acceso: "1 pase al mes",
    club: "3 pases al mes",
    total: "Uno en cada visita",
  },
]
