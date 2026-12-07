// «Bolsa para recoger» (V4.10.9): suscripción simulada a una bolsa de 250 g que se recoge en la
// barra cada una, dos o cuatro semanas, los sábados. No hay envíos (fuera de la ficha) ni cobro: se
// paga al recoger. Funciones puras; se guarda aparte del pedido y de la cata.
import { proximosSabados } from "./cata"

export const BOLSA_KEY = "ladera-bolsa-v1"
export const FRECUENCIAS = [
  { id: "1", semanas: 1, nombre: "Cada semana" },
  { id: "2", semanas: 2, nombre: "Cada dos semanas" },
  { id: "4", semanas: 4, nombre: "Cada cuatro semanas" },
]
export const frecuencia = (id) => FRECUENCIAS.find((f) => f.id === id) || FRECUENCIAS[1]

const aFecha = (iso) => {
  const [anio, mes, dia] = iso.split("-").map(Number)
  return new Date(anio, mes - 1, dia)
}
const aIso = (fecha) =>
  `${fecha.getFullYear()}-${String(fecha.getMonth() + 1).padStart(2, "0")}-${String(fecha.getDate()).padStart(2, "0")}`
const texto = (fecha) =>
  fecha.toLocaleDateString("es-MX", { weekday: "long", day: "numeric", month: "long" })

// La primera recogida es el sábado siguiente; desde ahí, cada `semanas`. Devuelve las próximas `n`
// a partir de hoy (incluido), así que una suscripción vieja sigue dando fechas futuras.
export function proximasRecogidas(inicioIso, semanas, now = new Date(), n = 3) {
  const hoy = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const inicio = aFecha(inicioIso)
  const paso = semanas * 7
  const dias = Math.round((hoy - inicio) / 86400000)
  const saltos = dias <= 0 ? 0 : Math.ceil(dias / paso)
  return Array.from({ length: n }, (_, i) => {
    const fecha = new Date(
      inicio.getFullYear(),
      inicio.getMonth(),
      inicio.getDate() + (saltos + i) * paso,
    )
    return { iso: aIso(fecha), texto: texto(fecha) }
  })
}

export const primerSabado = (now = new Date()) => proximosSabados(now, 1)[0].iso

export function loadBolsa(storage) {
  try {
    const saved = JSON.parse(storage?.getItem(BOLSA_KEY) || "null")
    return saved?.codigo && /^\d{4}-\d{2}-\d{2}$/.test(saved.inicio) ? saved : null
  } catch {
    return null
  }
}
export function saveBolsa(storage, bolsa) {
  try {
    if (bolsa) storage?.setItem(BOLSA_KEY, JSON.stringify(bolsa))
    else storage?.removeItem(BOLSA_KEY)
  } catch {
    /* Sin almacenamiento, la suscripción dura mientras la página siga abierta. */
  }
}
