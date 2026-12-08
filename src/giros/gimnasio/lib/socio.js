// Estado del área de socio simulada. Solo existe el perfil de ejemplo (Andrea); todo se guarda
// en este navegador y se puede borrar desde el aviso de privacidad.
export const SOCIO_KEY = "brio-socio-v1"
export const INVITADOS_POR_PLAN = { acceso: 1, club: 3, total: 99 }

export const ESTADO_INICIAL = {
  sesion: false,
  membresia: "activa",
  congelada: null,
  invitados: [],
  reloj: false,
  entradas: [],
}

export function cargarSocio(storage) {
  try {
    const datos = JSON.parse(storage?.getItem(SOCIO_KEY) || "null")
    return datos && typeof datos === "object" ? { ...ESTADO_INICIAL, ...datos } : ESTADO_INICIAL
  } catch {
    return ESTADO_INICIAL
  }
}
export function guardarSocio(storage, estado) {
  try {
    storage?.setItem(SOCIO_KEY, JSON.stringify(estado))
  } catch {
    /* Sin almacenamiento la sesión dura mientras la página esté abierta. */
  }
}

// Fecha de renovación de ejemplo: siempre faltan 4 días, para que se vea el aviso que la ley
// pide dar al menos 5 días antes.
export function renovacionDe(ahora) {
  const f = new Date(ahora)
  f.setHours(0, 0, 0, 0)
  f.setDate(f.getDate() + 4)
  return f
}

export function socioReducer(estado, accion) {
  switch (accion.type) {
    case "entrar":
      return { ...estado, sesion: true }
    case "salir":
      return { ...estado, sesion: false }
    case "congelar": {
      const desde = new Date(accion.ahora)
      desde.setHours(0, 0, 0, 0)
      const hasta = new Date(desde)
      hasta.setMonth(hasta.getMonth() + accion.meses)
      return {
        ...estado,
        membresia: "congelada",
        congelada: {
          desde: desde.toISOString(),
          hasta: hasta.toISOString(),
          motivo: accion.motivo,
        },
      }
    }
    case "reactivar":
      return { ...estado, membresia: "activa", congelada: null }
    case "cancelar":
      return { ...estado, membresia: "cancelada", congelada: null }
    case "invitar":
      return {
        ...estado,
        invitados: [
          ...estado.invitados,
          {
            id: `INV-${String(accion.ahora).slice(-4)}`,
            nombre: accion.nombre.trim().slice(0, 40),
            fecha: accion.fecha,
            sucursal: accion.sucursal,
          },
        ],
      }
    case "reloj":
      return { ...estado, reloj: accion.conectado }
    case "entrada":
      return { ...estado, entradas: [...estado.entradas, accion.registro] }
    case "borrar":
      return ESTADO_INICIAL
    default:
      return estado
  }
}

export function invitadosDelMes(invitados, ahora) {
  const d = new Date(ahora)
  return invitados.filter((i) => {
    const f = new Date(i.fecha)
    return f.getMonth() === d.getMonth() && f.getFullYear() === d.getFullYear()
  }).length
}

// Visitas del mes en curso, hasta hoy (V4.10.10): los días que siguen la semana tipo del perfil
// de ejemplo (`semana`, de lunes a domingo, minutos por día) más los días con una entrada simulada.
// Devuelve el número de cada día con visita, en orden.
export function visitasDelMes(ahora, semana, entradas = []) {
  const conEntrada = new Set(
    entradas
      .map((e) => new Date(e.fecha))
      .filter((f) => f.getFullYear() === ahora.getFullYear() && f.getMonth() === ahora.getMonth())
      .map((f) => f.getDate()),
  )
  const dias = []
  for (let d = 1; d <= ahora.getDate(); d++) {
    const dia = new Date(ahora.getFullYear(), ahora.getMonth(), d)
    if (semana[(dia.getDay() + 6) % 7] > 0 || conEntrada.has(d)) dias.push(d)
  }
  return dias
}

// La próxima clase confirmada que aún no empieza, para mostrarla junto al pase.
export function proximaReserva(reservas, ahora) {
  return reservas
    .filter((r) => r.estado === "confirmada" && new Date(r.fecha) > ahora)
    .sort((a, b) => new Date(a.fecha) - new Date(b.fecha))[0]
}
