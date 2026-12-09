import { useEffect, useState } from "react"

// Relieves reales de Ladera (V4.10.15). Cada relieve es un JSON aparte en data/relieves/
// (scripts/relieves-ladera.py), que Vite separa del paquete de la demo: juntos pesaban 28 KB
// comprimidos y duplicaban lo que baja Ladera al entrar. Se piden cuando un relieve se va a dibujar y
// quedan en caché; el relieve que viaja de Inicio a Origen ya está listo al llegar.
const ARCHIVOS = import.meta.glob("./relieves/*.json", { import: "default" })
const cache = new Map()

// Medidas fijas: la página reserva el lugar antes de que lleguen las curvas (sin saltos de diseño).
export const TAMANOS = {
  lote: { width: 600, height: 440 },
  portada: { width: 1440, height: 520 },
  region: { width: 600, height: 884 },
}

export function cargarRelieve(nombre) {
  if (cache.has(nombre)) return Promise.resolve(cache.get(nombre))
  const cargar = ARCHIVOS[`./relieves/${nombre}.json`]
  if (!cargar) return Promise.resolve(null)
  return cargar().then((datos) => {
    cache.set(nombre, datos)
    return datos
  })
}

export function useRelieve(nombre) {
  const [estado, setEstado] = useState(() => ({ nombre, datos: cache.get(nombre) || null }))
  useEffect(() => {
    if (cache.has(nombre)) return undefined
    let vigente = true
    cargarRelieve(nombre).then((datos) => {
      if (vigente) setEstado({ nombre, datos })
    })
    return () => {
      vigente = false
    }
  }, [nombre])
  return estado.nombre === nombre ? estado.datos : cache.get(nombre) || null
}
