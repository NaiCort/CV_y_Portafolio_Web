import { PISOS, UNIDADES, tiposDelPiso, idUnidad } from "../data/torre"

// Inventario simulado (docs/FICHA_INMOBILIARIA.md): el estado de cada unidad sale de una semilla
// fija, así que es el mismo en cada visita y en las pruebas. Lo que aparta quien visita la demo se
// guarda solo en su navegador y se suma encima.

export const APARTADOS_KEY = "celosia-apartados-v1"

// FNV-1a de 32 bits con mezcla final, suficiente para repartir estados de forma estable.
function semilla(texto) {
  let h = 0x811c9dc5
  for (const c of texto) {
    h ^= c.charCodeAt(0)
    h = Math.imul(h, 0x01000193)
  }
  // Mezcla final (la de MurmurHash3): sin ella, claves que solo cambian en un carácter dan
  // valores parecidos y los pisos salen alternados.
  h ^= h >>> 16
  h = Math.imul(h, 0x85ebca6b)
  h ^= h >>> 13
  h = Math.imul(h, 0xc2b2ae35)
  h ^= h >>> 16
  return (h >>> 0) / 0xffffffff
}

// Los pisos altos se venden antes; cada piso conserva al menos una unidad disponible para que la
// demo siempre tenga algo que mostrar.
function estadoBase(piso, tipo) {
  const r = semilla(`celosia-${piso}-${tipo}`)
  const vendido = 0.3 + 0.025 * piso
  if (r < vendido) return "vendido"
  if (r < vendido + 0.18) return "apartado"
  return "disponible"
}

export const ESTADO_INICIAL = (() => {
  const estados = {}
  for (const piso of PISOS) {
    const tipos = tiposDelPiso(piso)
    for (const tipo of tipos) estados[idUnidad(piso, tipo)] = estadoBase(piso, tipo)
    if (!tipos.some((t) => estados[idUnidad(piso, t)] === "disponible"))
      estados[idUnidad(piso, tipos[0])] = "disponible"
  }
  return estados
})()

export const ETIQUETAS = {
  disponible: "Disponible",
  apartado: "Apartado",
  vendido: "Vendido",
  tuyo: "Apartado por ti",
}

export function cargarApartados(storage) {
  try {
    const datos = JSON.parse(storage?.getItem(APARTADOS_KEY) || "{}")
    return datos && typeof datos === "object" && !Array.isArray(datos) ? datos : {}
  } catch {
    return {}
  }
}

export function guardarApartados(storage, apartados) {
  try {
    storage?.setItem(APARTADOS_KEY, JSON.stringify(apartados))
  } catch {
    /* Sin almacenamiento el apartado dura lo que la pestaña. */
  }
}

// Estado que ve quien visita: el de la semilla, salvo lo que apartó en este navegador.
export function estadoDe(id, apartados = {}) {
  if (apartados[id]) return "tuyo"
  return ESTADO_INICIAL[id] ?? "vendido"
}

export function resumenPiso(piso, apartados = {}) {
  const unidades = UNIDADES.filter((u) => u.piso === piso)
  const libres = unidades.filter((u) => estadoDe(u.id, apartados) === "disponible")
  return {
    total: unidades.length,
    disponibles: libres.length,
    desde: libres.length ? Math.min(...libres.map((u) => u.precio)) : null,
  }
}

export function resumenTorre(apartados = {}) {
  const conteo = { disponible: 0, apartado: 0, vendido: 0, tuyo: 0 }
  for (const u of UNIDADES) conteo[estadoDe(u.id, apartados)]++
  return { total: UNIDADES.length, ...conteo }
}

// Folio de ejemplo para el apartado: depende de la unidad y del momento, sin datos personales.
export const folio = (id, momento) =>
  `CEL-${id}-${String(Math.floor(semilla(`${id}-${momento}`) * 9000) + 1000)}`
