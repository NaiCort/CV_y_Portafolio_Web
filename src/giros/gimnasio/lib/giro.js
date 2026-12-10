// Cálculos del disco que se gira con el ratón o el dedo (V4.10.17). Ángulos en grados, tiempos en
// milisegundos y velocidades en grados por milisegundo.

// Ángulo del punto (x, y) visto desde el centro (cx, cy).
export const anguloDe = (x, y, cx, cy) => (Math.atan2(y - cy, x - cx) * 180) / Math.PI

// Giro más corto para ir del ángulo `a` al `b`, entre -180 y 180: cruzar de 179° a -179° son 2°,
// no 358°.
export function diferencia(a, b) {
  let d = (b - a) % 360
  if (d > 180) d -= 360
  if (d <= -180) d += 360
  return d
}

// Tope de velocidad al soltar: 1.5° por ms son unas cuatro vueltas por segundo.
export const VELOCIDAD_MAXIMA = 1.5
// Cuánto tarda en perder casi dos tercios de la velocidad (constante de tiempo de la fricción).
const FRICCION_MS = 650
// Por debajo de esto el disco se detiene (30° por segundo): sin la cola lenta de casi cuatro
// segundos que dejaba un tope más bajo. Desde el máximo se frena en unos 2.5 s.
export const VELOCIDAD_MINIMA = 0.03

// Velocidad con la que se soltó, a partir de las últimas muestras [tiempo, giro] del arrastre. Solo
// cuentan los últimos 100 ms: si el dedo se detuvo antes de soltar, el disco no sigue girando.
export function velocidadAlSoltar(muestras, alSoltar) {
  const recientes = muestras.filter(([t]) => alSoltar - t <= 100)
  if (recientes.length < 2) return 0
  const [t0, g0] = recientes[0]
  const [t1, g1] = recientes.at(-1)
  if (t1 - t0 < 8) return 0
  const v = (g1 - g0) / (t1 - t0)
  return Math.max(-VELOCIDAD_MAXIMA, Math.min(VELOCIDAD_MAXIMA, v))
}

// Velocidad después de `ms` de fricción.
export const frenar = (velocidad, ms) => velocidad * Math.exp(-ms / FRICCION_MS)
